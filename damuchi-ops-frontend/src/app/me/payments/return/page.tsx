"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock3, Loader2, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ENTER } from "@/components/trip/trip-ui";
import { paymentApi } from "@/lib/payment-api";

type View = "checking" | "success" | "failed" | "review" | "timeout" | "missing";

const POLL_MS = 3000;
const MAX_POLLS = 60; // about three minutes
/** Payment ids and gateway references are short and plain. Anything else is ignored. */
const SAFE_ID = /^[A-Za-z0-9_-]{8,64}$/;

function ReturnContent() {
    const params = useSearchParams();
    const raw = params.get("paymentId") ?? params.get("reference") ?? params.get("trxref");
    const paymentId = raw && SAFE_ID.test(raw) ? raw : null;

    const [view, setView] = useState<View>(paymentId ? "checking" : "missing");
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!paymentId) return;

        let stopped = false;
        let attempts = 0;
        let timer: number;

        // Returning from the gateway page is not proof of payment: ask the server.
        const check = async () => {
            attempts += 1;
            try {
                const result = await paymentApi.mpesaPromptStatus(paymentId);
                if (stopped) return;
                setMessage(result.message ?? null);

                if (result.status === "SUCCESS") return setView("success");
                if (result.status === "REQUIRES_REVIEW") return setView("review");
                if (result.status !== "PENDING") return setView("failed");
            } catch {
                // One failed check is not a failed payment. Keep trying until the limit.
            }

            if (attempts >= MAX_POLLS) return setView("timeout");
            timer = window.setTimeout(check, POLL_MS);
        };

        void check();
        return () => {
            stopped = true;
            window.clearTimeout(timer);
        };
    }, [paymentId]);

    const content = {
        checking: {
            icon: <Loader2 className="h-6 w-6 animate-spin text-coral" />,
            title: "Confirming your payment",
            text: "This usually takes a few seconds. Please keep this page open.",
        },
        success: {
            icon: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
            title: "Payment received",
            text: "Thank you. Our team will finalise your booking and email you the details.",
        },
        review: {
            icon: <Clock3 className="h-6 w-6 text-amber-600" />,
            title: "We're checking your payment",
            text: "If you were charged you do not need to pay again. Our team will confirm it and email you.",
        },
        failed: {
            icon: <XCircle className="h-6 w-6 text-red-600" />,
            title: "The payment didn't go through",
            text: message ?? "You have not been charged for a failed payment. You can try again.",
        },
        timeout: {
            icon: <Clock3 className="h-6 w-6 text-amber-600" />,
            title: "Still waiting for confirmation",
            text: "If you completed the payment, it will show on your booking shortly. Please don't pay again until you've checked.",
        },
        missing: {
            icon: <XCircle className="h-6 w-6 text-muted-foreground" />,
            title: "We couldn't find this payment",
            text: "Open My enquiries or My bookings to see where your payment stands.",
        },
    }[view];

    return (
        <div className={`mx-auto w-full max-w-lg py-8 ${ENTER}`}>
            <Card className="rounded-3xl border-border/70 shadow-sm">
                <CardContent className="flex flex-col items-center px-6 py-12 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50">
                        {content.icon}
                    </div>
                    <h1 role="status" className="mt-5 text-lg font-semibold">
                        {content.title}
                    </h1>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{content.text}</p>

                    <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                        <Button asChild className="h-10 rounded-xl">
                            <Link href="/me/bookings">My bookings</Link>
                        </Button>
                        <Button asChild variant="outline" className="h-10 rounded-xl">
                            <Link href="/me/enquiries">My enquiries</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function PaymentReturnPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-lg py-16 text-center text-sm text-muted-foreground">
                    Loading…
                </div>
            }
        >
            <ReturnContent />
        </Suspense>
    );
}