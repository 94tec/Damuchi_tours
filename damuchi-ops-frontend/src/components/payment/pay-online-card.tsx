"use client";

import { useState } from "react";
import { CreditCard, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionLabel, money } from "@/components/trip/trip-ui";
import { asText, ceilTo, floorTo } from "@/lib/amount-steps";
import { paymentApi } from "@/lib/payment-api";

import type { ApiError } from "@/types/index-types";

const FIELD =
    "h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-coral/50 focus-visible:ring-2 focus-visible:ring-coral/30 disabled:opacity-60 aria-[invalid=true]:border-destructive";

/** Only ever send the customer to the gateway's own domain. */
const CHECKOUT_HOSTS = ["paystack.com"];

function safeCheckoutUrl(raw: string): string | null {
    try {
        const url = new URL(raw);
        const trusted = CHECKOUT_HOSTS.some(
            (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
        );
        return url.protocol === "https:" && trusted ? url.toString() : null;
    } catch {
        return null;
    }
}

export type PayTarget = { bookingId: string } | { quoteId: string };

export interface PayOnlineCardProps {
    /** What is being paid: an existing booking, or an accepted quote before the booking exists. */
    target: PayTarget;
    /** Currency of the amounts below (the booking's or quote's own). */
    currency: string;
    amountDue: number;
    defaultAmount?: number;
    minAmount?: number;
    suggestions?: Array<{ label: string; amount: number }>;
    /** The gateway could not be reached: the page should lead with manual payment. */
    onUnavailable?: () => void;
}

export function PayOnlineCard({
                                  target,
                                  currency,
                                  amountDue,
                                  defaultAmount,
                                  minAmount,
                                  suggestions,
                                  onUnavailable,
                              }: PayOnlineCardProps) {
    const code = currency.toUpperCase();
    const isKes = code === "KES";
    const step = isKes ? 1 : 0.01;

    const maxAmount = floorTo(amountDue, isKes);
    const floorAmount = Math.min(
        Math.max(step, ceilTo(minAmount ?? step, isKes)),
        Math.max(maxAmount, step),
    );
    const clamp = (n: number) => Math.min(Math.max(ceilTo(n, isKes), floorAmount), maxAmount);

    const [amount, setAmount] = useState(() =>
        asText(Math.min(ceilTo(defaultAmount ?? maxAmount, isKes), maxAmount)),
    );
    const [touched, setTouched] = useState(false);
    const [busy, setBusy] = useState(false);

    const amountNumber = Number(amount);
    const wellFormed = (isKes ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(amount.trim()) && amountNumber > 0;
    const amountError = !wellFormed
        ? isKes
            ? "Enter a whole number of shillings."
            : "Enter an amount with at most two decimal places."
        : amountNumber > maxAmount + 1e-9
            ? `That is more than the ${money(maxAmount, code)} still due.`
            : amountNumber < floorAmount - 1e-9
                ? `The minimum payment is ${money(floorAmount, code)}.`
                : null;

    async function start(event: React.FormEvent) {
        event.preventDefault();
        setTouched(true);
        if (busy || amountError) return;

        setBusy(true);
        try {
            const result = await paymentApi.startOnlineCheckout({ ...target, amount: amountNumber });
            const url = safeCheckoutUrl(result.authorizationUrl);
            if (!url) {
                setBusy(false);
                toast.error("We couldn't open the secure payment page. Please try again.");
                return;
            }
            // Leave the page; the return page confirms the payment.
            window.location.assign(url);
        } catch (err) {
            setBusy(false);
            const status = (err as ApiError & { status?: number })?.status;
            if (!status || status >= 500) {
                toast.error("Online payment isn't available right now. You can pay by paybill or bank transfer instead.");
                onUnavailable?.();
            } else {
                toast.error((err as ApiError)?.message || "Couldn't start the payment. Please try again.");
            }
        }
    }

    return (
        <Card className="overflow-hidden rounded-3xl border-coral/25 shadow-sm">
            <CardContent className="p-5 sm:p-7">
                <SectionLabel>Pay online</SectionLabel>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    You&apos;ll go to our payment partner&apos;s secure page to pay by card, M-Pesa,
                    Airtel Money or bank transfer. It is confirmed automatically and you send us
                    nothing afterwards.
                </p>

                <form onSubmit={start} noValidate className="mt-5 space-y-4">
                    <label className="block">
                        <span className="text-xs font-semibold">Amount ({code})</span>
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
                                {floorAmount > step ? `Minimum ${money(floorAmount, code)}. ` : ""}
                                Up to {money(maxAmount, code)}, the amount due.
                            </span>
                        )}
                    </label>

                    {suggestions && suggestions.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {suggestions.map((s) => (
                                <button
                                    key={s.label}
                                    type="button"
                                    disabled={busy}
                                    onClick={() => setAmount(asText(clamp(s.amount)))}
                                    className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold transition-colors hover:border-coral/40 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral disabled:opacity-50"
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    )}

                    <p className="flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                        We never see or store your card details.
                    </p>

                    <Button
                        type="submit"
                        variant="accent"
                        disabled={busy}
                        className="h-12 w-full rounded-xl text-sm font-semibold shadow-md"
                    >
                        {busy ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Opening secure payment…
                            </>
                        ) : (
                            <>
                                <CreditCard className="h-4 w-4" />
                                Continue to secure payment
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}