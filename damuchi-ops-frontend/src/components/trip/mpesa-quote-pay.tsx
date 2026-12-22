"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { money } from "@/components/trip/trip-ui";
import { paymentApi } from "@/lib/payment-api";

import type { ApiError } from "@/types/index-types";

type Suggestion = { label: string; amount: number };

/** Accepts 07.., 01.., +254.. and 254.. and returns 2547XXXXXXXX, or null. */
function toMsisdn(input: string) {
    const d = input.replace(/\D/g, "").replace(/^0/, "254");
    return /^254[17]\d{8}$/.test(d) ? d : null;
}

export function MpesaQuotePay({
                                  quoteId,
                                  suggestions,
                                  onPaid,
                              }: {
    quoteId: string;
    suggestions: Suggestion[];
    onPaid: () => void;
}) {
    const [choice, setChoice] = useState(0);
    const [phone, setPhone] = useState("");
    const [paymentId, setPaymentId] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const onPaidRef = useRef(onPaid);
    onPaidRef.current = onPaid;

    const selected = suggestions[choice] ?? suggestions[0];

    // Poll until the payment is final, for about two minutes.
    useEffect(() => {
        if (!paymentId) return;
        let stopped = false;
        let tries = 0;
        let timer: number;

        const poll = async () => {
            tries += 1;
            const res = await paymentApi.mpesaPromptStatus(paymentId).catch(() => null);
            if (stopped) return;

            if (res?.message) setMessage(res.message);
            if (res && res.status !== "PENDING") {
                setPaymentId(null);
                if (res.status === "SUCCESS") onPaidRef.current();
                return;
            }
            if (tries >= 30) {
                setPaymentId(null);
                setMessage("Still waiting on M-Pesa. If you were charged, don't pay again. Refresh in a few minutes.");
                return;
            }
            timer = window.setTimeout(poll, 4000);
        };

        timer = window.setTimeout(poll, 4000);
        return () => {
            stopped = true;
            window.clearTimeout(timer);
        };
    }, [paymentId]);

    async function pay() {
        const msisdn = toMsisdn(phone);
        if (!msisdn) {
            setMessage("Enter a Safaricom number, for example 0712 345 678.");
            return;
        }
        setBusy(true);
        setMessage(null);
        try {
            const res = await paymentApi.startMpesaPrompt({
                quoteId,
                amount: Math.floor(selected.amount),
                phoneNumber: msisdn,
            });
            setMessage(res.message ?? "Check your phone and enter your M-Pesa PIN.");
            setPaymentId(res.paymentId);
        } catch (err) {
            setMessage((err as ApiError)?.message || "We couldn't start the payment.");
        } finally {
            setBusy(false);
        }
    }

    const waiting = busy || !!paymentId;

    return (
        <Card className="rounded-3xl border-border/70 shadow-sm">
            <CardContent className="space-y-4 p-5 sm:p-7">
                <h2 className="font-semibold">Pay now with M-Pesa</h2>

                <div className="flex flex-col gap-2 sm:flex-row">
                    {suggestions.map((s, i) => (
                        <Button
                            key={s.label}
                            type="button"
                            variant={i === choice ? "accent" : "outline"}
                            aria-pressed={i === choice}
                            disabled={waiting}
                            onClick={() => setChoice(i)}
                            className="h-11 flex-1 rounded-xl"
                        >
                            {s.label}
                        </Button>
                    ))}
                </div>

                <label className="block text-sm font-medium">
                    M-Pesa phone number
                    <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={waiting}
                        placeholder="0712 345 678"
                        className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3"
                    />
                </label>

                <Button type="button" variant="accent" onClick={pay} disabled={waiting} className="h-11 w-full rounded-xl">
                    {waiting ? "Waiting for M-Pesa" : `Pay ${money(Math.floor(selected.amount), "KES")}`}
                </Button>

                {message && (
                    <p role="status" className="text-sm leading-6 text-muted-foreground">
                        {message}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}