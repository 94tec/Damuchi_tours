"use client";

import { useMemo, useState } from "react";
import {
    AlertTriangle,
    BadgeCheck,
    Building2,
    Check,
    Clock3,
    Copy,
    RefreshCw,
    ShieldCheck,
    Smartphone,
    XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { tripApi } from "@/lib/trip-api";
import {
    SectionLabel,
    copyText,
    formatDateTime,
    money,
} from "@/components/trip/trip-ui";

import type { ApiError } from "@/types/index-types";
import type {
    PaymentChannel,
    PaymentDetails,
    PaymentSubmissionStatus,
    PaymentSubmissionView,
} from "@/types/trip-types";

/* ============================================================
   HELPERS
============================================================ */

const FIELD =
    "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-coral/50 focus-visible:ring-2 focus-visible:ring-coral/30 disabled:opacity-60";

const MPESA_CODE = /^[A-Z0-9]{10}$/;
const GENERIC_CODE = /^[A-Z0-9][A-Z0-9\-/_]{5,39}$/;

/** yyyy-MM-ddTHH:mm in the browser's local time, for <input type=datetime-local>. */
function nowLocalInput() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

const STATUS_VIEW: Record<
    PaymentSubmissionStatus,
    { label: string; className: string; icon: React.ElementType }
> = {
    PENDING_VERIFICATION: {
        label: "Being verified",
        className:
            "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-400",
        icon: Clock3,
    },
    VERIFIED: {
        label: "Verified",
        className:
            "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-400",
        icon: BadgeCheck,
    },
    REJECTED: {
        label: "Not verified",
        className:
            "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400",
        icon: XCircle,
    },
};

/* ============================================================
   PAYMENT HISTORY
============================================================ */

export function PaymentHistory({
                                   payments,
                                   currency,
                               }: {
    payments: PaymentSubmissionView[];
    currency: string;
}) {
    if (payments.length === 0) return null;

    return (
        <Card className="overflow-hidden rounded-3xl border-border/70 shadow-sm">
            <CardContent className="p-5 sm:p-7">
                <SectionLabel>Your payments</SectionLabel>

                <ul className="mt-5 space-y-3">
                    {payments.map((p) => {
                        const view =
                            STATUS_VIEW[p.status] ?? STATUS_VIEW.PENDING_VERIFICATION;
                        const Icon = view.icon;
                        const cur = p.currency ?? currency;
                        const partial =
                            p.status === "VERIFIED" &&
                            p.verifiedAmount != null &&
                            Number(p.verifiedAmount) < Number(p.amountPaid);

                        return (
                            <li
                                key={p.id}
                                className="rounded-2xl border border-border/70 bg-muted/20 p-4"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="font-display text-lg font-semibold tabular-nums">
                                            {money(
                                                p.status === "VERIFIED" &&
                                                p.verifiedAmount != null
                                                    ? p.verifiedAmount
                                                    : p.amountPaid,
                                                cur,
                                            )}
                                        </p>
                                        <p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">
                                            {p.channel === "MPESA" ? "M-Pesa" : "Bank"} ·{" "}
                                            {p.referenceCode}
                                        </p>
                                    </div>

                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold ${view.className}`}
                                    >
                                        <Icon className="h-3 w-3" aria-hidden="true" />
                                        {view.label}
                                    </span>
                                </div>

                                <p className="mt-2 text-[11px] text-muted-foreground">
                                    Submitted {formatDateTime(p.createdDate)}
                                    {p.verifiedAt &&
                                        ` · Verified ${formatDateTime(p.verifiedAt)}`}
                                </p>

                                {partial && (
                                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                                        You told us {money(p.amountPaid, cur)}; we
                                        confirmed {money(p.verifiedAmount, cur)} on our
                                        statement.
                                    </p>
                                )}

                                {p.status === "REJECTED" && (
                                    <p
                                        role="note"
                                        className="mt-3 rounded-xl border border-red-200/70 bg-red-50/60 p-3 text-xs leading-5 text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300"
                                    >
                                        {p.rejectionReason ||
                                            "We couldn't match this payment. Please contact us and we'll help."}
                                    </p>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </CardContent>
        </Card>
    );
}

/* ============================================================
   INSTRUCTION ROW
============================================================ */

function DetailLine({
                        label,
                        value,
                        copyLabel,
                    }: {
    label: string;
    value?: string | null;
    copyLabel?: string;
}) {
    if (!value) return null;

    return (
        <div className="flex items-center justify-between gap-3 border-b border-border/50 py-3 last:border-0">
            <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
                <p className="mt-0.5 break-words font-mono text-sm font-semibold text-foreground">
                    {value}
                </p>
            </div>

            <button
                type="button"
                onClick={() => copyText(value, `${copyLabel ?? label} copied.`)}
                aria-label={`Copy ${label}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-coral/40 hover:bg-coral/5 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
                <Copy className="h-3.5 w-3.5" />
            </button>
        </div>
    );
}

/* ============================================================
   PAY PANEL
============================================================ */

export interface PayPanelProps {
    enquiryId: string;
    /** The accepted quote the payment is filed against. */
    quoteId: string;
    currency: string;
    /** Outstanding amount; the form never accepts more than this. */
    amountDue: number;
    /** Booking reference (or quote number) to quote on the payment. */
    reference?: string | null;
    details: PaymentDetails | null;
    detailsFailed?: boolean;
    /** A claim is already waiting for staff. */
    hasPending: boolean;
    /** Amount the form starts with. Defaults to amountDue. */
    defaultAmount?: number;
    /** Least that may be submitted (the deposit while the booking is held). */
    minAmount?: number;
    /** Optional quick-fill chips under the amount field, e.g. deposit and full amount. */
    suggestions?: Array<{ label: string; amount: number }>;
    onSubmitted: () => void;
    /** Tab shown first. */
    initialChannel?: PaymentChannel;
}

export function PayPanel({
                             enquiryId,
                             quoteId,
                             currency,
                             defaultAmount,
                             minAmount,
                             amountDue,
                             reference,
                             details,
                             detailsFailed,
                             hasPending,
                             suggestions,
                             onSubmitted,
                             initialChannel = "MPESA",
                         }: PayPanelProps) {
    const [channel, setChannel] = useState<PaymentChannel>(initialChannel);
    const [code, setCode] = useState("");
    const [amount, setAmount] = useState(String(defaultAmount ?? amountDue));
    const [when, setWhen] = useState(nowLocalInput);
    const [payer, setPayer] = useState("");
    const [confirmed, setConfirmed] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [touched, setTouched] = useState(false);

    const maxWhen = useMemo(nowLocalInput, []);
    const normalisedCode = code.trim().toUpperCase();
    const amountNumber = Number(amount);

    const errors = {
        code:
            channel === "MPESA"
                ? MPESA_CODE.test(normalisedCode)
                    ? null
                    : "M-Pesa codes are 10 letters and numbers, like SHK7X2ABCD."
                : GENERIC_CODE.test(normalisedCode)
                    ? null
                    : "Enter the bank reference exactly as it appears on your receipt (6–40 characters).",
        amount:
            !Number.isFinite(amountNumber) || amountNumber <= 0
                ? "Enter the amount you paid."
                : !/^\d+(\.\d{1,2})?$/.test(amount.trim())
                    ? "Use at most two decimal places."
                    : amountNumber < Math.min(minAmount ?? 0, amountDue) - 0.001
                        ? `Pay at least ${money(Math.min(minAmount ?? 0, amountDue), currency)} to confirm your booking.`
                        : amountNumber > amountDue + 0.001
                            ? `This is more than the ${money(amountDue, currency)} still due.`
                            : null,
        when: !when
            ? "Choose when you paid."
            : new Date(when).getTime() > Date.now() + 5 * 60_000
                ? "The payment time can't be in the future."
                : null,
    };

    const valid = !errors.code && !errors.amount && !errors.when && confirmed;
    const reason = hasPending
        ? "You already have a payment being verified."
        : amountDue <= 0
            ? "Nothing is due on this booking."
            : null;

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        setTouched(true);
        if (!valid || submitting || reason) return;

        setSubmitting(true);
        try {
            await tripApi.submitPayment(enquiryId, quoteId, {
                channel,
                referenceCode: normalisedCode,
                amountPaid: Number(amountNumber.toFixed(2)),
                paymentDateTime: new Date(when).toISOString(),
                payerName: payer.trim() || undefined,
            });

            toast.success(
                "Payment submitted. We'll verify it against our statement and email you.",
            );
            setCode("");
            setPayer("");
            setConfirmed(false);
            setTouched(false);
            onSubmitted();
        } catch (err) {
            toast.error(
                (err as ApiError)?.message ||
                "Couldn't submit your payment. Please try again.",
            );
        } finally {
            setSubmitting(false);
        }
    }

    const hasMpesa = !!(details?.mpesaPaybill || details?.mpesaAccount);
    const hasBank = !!(details?.bankAccountNumber || details?.bankName);

    return (
        <Card
            className="scroll-mt-24 overflow-hidden rounded-3xl border-coral/25 shadow-lg shadow-coral/5"
        >
            <div className="border-b border-border/60 bg-gradient-to-br from-coral/[0.08] to-transparent px-5 py-5 sm:px-7">
                <SectionLabel>Make your payment</SectionLabel>
                <p className="mt-3 font-display text-3xl font-semibold tracking-tight tabular-nums">
                    {money(amountDue, currency)}
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                        due
                    </span>
                </p>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    Pay with the details below, then send us your transaction code. Your
                    booking updates once our team verifies it.
                </p>
            </div>

            <CardContent className="space-y-6 p-5 sm:p-7">
                {/* Safety */}
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-700/15 bg-emerald-700/[0.04] p-4">
                    <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                    />
                    <p className="text-xs leading-5 text-muted-foreground">
                        Only pay to the details on this page or on your quote PDF. We
                        never ask for payment to a personal number, and we never confirm a
                        payment from a screenshot alone.
                    </p>
                </div>

                {/* Channel */}
                <div
                    role="tablist"
                    aria-label="Payment method"
                    className="grid grid-cols-2 gap-1.5 rounded-2xl border border-border/60 bg-muted/30 p-1.5"
                >
                    {(
                        [
                            ["MPESA", "M-Pesa Paybill", Smartphone],
                            ["BANK_TRANSFER", "Bank transfer", Building2],
                        ] as const
                    ).map(([value, label, Icon]) => (
                        <button
                            key={value}
                            type="button"
                            role="tab"
                            aria-selected={channel === value}
                            onClick={() => setChannel(value)}
                            className={`flex h-11 items-center justify-center gap-2 rounded-xl text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-coral ${
                                channel === value
                                    ? "bg-background text-coral shadow-sm ring-1 ring-coral/20"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            {label}
                        </button>
                    ))}
                </div>

                {/* Instructions */}
                <div className="rounded-2xl border border-border/70 bg-background px-4">
                    {detailsFailed || !details ? (
                        <p className="flex items-start gap-2 py-4 text-xs leading-5 text-muted-foreground">
                            <AlertTriangle
                                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                                aria-hidden="true"
                            />
                            We couldn&apos;t load our payment details. Please refresh, or
                            contact us before paying.
                        </p>
                    ) : channel === "MPESA" ? (
                        hasMpesa ? (
                            <>
                                <DetailLine
                                    label="Paybill number"
                                    value={details.mpesaPaybill}
                                />
                                <DetailLine
                                    label="Account number"
                                    value={details.mpesaAccount}
                                />
                            </>
                        ) : (
                            <p className="py-4 text-xs text-muted-foreground">
                                M-Pesa isn&apos;t available right now. Please use a bank
                                transfer.
                            </p>
                        )
                    ) : hasBank ? (
                        <>
                            <DetailLine label="Bank" value={details.bankName} />
                            <DetailLine
                                label="Account name"
                                value={details.bankAccountName}
                            />
                            <DetailLine
                                label="Account number"
                                value={details.bankAccountNumber}
                            />
                            <DetailLine label="Branch" value={details.bankBranch} />
                            <DetailLine label="SWIFT code" value={details.bankSwift} />
                        </>
                    ) : (
                        <p className="py-4 text-xs text-muted-foreground">
                            Bank transfer details aren&apos;t available right now. Please
                            contact us.
                        </p>
                    )}
                </div>

                {reference && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-coral/20 bg-coral/[0.05] p-4">
                        <div className="min-w-0">
                            <p className="text-[11px] font-medium text-muted-foreground">
                                Put this in the reference / narration
                            </p>
                            <p className="mt-0.5 break-all font-mono text-sm font-bold text-foreground">
                                {reference}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => copyText(reference, "Reference copied.")}
                            aria-label="Copy payment reference"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-coral/40 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                        >
                            <Copy className="h-3.5 w-3.5" />
                        </button>
                    </div>
                )}

                {/* Proof form */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                        <h3 className="text-sm font-bold">I&apos;ve paid. Send my proof.</h3>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            Copy the transaction code exactly as it appears on your SMS or
                            bank receipt.
                        </p>
                    </div>

                    {reason && (
                        <p
                            role="status"
                            className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300"
                        >
                            {reason}
                        </p>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                            <span className="text-xs font-semibold">
                                {channel === "MPESA"
                                    ? "M-Pesa transaction code"
                                    : "Bank reference"}
                            </span>
                            <input
                                value={code}
                                onChange={(e) => setCode(e.target.value.toUpperCase())}
                                disabled={submitting || !!reason}
                                autoComplete="off"
                                autoCapitalize="characters"
                                spellCheck={false}
                                maxLength={40}
                                placeholder={
                                    channel === "MPESA" ? "e.g. SHK7X2ABCD" : "Reference"
                                }
                                aria-invalid={touched && !!errors.code}
                                className={`${FIELD} mt-1.5 font-mono tracking-wide`}
                            />
                            {touched && errors.code && (
                                <span role="alert" className="mt-1 block text-xs text-destructive">
                                    {errors.code}
                                </span>
                            )}
                        </label>

                        <label className="block">
                            <span className="text-xs font-semibold">
                                Amount paid ({currency})
                            </span>
                            <input
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                disabled={submitting || !!reason}
                                inputMode="decimal"
                                aria-invalid={touched && !!errors.amount}
                                className={`${FIELD} mt-1.5 tabular-nums`}
                            />
                            {touched && errors.amount && (
                                <span role="alert" className="mt-1 block text-xs text-destructive">
                                    {errors.amount}
                                </span>
                            )}
                        </label>

                        {suggestions && suggestions.length > 0 && (
                            <div className="flex flex-wrap items-end gap-x-4 gap-y-1 text-[11px] sm:pb-1">
                                {suggestions.map((s) => (
                                    <button
                                        key={s.label}
                                        type="button"
                                        disabled={submitting || !!reason}
                                        onClick={() => setAmount(String(Math.min(s.amount, amountDue)))}
                                        className="font-medium text-primary hover:underline disabled:opacity-50"
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        <label className="block">
                            <span className="text-xs font-semibold">When you paid</span>
                            <input
                                type="datetime-local"
                                value={when}
                                max={maxWhen}
                                onChange={(e) => setWhen(e.target.value)}
                                disabled={submitting || !!reason}
                                aria-invalid={touched && !!errors.when}
                                className={`${FIELD} mt-1.5`}
                            />
                            {touched && errors.when && (
                                <span role="alert" className="mt-1 block text-xs text-destructive">
                                    {errors.when}
                                </span>
                            )}
                        </label>

                        <label className="block sm:col-span-2">
                            <span className="text-xs font-semibold">
                                Name on the payment{" "}
                                <span className="font-normal text-muted-foreground">
                                    (if different from yours)
                                </span>
                            </span>
                            <input
                                value={payer}
                                onChange={(e) => setPayer(e.target.value)}
                                disabled={submitting || !!reason}
                                maxLength={150}
                                className={`${FIELD} mt-1.5`}
                            />
                        </label>
                    </div>

                    <label
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                            confirmed
                                ? "border-coral/30 bg-coral/[0.05]"
                                : "border-border/70 bg-muted/30 hover:bg-muted/50"
                        } ${submitting || reason ? "pointer-events-none opacity-60" : ""}`}
                    >
                        <input
                            type="checkbox"
                            checked={confirmed}
                            onChange={(e) => setConfirmed(e.target.checked)}
                            disabled={submitting || !!reason}
                            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-coral"
                        />
                        <span className="text-xs leading-5 text-muted-foreground">
                            I paid this amount to the details shown above, and the code I
                            entered is from that payment.
                        </span>
                    </label>

                    {touched && !confirmed && (
                        <p role="alert" className="text-xs text-destructive">
                            Please confirm the statement above.
                        </p>
                    )}

                    <Button
                        type="submit"
                        variant="accent"
                        disabled={submitting || !!reason}
                        className="h-12 w-full rounded-xl text-sm font-semibold shadow-md"
                    >
                        {submitting ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Sending…
                            </>
                        ) : (
                            <>
                                <Check className="h-4 w-4" />
                                Send payment proof
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}