"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
    AlertTriangle,
    ArrowDownToLine,
    ArrowLeft,
    CalendarDays,
    Check,
    Clock3,
    Copy,
    FileText,
    Mail,
    MapPin,
    MessageCircle,
    Plane,
    RefreshCw,
    Sparkles,
    Truck,
    User,
    Users,
    Wallet,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

import { PayPanel, PaymentHistory } from "@/components/trip/pay-panel";
import { MpesaPromptCard } from "@/components/trip/mpesa-prompt-card";
import {
    BookingStatusBadge,
    CountdownChip,
    ENTER,
    HERO_BG,
    HeroBackdrop,
    PaymentBar,
    SectionLabel,
    TRIP_STEPS,
    copyText,
    formatDate,
    isCancelled,
    isInactive,
    money,
    paymentPosition,
    statusMeta,
    tripStepIndex,
} from "@/components/trip/trip-ui";
import { tripApi } from "@/lib/trip-api";

import type { ApiError } from "@/types/index-types";
import type {
    PaymentDetails,
    PaymentSubmissionView,
    TripBooking,
    TripEnquiryLink,
} from "@/types/trip-types";

/* ============================================================
   SMALL PIECES
============================================================ */

function Fact({
                  icon: Icon,
                  label,
                  children,
              }: {
    icon: React.ElementType;
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-border/60 bg-background p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral">
                <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
                <div className="mt-1 break-words text-sm font-semibold text-foreground">
                    {children}
                </div>
            </div>
        </div>
    );
}

function TripTracker({ booking }: { booking: TripBooking }) {
    if (isCancelled(booking.status)) {
        return (
            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-xs text-white/75">
                <AlertTriangle className="h-4 w-4 shrink-0 text-white/60" />
                {statusMeta(booking.status).description}
            </div>
        );
    }

    const current = tripStepIndex(booking);

    return (
        <ol className="grid grid-cols-5 gap-1" aria-label="Trip progress">
            {TRIP_STEPS.map((label, index) => {
                const done = index < current;
                const active = index === current;

                return (
                    <li
                        key={label}
                        aria-current={active ? "step" : undefined}
                        className="relative flex flex-col items-center gap-2 text-center"
                    >
                        {index > 0 && (
                            <span
                                className={`absolute right-1/2 top-[11px] h-0.5 w-full -translate-y-1/2 rounded-full ${
                                    index <= current ? "bg-coral" : "bg-white/15"
                                }`}
                                aria-hidden="true"
                            />
                        )}

                        <span
                            className={`relative z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 ${
                                done
                                    ? "border-coral bg-coral text-white"
                                    : active
                                        ? "border-coral bg-forest-950 text-coral ring-4 ring-coral/20"
                                        : "border-white/20 bg-forest-950 text-transparent"
                            }`}
                        >
                            {done ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                            ) : (
                                <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                        active ? "bg-coral" : "bg-transparent"
                                    }`}
                                />
                            )}
                        </span>

                        <span
                            className={`text-[9px] font-semibold leading-tight sm:text-[11px] ${
                                active
                                    ? "text-white"
                                    : done
                                        ? "text-white/70"
                                        : "text-white/35"
                            }`}
                        >
                            {label}
                        </span>
                    </li>
                );
            })}
        </ol>
    );
}

function SupportCard() {
    return (
        <section className="rounded-2xl border border-border/70 bg-gradient-to-br from-muted/40 to-background p-5 sm:p-6">
            <p className="font-semibold text-foreground">Questions about your trip?</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Our team can help with payments, dates and travel details.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="h-10 rounded-xl bg-background" asChild>
                    <a href="mailto:support@kivanasafaris.com">
                        <Mail className="h-3.5 w-3.5" />
                        Email us
                    </a>
                </Button>

                <Button variant="outline" size="sm" className="h-10 rounded-xl bg-background" asChild>
                    <a href="https://wa.me/254185528874" target="_blank" rel="noreferrer">
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                    </a>
                </Button>
            </div>
        </section>
    );
}

function PickupCard({ booking }: { booking: TripBooking }) {
    const p = booking.pickup;
    const hasDetails =
        !!p &&
        !!(p.flightNumber || p.arrivalTime || p.pickupPoint || p.driverName);

    return (
        <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
            <CardContent className="p-5 sm:p-7">
                <SectionLabel>Airport pickup</SectionLabel>

                {hasDetails && p ? (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {p.flightNumber && (
                            <Fact icon={Plane} label="Flight">
                                {p.flightNumber}
                                {p.terminal ? ` · Terminal ${p.terminal}` : ""}
                            </Fact>
                        )}
                        {p.arrivalTime && (
                            <Fact icon={Clock3} label="Arrival">
                                {formatDate(p.arrivalTime)}
                            </Fact>
                        )}
                        {p.pickupPoint && (
                            <Fact icon={MapPin} label="Meeting point">
                                {p.pickupPoint}
                            </Fact>
                        )}
                        {p.driverName && (
                            <Fact icon={User} label="Your driver">
                                {p.driverName}
                                {p.driverPhone && (
                                    <a
                                        href={`tel:${p.driverPhone}`}
                                        className="mt-0.5 block text-xs font-medium text-coral"
                                    >
                                        {p.driverPhone}
                                    </a>
                                )}
                            </Fact>
                        )}
                        {p.vehiclePlate && (
                            <Fact icon={Truck} label="Vehicle">
                                <span className="font-mono">{p.vehiclePlate}</span>
                            </Fact>
                        )}
                    </div>
                ) : (
                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-muted/20 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <Plane className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <p className="text-sm leading-6 text-muted-foreground">
                            Your flight, meeting point and driver details will appear here
                            once our team has arranged your pickup.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

function DetailSkeleton() {
    return (
        <div className="mx-auto w-full max-w-6xl space-y-5">
            <Skeleton className="h-9 w-44 rounded-full" />
            <Skeleton className="h-64 w-full rounded-3xl" />
            <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
                <div className="space-y-5">
                    <Skeleton className="h-96 rounded-3xl" />
                    <Skeleton className="h-48 rounded-3xl" />
                </div>
                <div className="space-y-5">
                    <Skeleton className="h-60 rounded-3xl" />
                    <Skeleton className="h-32 rounded-3xl" />
                </div>
            </div>
        </div>
    );
}

/* ============================================================
   PAGE
============================================================ */

export default function BookingDetailPage() {
    const { id } = useParams<{ id: string }>();

    const [booking, setBooking] = useState<TripBooking | null>(null);
    const [enquiry, setEnquiry] = useState<TripEnquiryLink | null>(null);
    const [payments, setPayments] = useState<PaymentSubmissionView[]>([]);
    const [details, setDetails] = useState<PaymentDetails | null>(null);
    const [detailsFailed, setDetailsFailed] = useState(false);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(
        async (silent = false) => {
            if (silent) setRefreshing(true);
            else setLoading(true);
            setError(null);

            try {
                const b = await tripApi.booking(id);
                setBooking(b);

                // Payments and quote live on the enquiry; failures here must
                // not hide the booking itself.
                const enq = await tripApi.enquiryForBooking(b).catch(() => null);
                setEnquiry(enq);
                setPayments(
                    enq ? await tripApi.payments(enq.id).catch(() => []) : [],
                );
            } catch (err) {
                setError(
                    (err as ApiError)?.message || "We couldn't load this booking.",
                );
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

    const position = useMemo(
        () => (booking ? paymentPosition(booking) : null),
        [booking],
    );

    const inactive = booking ? isInactive(booking.status) : true;
    const payable =
        !!booking &&
        !!position &&
        !inactive &&
        position.balance > 0 &&
        !!enquiry?.quotes?.some((q) => q.status === "ACCEPTED");
    const hasPending = payments.some((p) => p.status === "PENDING_VERIFICATION");

    // The M-Pesa prompt is switched on per environment, only for KES bookings with a balance.
    const mpesaPromptAvailable =
        process.env.NEXT_PUBLIC_MPESA_STK_ENABLED === "true" &&
        !!booking &&
        !!position &&
        !inactive &&
        position.balance > 0 &&
        String(booking.currency).toUpperCase() === "KES";
    const canPay = payable || mpesaPromptAvailable;

    // Fetch bank / paybill details only when the customer can actually pay.
    useEffect(() => {
        if (!payable || details || detailsFailed) return;
        tripApi
            .paymentDetails()
            .then(setDetails)
            .catch(() => setDetailsFailed(true));
    }, [payable, details, detailsFailed]);

    async function downloadAcceptedQuote() {
        const quote = enquiry?.quotes?.find((q) => q.status === "ACCEPTED");
        if (!enquiry || !quote) return;

        try {
            const blob = await tripApi.downloadQuotePdf(enquiry.id, quote.id);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `quote-${quote.id}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (err) {
            toast.error((err as ApiError)?.message || "Couldn't download the quote.");
        }
    }

    /* States */

    if (loading) return <DetailSkeleton />;

    if (error || !booking || !position) {
        return (
            <div className="mx-auto w-full max-w-2xl">
                <Card className="rounded-3xl border-destructive/20 bg-destructive/[0.02]">
                    <CardContent className="flex flex-col items-center px-5 py-12 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <h1 className="mt-4 font-semibold">We couldn&apos;t open this booking</h1>
                        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                            {error ?? "It may not exist, or it may belong to another account."}
                        </p>
                        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                            <Button variant="outline" className="h-10 rounded-xl" onClick={() => void load()}>
                                <RefreshCw className="h-4 w-4" />
                                Try again
                            </Button>
                            <Button asChild className="h-10 rounded-xl">
                                <Link href="/me/bookings">Back to bookings</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const meta = statusMeta(booking.status);
    const cancelled = isCancelled(booking.status);
    const acceptedQuote = enquiry?.quotes?.find((q) => q.status === "ACCEPTED");
    const reference = booking.bookingReference ?? null;
    const travelers = booking.travelers ?? [];

    return (
        <div className={`mx-auto w-full max-w-6xl space-y-5 pb-8 sm:space-y-6 ${ENTER}`}>
            <div className="flex items-center justify-between gap-3">
                <Link
                    href="/me/bookings"
                    className="group inline-flex items-center gap-2 rounded-lg py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background transition-all group-hover:-translate-x-0.5 group-hover:border-coral/40 group-hover:bg-coral/5">
                        <ArrowLeft className="h-4 w-4" />
                    </span>
                    My bookings
                </Link>

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => void load(true)}
                    disabled={refreshing}
                    aria-label="Refresh booking"
                    title="Refresh"
                    className="h-10 w-10 rounded-xl"
                >
                    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                </Button>
            </div>

            {/* Hero */}
            <section
                className={`relative isolate overflow-hidden rounded-3xl ${HERO_BG} p-5 text-white shadow-xl shadow-emerald-950/10 sm:p-8`}
            >
                <HeroBackdrop />

                <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
                            <MapPin className="h-3 w-3 text-coral" />
                            Your safari trip
                        </span>
                        <BookingStatusBadge status={booking.status} />
                    </div>

                    <h1 className="mt-5 max-w-2xl text-balance font-display text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
                        {booking.tourName}
                    </h1>

                    <p className="mt-2 max-w-lg text-sm leading-6 text-white/65">
                        {meta.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/70">
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {formatDate(booking.tourDate)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5" />
                            {booking.travelerCount}{" "}
                            {booking.travelerCount === 1 ? "traveller" : "travellers"}
                        </span>

                        {!inactive && <CountdownChip date={booking.tourDate} />}

                        {reference && (
                            <button
                                type="button"
                                onClick={() => copyText(reference, "Booking reference copied.")}
                                aria-label="Copy booking reference"
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-semibold text-white/85 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                            >
                                Ref: {reference}
                                <Copy className="h-3 w-3" />
                            </button>
                        )}
                    </div>

                    <div className="mt-7 rounded-2xl border border-white/10 bg-black/10 p-4 backdrop-blur-sm sm:p-5">
                        <TripTracker booking={booking} />
                    </div>
                </div>
            </section>

            {/* Attention */}
            {cancelled ? (
                <div role="status" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800 dark:border-red-900/60 dark:bg-red-950/20 dark:text-red-300">
                    This booking was cancelled
                    {booking.cancelledAt ? ` on ${formatDate(booking.cancelledAt)}` : ""}.
                    {booking.cancellationReason ? ` ${booking.cancellationReason}` : ""}
                    {booking.refundedAt
                        ? ` Your refund was processed on ${formatDate(booking.refundedAt)}.`
                        : ""}
                </div>
            ) : hasPending ? (
                <div role="status" className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                    <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                    <p className="text-sm leading-6 text-amber-900 dark:text-amber-200">
                        We&apos;ve received your payment details and are verifying them
                        against our statement. We&apos;ll email you as soon as it&apos;s done.
                    </p>
                </div>
            ) : canPay ? (
                <div className="flex flex-col gap-3 rounded-2xl border border-coral/25 bg-gradient-to-r from-coral/[0.09] to-transparent p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral">
                            <Wallet className="h-4 w-4" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold">
                                {money(position.balance, booking.currency)} left to pay
                            </p>
                            <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                {booking.status === "PENDING_PAYMENT"
                                    ? "Pay to confirm your booking."
                                    : "Settle your balance before you travel."}
                            </p>
                        </div>
                    </div>
                    <Button asChild variant="accent" className="h-10 w-full rounded-xl sm:w-auto">
                        <a href="#payment">Pay now</a>
                    </Button>
                </div>
            ) : !inactive && position.balance > 0 ? (
                <div role="status" className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                    <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                    <p className="text-sm leading-6 text-amber-900 dark:text-amber-200">
                        {money(position.balance, booking.currency)} is still due. We
                        couldn&apos;t load online payment for this booking, so please
                        contact us and we&apos;ll help you complete it.
                    </p>
                </div>
            ) : null}

            <div className="grid items-start gap-5 sm:gap-6 lg:grid-cols-[1.5fr_1fr]">
                {/* Main column */}
                <div className="min-w-0 space-y-5 sm:space-y-6">
                    {mpesaPromptAvailable && (
                        <div id={payable ? undefined : "payment"} className="scroll-mt-24">
                            <MpesaPromptCard
                                bookingId={booking.id}
                                amountDue={position.balance}
                                onPaid={() => void load(true)}
                            />
                        </div>
                    )}

                    {payable && enquiry && acceptedQuote && (
                        <PayPanel
                            enquiryId={enquiry.id}
                            quoteId={acceptedQuote.id}
                            currency={booking.currency ?? "USD"}
                            amountDue={position.balance}
                            reference={reference}
                            details={details}
                            detailsFailed={detailsFailed}
                            hasPending={hasPending}
                            onSubmitted={() => void load(true)}
                        />
                    )}

                    <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
                        <CardContent className="p-5 sm:p-7">
                            <SectionLabel>Trip details</SectionLabel>

                            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <Fact icon={CalendarDays} label="Travel date">
                                    {formatDate(booking.tourDate)}
                                </Fact>
                                <Fact icon={Users} label="Travellers">
                                    {booking.travelerCount}
                                </Fact>
                                {reference && (
                                    <Fact icon={Sparkles} label="Booking reference">
                                        <span className="font-mono">{reference}</span>
                                    </Fact>
                                )}
                                <Fact icon={Wallet} label="Trip price">
                                    {money(booking.totalPrice, booking.currency)}
                                </Fact>
                            </div>

                            {booking.specialRequests && (
                                <div className="mt-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                                        Your requests
                                    </p>
                                    <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-muted/30 p-4 text-sm leading-7 text-foreground/80">
                                        {booking.specialRequests}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {travelers.length > 0 && (
                        <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
                            <CardContent className="p-5 sm:p-7">
                                <SectionLabel>Travellers</SectionLabel>

                                <ul className="mt-5 divide-y divide-border/60">
                                    {travelers.map((t) => (
                                        <li key={t.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-900/[0.07] text-forest-900 dark:bg-emerald-400/10 dark:text-emerald-400">
                                                <User className="h-4 w-4" />
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">
                                                    {t.fullName}
                                                </p>
                                                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                                    {[t.nationality, t.dietaryNotes]
                                                        .filter(Boolean)
                                                        .join(" · ") || "No notes"}
                                                </p>
                                            </div>
                                            {t.leadTraveler && (
                                                <Badge variant="outline" className="shrink-0 rounded-full text-[10px]">
                                                    Lead
                                                </Badge>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                    {!cancelled && <PickupCard booking={booking} />}

                    <PaymentHistory
                        payments={payments}
                        currency={booking.currency ?? "USD"}
                    />
                </div>

                {/* Sidebar */}
                <aside className="min-w-0 space-y-5 sm:space-y-6 lg:sticky lg:top-24">
                    <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
                        <CardContent className="p-5 sm:p-6">
                            <SectionLabel>Payment summary</SectionLabel>

                            <p className="mt-5 font-display text-3xl font-semibold tabular-nums tracking-tight">
                                {money(position.paid, booking.currency)}
                                <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                                    of {money(position.total, booking.currency)}
                                </span>
                            </p>

                            <PaymentBar percent={position.percent} className="mt-4" />
                            <p className="mt-2 text-xs text-muted-foreground">
                                {position.percent}% paid
                            </p>

                            <dl className="mt-5 space-y-3 border-t border-border/60 pt-5 text-sm">
                                {position.deposit > 0 && (
                                    <div className="flex items-center justify-between gap-3">
                                        <dt className="text-muted-foreground">Deposit</dt>
                                        <dd className="font-semibold tabular-nums">
                                            {money(position.deposit, booking.currency)}
                                        </dd>
                                    </div>
                                )}
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Paid so far</dt>
                                    <dd className="font-semibold tabular-nums">
                                        {money(position.paid, booking.currency)}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-muted-foreground">Balance</dt>
                                    <dd
                                        className={`font-semibold tabular-nums ${
                                            position.balance > 0 ? "text-amber-700 dark:text-amber-400" : "text-emerald-700 dark:text-emerald-400"
                                        }`}
                                    >
                                        {position.balance > 0
                                            ? money(position.balance, booking.currency)
                                            : "Settled"}
                                    </dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    {acceptedQuote && (
                        <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
                            <CardContent className="p-5 sm:p-6">
                                <SectionLabel>Documents</SectionLabel>

                                <button
                                    type="button"
                                    onClick={downloadAcceptedQuote}
                                    className="group mt-4 flex w-full items-center gap-3 rounded-2xl border border-border/70 bg-muted/20 p-3.5 text-left transition-colors hover:border-coral/30 hover:bg-coral/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-coral">
                                        <FileText className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold">
                                            Accepted quote
                                        </span>
                                        <span className="block text-xs text-muted-foreground">
                                            PDF
                                        </span>
                                    </span>
                                    <ArrowDownToLine className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-coral" />
                                </button>
                            </CardContent>
                        </Card>
                    )}

                    <SupportCard />
                </aside>
            </div>
        </div>
    );
}