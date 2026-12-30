"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, RefreshCw, Smartphone, XCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { paymentApi, type MpesaPromptStatus } from "@/lib/payment-api";
import { SectionLabel, money } from "@/components/trip/trip-ui";

import type { ApiError } from "@/types/index-types";

const FIELD =
    "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-coral/50 focus-visible:ring-2 focus-visible:ring-coral/30 disabled:opacity-60 aria-[invalid=true]:border-destructive";

const POLL_MS = 4000;
const MAX_POLLS = 45; // about three minutes

type Phase = "idle" | "sending" | "waiting" | "paid" | "failed" | "review" | "timeout";

/** 0712 345 678, +254712345678 and 254712345678 all become 254712345678. */
function normalisePhone(input: string) {
    const digits = input.replace(/\D/g, "");
    if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`;
    return digits;
}

export type MpesaPromptCardProps = ({ bookingId: string } | { quoteId: string }) & {
    /** Currency of the quote or booking. The phone is always charged in KES. */
    currency: string;
    /** Outstanding balance in that currency. */
    amountDue: number;
    /** Amount the form starts with (for example the deposit). Defaults to the balance. */
    defaultAmount?: number;
    /** Least that may be paid now (the deposit while the booking is held). The server enforces it too. */
    minAmount?: number;
    /** Quick-fill buttons under the amount field. */
    suggestions?: Array<{ label: string; amount: number }>;
    onPaid: () => void;
    onUnavailable?: () => void;
};

export function MpesaPromptCard(props: MpesaPromptCardProps) {
    const { currency, amountDue, defaultAmount, minAmount, suggestions, onPaid } = props;

    // Shillings are whole; other currencies take cents.
    const isKes = currency.toUpperCase() === "KES";
    const scale = isKes ? 1 : 100;
    const exact = (n: number) => Number((n * scale).toFixed(6));
    const roundUp = (n: number) => Math.ceil(exact(n)) / scale;
    const maxAmount = Math.floor(exact(amountDue)) / scale;
    const smallest = 1 / scale;
    const floorAmount = Math.min(Math.max(smallest, roundUp(minAmount ?? 0)), Math.max(maxAmount, smallest));
    const clamp = (n: number) => Math.min(Math.max(roundUp(n), floorAmount), maxAmount);

    const [phone, setPhone] = useState("");
    const [amount, setAmount] = useState(() =>
        String(Math.min(roundUp(defaultAmount ?? maxAmount), maxAmount)),
    );
    const [touched, setTouched] = useState(false);
    const [phase, setPhase] = useState<Phase>("idle");
    const [message, setMessage] = useState<string | null>(null);
    const [receipt, setReceipt] = useState<string | null>(null);

    // Latest callback without restarting the poll; and a cancel token per poll run.
    const onPaidRef = useRef(onPaid);
    const pollToken = useRef<{ cancelled: boolean } | null>(null);
    const paymentIdRef = useRef<string | null>(null);

    useEffect(() => {
        onPaidRef.current = onPaid;
    }, [onPaid]);

    // If the balance shrinks (a payment landed), never leave an amount above it.
    useEffect(() => {
        setAmount((current) => (Number(current) > maxAmount ? String(maxAmount) : current));
    }, [maxAmount]);

    const stopPolling = useCallback(() => {
        if (pollToken.current) pollToken.current.cancelled = true;
        pollToken.current = null;
    }, []);

    useEffect(() => stopPolling, [stopPolling]);

    const normalised = normalisePhone(phone);
    const amountNumber = Number(amount);

    const phoneError = /^254[17]\d{8}$/.test(normalised)
        ? null
        : "Enter a Safaricom number like 0712 345 678.";
    const wellFormed = (isKes ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(amount.trim()) && amountNumber > 0;
    const amountError = !wellFormed
        ? isKes
            ? "Enter a whole number of shillings."
            : "Enter an amount with at most two decimal places."
        : amountNumber > maxAmount
            ? `That is more than the ${money(maxAmount, currency)} still due.`
            : amountNumber < floorAmount
                ? `The minimum to confirm your booking is ${money(floorAmount, currency)}.`
                : null;

    // Shilling estimate for other currencies. The server works out the real charge.
    const previewAmount = !isKes && !amountError ? amountNumber : null;
    const [preview, setPreview] = useState<{ amount: number; kes: number } | null>(null);

    useEffect(() => {
        if (previewAmount === null) return;
        let stale = false;
        const timer = window.setTimeout(() => {
            paymentApi
                .mpesaPreview(currency, previewAmount)
                .then((r) => !stale && setPreview({ amount: previewAmount, kes: Number(r.kesAmount) }))
                .catch(() => !stale && setPreview(null));
        }, 400);
        return () => {
            stale = true;
            window.clearTimeout(timer);
        };
    }, [currency, previewAmount]);

    const busy = phase === "sending" || phase === "waiting";

    /**
     * One request at a time: the next check is scheduled only after the previous one
     * finishes, so slow responses never pile up.
     */
    const poll = useCallback(
        (paymentId: string) => {
            stopPolling();
            const token = { cancelled: false };
            pollToken.current = token;
            paymentIdRef.current = paymentId;
            let attempts = 0;

            const finish = (result: MpesaPromptStatus) => {
                setMessage(result.message ?? null);

                if (result.status === "SUCCESS") {
                    setReceipt(result.mpesaReceiptNumber ?? null);
                    setPhase("paid");
                    toast.success("Payment received. Thank you!");
                    onPaidRef.current();
                } else if (result.status === "REQUIRES_REVIEW") {
                    setPhase("review");
                } else {
                    // FAILED, CANCELLED, EXPIRED, REFUNDED
                    setPhase("failed");
                }
            };

            const tick = async () => {
                if (token.cancelled) return;
                attempts += 1;

                try {
                    const result = await paymentApi.mpesaPromptStatus(paymentId);
                    if (token.cancelled) return;

                    if (result.status !== "PENDING") {
                        pollToken.current = null;
                        finish(result);
                        return;
                    }
                } catch {
                    // One failed poll is not a failed payment. Keep trying until the limit.
                }

                if (attempts >= MAX_POLLS) {
                    pollToken.current = null;
                    setPhase("timeout");
                    return;
                }
                window.setTimeout(tick, POLL_MS);
            };

            window.setTimeout(tick, POLL_MS);
        },
        [stopPolling],
    );

    async function start(event: React.FormEvent) {
        event.preventDefault();
        setTouched(true);
        if (busy || phoneError || amountError) return;

        setPhase("sending");
        setMessage(null);
        setReceipt(null);

        try {
            const result = await paymentApi.startMpesaPrompt({
                ...("quoteId" in props ? { quoteId: props.quoteId } : { bookingId: props.bookingId }),
                amount: amountNumber,
                phoneNumber: normalised,
            });
            setPhase("waiting");
            setMessage(result.message ?? "Check your phone and enter your M-Pesa PIN.");
            poll(result.paymentId);
        } catch (err) {
            setPhase("idle");
            const status = (err as ApiError & { status?: number })?.status;
            if (!status || status >= 500) props.onUnavailable?.();
            toast.error(
                (err as ApiError)?.message || "Couldn't start the M-Pesa payment. Please try again.",
            );
        }
    }

    function checkAgain() {
        if (!paymentIdRef.current) return;
        setPhase("waiting");
        poll(paymentIdRef.current);
    }

    return (
        <Card className="overflow-hidden rounded-3xl border-emerald-700/20 shadow-sm">
            <CardContent className="p-5 sm:p-7">
                <SectionLabel>Pay with M-Pesa</SectionLabel>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    We send a prompt to your phone. Enter your M-Pesa PIN to pay. Your booking
                    updates as soon as the payment is confirmed. There is nothing to send us
                    afterwards.
                </p>

                {phase === "paid" ? (
                    <div
                        role="status"
                        className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                    >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        <div>
                            <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                                Payment received
                            </p>
                            {receipt && (
                                <p className="mt-1 font-mono text-xs text-emerald-800 dark:text-emerald-300">
                                    Receipt {receipt}
                                </p>
                            )}
                        </div>
                    </div>
                ) : (
                    <form onSubmit={start} noValidate className="mt-5 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="block">
                                <span className="text-xs font-semibold">M-Pesa phone number</span>
                                <input
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    disabled={busy}
                                    inputMode="tel"
                                    autoComplete="tel"
                                    placeholder="0712 345 678"
                                    aria-invalid={touched && !!phoneError}
                                    className={`${FIELD} mt-1.5`}
                                />
                                {touched && phoneError && (
                                    <span role="alert" className="mt-1 block text-xs text-destructive">
                                        {phoneError}
                                    </span>
                                )}
                            </label>

                            <label className="block">
                                <span className="text-xs font-semibold">Amount ({currency})</span>
                                <input
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    disabled={busy}
                                    inputMode={isKes ? "numeric" : "decimal"}
                                    aria-invalid={touched && !!amountError}
                                    className={`${FIELD} mt-1.5 tabular-nums`}
                                />
                                {touched && amountError ? (
                                    <span role="alert" className="mt-1 block text-xs text-destructive">
                                        {amountError}
                                    </span>
                                ) : (
                                    <span className="mt-1 block text-[11px] text-muted-foreground">
                                        {floorAmount > smallest
                                            ? `Minimum ${money(floorAmount, currency)} to confirm your booking. `
                                            : ""}
                                        Up to {money(maxAmount, currency)}, the balance due.
                                    </span>
                                )}
                            </label>
                        </div>

                        {!isKes && (
                            <p role="status" className="text-xs leading-5 text-muted-foreground">
                                {preview && preview.amount === previewAmount
                                    ? `Your phone will be charged about ${money(preview.kes, "KES")}.`
                                    : "Your phone is charged in Kenyan shillings. Check the amount on the prompt before entering your PIN."}
                            </p>
                        )}

                        {suggestions && suggestions.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {suggestions.map((s) => (
                                    <button
                                        key={s.label}
                                        type="button"
                                        disabled={busy}
                                        onClick={() => setAmount(String(clamp(s.amount)))}
                                        className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-coral/40 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral disabled:opacity-50"
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        {phase === "waiting" && (
                            <div
                                role="status"
                                className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20"
                            >
                                <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-amber-700 dark:text-amber-400" />
                                <p className="text-sm leading-6 text-amber-900 dark:text-amber-200">
                                    {message} Waiting for confirmation…
                                </p>
                            </div>
                        )}

                        {phase === "failed" && (
                            <div
                                role="alert"
                                className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900/60 dark:bg-red-950/20"
                            >
                                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" />
                                <p className="text-sm leading-6 text-red-800 dark:text-red-300">
                                    {message ?? "The payment didn't go through."} You can try again.
                                </p>
                            </div>
                        )}

                        {phase === "review" && (
                            <div
                                role="status"
                                className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-200"
                            >
                                {message} Our team will confirm it and email you.
                            </div>
                        )}

                        {phase === "timeout" && (
                            <div
                                role="status"
                                className="space-y-3 rounded-2xl border border-border bg-muted/30 p-4 text-sm leading-6 text-muted-foreground"
                            >
                                <p>
                                    We haven&apos;t heard back yet. If you entered your PIN, the payment will
                                    show here once it is confirmed. Please don&apos;t pay again until
                                    you&apos;ve checked.
                                </p>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={checkAgain}
                                    className="h-9 rounded-xl"
                                >
                                    <RefreshCw className="h-3.5 w-3.5" />
                                    Check again
                                </Button>
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="accent"
                            disabled={busy || phase === "timeout"}
                            className="h-12 w-full rounded-xl text-sm font-semibold shadow-md"
                        >
                            {busy ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    {phase === "sending" ? "Sending prompt…" : "Waiting for your PIN…"}
                                </>
                            ) : (
                                <>
                                    <Smartphone className="h-4 w-4" />
                                    Send M-Pesa prompt
                                </>
                            )}
                        </Button>
                    </form>
                )}

            </CardContent>
        </Card>
    );
}