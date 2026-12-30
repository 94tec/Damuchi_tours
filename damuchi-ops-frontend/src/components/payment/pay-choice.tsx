"use client";

import { useState } from "react";
import { Building2, CreditCard, Share2, Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import type { PaymentDetails } from "@/types/trip-types";

type Method = "mpesa" | "bank" | "online";

/** Opens the phone's share sheet; copies the details where there isn't one. */
async function shareBankDetails(details: PaymentDetails, reference: string) {
    const text = [
        details.bankName && `Bank: ${details.bankName}`,
        details.bankAccountName && `Account name: ${details.bankAccountName}`,
        details.bankAccountNumber && `Account number: ${details.bankAccountNumber}`,
        details.bankBranch && `Branch: ${details.bankBranch}`,
        details.bankSwift && `SWIFT: ${details.bankSwift}`,
        `Reference: ${reference}`,
    ]
        .filter(Boolean)
        .join("\n");

    try {
        if (navigator.share) {
            await navigator.share({ title: "Bank transfer details", text });
        } else {
            await navigator.clipboard.writeText(text);
            toast.success("Bank details copied.");
        }
    } catch (err) {
        // Closing the share sheet is not an error.
        if ((err as Error)?.name !== "AbortError") toast.error("Couldn't share the details.");
    }
}

/** Choices after a quote is accepted: M-Pesa, bank transfer and, when offered, online checkout. */
export function PayChoice({
                              mpesaPrompt,
                              hasPaybill,
                              details,
                              reference,
                              renderManual,
                              onlineCheckout,
                              onlineUnavailable = false,
                              onRetryOnline,
                          }: {
    /** The M-Pesa prompt card, or null when the prompt isn't offered. */
    mpesaPrompt: React.ReactNode;
    hasPaybill: boolean;
    details: PaymentDetails | null;
    reference: string;
    renderManual: (channel: "MPESA" | "BANK_TRANSFER") => React.ReactNode;
    /** The online checkout card, or null when it isn't offered. */
    onlineCheckout?: React.ReactNode;
    /** Online checkout was tried and couldn't be reached. */
    onlineUnavailable?: boolean;
    onRetryOnline?: () => void;
}) {
    const [method, setMethod] = useState<Method | null>(null);
    // Once opened, the prompt stays mounted so switching tabs doesn't stop its status check.
    const [promptOpened, setPromptOpened] = useState(false);

    const mpesaAvailable = !!mpesaPrompt || hasPaybill;
    const hasBank = !!details?.bankAccountNumber;

    const showOnline = !!onlineCheckout || onlineUnavailable;

    function choose(next: Method) {
        setMethod(next);
        if (next === "mpesa" && mpesaPrompt) setPromptOpened(true);
    }

    return (
        <div id="payment" className="space-y-4">
            <div className={`grid gap-3 ${showOnline ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                <Button
                    type="button"
                    variant={method === null || method === "mpesa" ? "accent" : "outline"}
                    aria-pressed={method === "mpesa"}
                    disabled={!mpesaAvailable}
                    onClick={() => choose("mpesa")}
                    className="h-12 rounded-xl text-sm font-semibold"
                >
                    <Smartphone className="h-4 w-4" />
                    Pay with M-Pesa
                </Button>
                <Button
                    type="button"
                    variant={method === "bank" ? "accent" : "outline"}
                    aria-pressed={method === "bank"}
                    onClick={() => choose("bank")}
                    className="h-12 rounded-xl text-sm font-semibold"
                >
                    <Building2 className="h-4 w-4" />
                    Pay by bank transfer
                </Button>
                {showOnline && (
                    <Button
                        type="button"
                        variant={method === "online" ? "accent" : "outline"}
                        aria-pressed={method === "online"}
                        onClick={() => choose("online")}
                        className="h-12 rounded-xl text-sm font-semibold"
                    >
                        <CreditCard className="h-4 w-4" />
                        Pay online
                    </Button>
                )}
            </div>

            {!mpesaAvailable && details && (
                <p className="text-xs text-muted-foreground">
                    M-Pesa isn&apos;t available yet. Please use a bank transfer.
                </p>
            )}

            {promptOpened && mpesaPrompt && (
                <div className={method === "mpesa" ? "" : "hidden"}>{mpesaPrompt}</div>
            )}

            {method === "mpesa" && !mpesaPrompt && renderManual("MPESA")}

            {method === "online" && onlineCheckout}

            {method === "online" && onlineUnavailable && (
                <div role="status" className="space-y-2 text-sm text-muted-foreground">
                    <p>Online payment isn&apos;t available right now. Please use another option.</p>
                    <Button type="button" variant="outline" onClick={onRetryOnline} className="h-10 rounded-xl">
                        Try again
                    </Button>
                </div>
            )}

            {method === "bank" && (
                <>
                    {hasBank && details && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => void shareBankDetails(details, reference)}
                            className="h-11 w-full rounded-xl"
                        >
                            <Share2 className="h-4 w-4" />
                            Share bank details
                        </Button>
                    )}
                    {renderManual("BANK_TRANSFER")}
                </>
            )}
        </div>
    );
}