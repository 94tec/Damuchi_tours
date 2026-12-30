"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Clock3,
    RefreshCw,
    Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { PayChoice } from "@/components/payment/pay-choice";
import { MpesaPromptCard } from "@/components/trip/mpesa-prompt-card";
import { PayPanel, PaymentHistory } from "@/components/trip/pay-panel";
import { PayOnlineCard } from "@/components/payment/pay-online-card";
import { onlineSwitches } from "@/components/payment/payment-options";
import {
    ENTER,
    HERO_BG,
    HeroBackdrop,
    daysUntil,
    money,
} from "@/components/trip/trip-ui";
import { enquiryApi } from "@/lib/enquiry-api";
import { PAYMENT_DETAILS } from "@/lib/payment-details";
import { tripApi } from "@/lib/trip-api";

import type { EnquiryDetailResponse } from "@/types/enquiry-types";
import type { ApiError } from "@/types/index-types";
import type { PaymentDetails, PaymentSubmissionView } from "@/types/trip-types";

/* ============================================================
   HELPERS
============================================================ */

/**
 * Present once the backend creates the booking when a quote is accepted.
 * Read through a cast so this page compiles before EnquiryDetailResponse has the field.
 */
function bookingIdOf(detail: EnquiryDetailResponse | null): string | null {
    const withBooking = detail as (EnquiryDetailResponse & { bookingId?: string | null }) | null;
    return withBooking?.bookingId ?? null;
}

/** Deposit rounded up: whole shillings for KES, cents for other currencies. */
function depositOf(total: number, currency: string) {
    const raw = (total * PAYMENT_DETAILS.depositPercent) / 100;
    return currency.toUpperCase() === "KES"
        ? Math.ceil(Number(raw.toFixed(6)))
        : Math.ceil(Number((raw * 100).toFixed(6))) / 100;
}

function PageSkeleton() {
    return (
        <div className="mx-auto w-full max-w-3xl space-y-5">
            <Skeleton className="h-9 w-48 rounded-full" />
            <Skeleton className="h-52 w-full rounded-3xl" />
            <Skeleton className="h-96 w-full rounded-3xl" />
        </div>
    );
}

function Notice({
                    title,
                    text,
                    href,
                    cta,
                }: {
    title: string;
    text: string;
    href: string;
    cta: string;
}) {
    return (
        <Card className="rounded-3xl border-border/70 shadow-sm">
            <CardContent className="flex flex-col items-center px-5 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/10 text-coral">
                    <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-semibold">{title}</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{text}</p>
                <Button asChild className="mt-5 h-10 rounded-xl">
                    <Link href={href}>
                        {cta}
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
}

/* ============================================================
   PAGE
============================================================ */

export default function EnquiryPaymentPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [detail, setDetail] = useState<EnquiryDetailResponse | null>(null);
    const [payments, setPayments] = useState<PaymentSubmissionView[]>([]);
    const [details, setDetails] = useState<PaymentDetails | null>(null);
    const [detailsFailed, setDetailsFailed] = useState(false);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Keeps the M-Pesa card on screen after success so the customer sees the confirmation.
    const [paidNow, setPaidNow] = useState(false);
    const sw = onlineSwitches();
    const [onlineDown, setOnlineDown] = useState(false);

    const load = useCallback(
        async (silent = false) => {
            if (silent) setRefreshing(true);
            else setLoading(true);
            setError(null);

            try {
                const d = await enquiryApi.myEnquiryDetail(id);
                setDetail(d);
                // A failure to list payments must not hide the enquiry itself.
                setPayments(await tripApi.payments(id).catch(() => []));
            } catch (err) {
                setError((err as ApiError)?.message || "We couldn't load this enquiry.");
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        [id],
    );

    useEffect(() => {
        void load();
    }, [load]);

    // Once the backend books the trip at acceptance, payment lives on the booking page
    // (M-Pesa prompt first, then bank / paybill).
    const bookingId = bookingIdOf(detail);
    useEffect(() => {
        if (bookingId) router.replace(`/me/bookings/${bookingId}#payment`);
    }, [bookingId, router]);

    const view = useMemo(() => {
        const quote = detail?.quotes?.find((q) => q.status === "ACCEPTED") ?? null;
        if (!detail || !quote) return null;

        const currency = quote.currency ?? "KES";
        const total = Number(quote.totalPrice ?? 0);
        const paid = payments
            .filter((p) => p.status === "VERIFIED")
            .reduce((sum, p) => sum + Number(p.verifiedAmount ?? p.amountPaid ?? 0), 0);
        const due = Math.max(total - paid, 0);

        // Terms: trips starting within 14 days need full payment upfront.
        const days = daysUntil(detail.travelStartDate ?? detail.preferredDate);
        const fullUpfront = days !== null && days <= 14;
        const deposit = fullUpfront
            ? due
            : Math.min(Math.max(depositOf(total, currency) - paid, 0), due);

        const suggestions = [
            ...(deposit > 0 && deposit < due
                ? [{ label: `Deposit ${money(deposit, currency)}`, amount: deposit }]
                : []),
            { label: `Full amount ${money(due, currency)}`, amount: due },
        ];

        return { quote, currency, total, paid, due, deposit, fullUpfront, suggestions };
    }, [detail, payments]);

    const payable = !!detail && detail.status === "ACCEPTED" && !!view && view.due > 0;
    const hasPending = payments.some((p) => p.status === "PENDING_VERIFICATION");

    // Fetch bank / paybill details only when the customer can actually pay.
    useEffect(() => {
        if (!payable || details || detailsFailed) return;
        tripApi
            .paymentDetails()
            .then(setDetails)
            .catch(() => setDetailsFailed(true));
    }, [payable, details, detailsFailed]);

    // Deposit is in: staff create the booking, and the balance is then paid from it.
    const depositCovered = !!view && view.paid > 0 && view.deposit === 0 && view.due > 0;
    const offerOnline = sw.online && !onlineDown && payable && !hasPending && !depositCovered;
    const offerPrompt = sw.mpesa && ((payable && !hasPending && !depositCovered) || paidNow);

    /* States */

    if (loading || bookingId) return <PageSkeleton />;

    if (error || !detail) {
        return (
            <div className="mx-auto w-full max-w-2xl">
                <Card className="rounded-3xl border-destructive/20 bg-destructive/[0.02]">
                    <CardContent className="flex flex-col items-center px-5 py-12 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <h1 className="mt-4 font-semibold">We couldn&apos;t open this enquiry</h1>
                        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                            {error ?? "It may not exist, or it may belong to another account."}
                        </p>
                        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                            <Button variant="outline" className="h-10 rounded-xl" onClick={() => void load()}>
                                <RefreshCw className="h-4 w-4" />
                                Try again
                            </Button>
                            <Button asChild className="h-10 rounded-xl">
                                <Link href="/me/enquiries">Back to enquiries</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const reference =
        detail.bookingReference ?? `ENQ-${detail.id.slice(0, 8).toUpperCase()}`;
    const acceptedPaidInFull = !!view && view.due <= 0 && detail.status === "ACCEPTED";

    return (
        <div className={`mx-auto w-full max-w-3xl space-y-5 pb-8 sm:space-y-6 ${ENTER}`}>
            <div className="flex items-center justify-between gap-3">
                <Link
                    href="/me/enquiries"
                    className="group inline-flex items-center gap-2 rounded-lg py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background transition-all group-hover:-translate-x-0.5 group-hover:border-coral/40 group-hover:bg-coral/5">
                        <ArrowLeft className="h-4 w-4" />
                    </span>
                    My enquiries
                </Link>

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => void load(true)}
                    disabled={refreshing}
                    aria-label="Refresh"
                    title="Refresh"
                    className="h-10 w-10 rounded-xl"
                >
                    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                </Button>
            </div>

            {/* Summary */}
            <section
                className={`relative isolate overflow-hidden rounded-3xl ${HERO_BG} p-5 text-white shadow-xl shadow-emerald-950/10 sm:p-8`}
            >
                <HeroBackdrop />

                <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
                        <Wallet className="h-3 w-3 text-coral" />
                        Payment
                    </span>

                    <h1 className="mt-5 max-w-2xl text-balance font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                        {detail.tourName}
                    </h1>

                    {payable && view ? (
                        <>
                            <p className="mt-5 font-display text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
                                {money(view.due, view.currency)}
                                <span className="ml-2 text-sm font-normal text-white/60">due</span>
                            </p>
                            <p className="mt-2 max-w-lg text-sm leading-6 text-white/65">
                                {depositCovered
                                    ? "Your deposit is in. We're preparing your booking; you can pay the balance from My bookings."
                                    : view.fullUpfront
                                        ? "Your trip starts within 14 days, so the full amount is due now."
                                        : `A ${PAYMENT_DETAILS.depositPercent}% deposit (${money(
                                            view.deposit,
                                            view.currency,
                                        )}) confirms your trip. The balance is due 14 days before you travel.`}
                            </p>
                        </>
                    ) : (
                        <p className="mt-3 max-w-lg text-sm leading-6 text-white/65">
                            Payment details for your safari enquiry.
                        </p>
                    )}
                </div>
            </section>

            {/* A claim is already waiting for staff */}
            {hasPending && (
                <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20"
                >
                    <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                    <p className="text-sm leading-6 text-amber-900 dark:text-amber-200">
                        We&apos;ve received your payment details and are verifying them against our
                        statement. Your booking is created as soon as it&apos;s confirmed.
                    </p>
                </div>
            )}
            {/* Pay, or explain why there is nothing to pay */}
            {view && (payable || paidNow) ? (
                (() => {
                    const prompt = offerPrompt ? (
                        <MpesaPromptCard
                            quoteId={view.quote.id}
                            currency={view.currency}
                            amountDue={view.due}
                            defaultAmount={view.deposit || view.due}
                            minAmount={view.deposit}
                            suggestions={view.suggestions}
                            onPaid={() => {
                                setPaidNow(true);
                                void load(true);
                            }}
                        />
                    ) : null;
                    const manual = (channel: "MPESA" | "BANK_TRANSFER") => (
                        <PayPanel
                            key={`${channel}-${view.due}`}
                            initialChannel={channel}
                            enquiryId={detail.id}
                            quoteId={view.quote.id}
                            currency={view.currency}
                            amountDue={view.due}
                            defaultAmount={view.deposit || view.due}
                            minAmount={view.deposit}
                            reference={reference}
                            details={details}
                            detailsFailed={detailsFailed}
                            hasPending={hasPending}
                            suggestions={view.suggestions}
                            onSubmitted={() => void load(true)}
                        />
                    );

                    // A claim being checked: show it, don't offer a second payment.
                    if (hasPending) return manual("BANK_TRANSFER");

                    const online = offerOnline ? (
                        <PayOnlineCard
                            target={{ quoteId: view.quote.id }}
                            currency={view.currency}
                            amountDue={view.due}
                            defaultAmount={view.deposit || view.due}
                            minAmount={view.deposit}
                            suggestions={view.suggestions}
                            onUnavailable={() => setOnlineDown(true)}
                        />
                    ) : null;

                    return (
                        <PayChoice
                            mpesaPrompt={prompt}
                            hasPaybill={!!(details?.mpesaPaybill || details?.mpesaAccount)}
                            details={details}
                            reference={reference}
                            renderManual={manual}
                            onlineCheckout={online}
                            onlineUnavailable={onlineDown}
                            onRetryOnline={() => setOnlineDown(false)}
                        />
                    );
                })()
            ) : acceptedPaidInFull ? (
                <Notice
                    title="Payment received"
                    text="Thank you. Our team is finalising your booking and it will appear under My bookings shortly."
                    href="/me/bookings"
                    cta="View my bookings"
                />
            ) : detail.status === "CONVERTED" || detail.status === "COMPLETED" ? (
                <Notice
                    title="Your trip is booked"
                    text="Payments and trip details now live on your booking."
                    href="/me/bookings"
                    cta="View my bookings"
                />
            ) : detail.status === "QUOTED" ? (
                <Notice
                    title="Accept your quote first"
                    text="You can pay once you have accepted your personalised quote."
                    href="/me/enquiries"
                    cta="Review my quote"
                />
            ) : (
                <Notice
                    title="Nothing to pay right now"
                    text="There is no payment due on this enquiry."
                    href="/me/enquiries"
                    cta="Back to my enquiries"
                />
            )}

            <PaymentHistory payments={payments} currency={view?.currency ?? "KES"} />
        </div>
    );
}