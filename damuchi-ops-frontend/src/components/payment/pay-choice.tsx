"use client";

import { useState } from "react";
import { Building2, Share2, Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import type { PaymentDetails } from "@/types/trip-types";

type Method = "mpesa" | "bank";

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

/** Two clear choices after a quote is accepted: M-Pesa or bank transfer. */
export function PayChoice({
                              mpesaPrompt,
                              hasPaybill,
                              details,
                              reference,
                              renderManual,
                          }: {
    /** The M-Pesa prompt card, or null when the prompt isn't offered. */
    mpesaPrompt: React.ReactNode;
    hasPaybill: boolean;
    details: PaymentDetails | null;
    reference: string;
    renderManual: (channel: "MPESA" | "BANK_TRANSFER") => React.ReactNode;
}) {
    const [method, setMethod] = useState<Method | null>(null);
    // Once opened, the prompt stays mounted so switching tabs doesn't stop its status check.
    const [promptOpened, setPromptOpened] = useState(false);

    const mpesaAvailable = !!mpesaPrompt || hasPaybill;
    const hasBank = !!details?.bankAccountNumber;

    function choose(next: Method) {
        setMethod(next);
        if (next === "mpesa" && mpesaPrompt) setPromptOpened(true);
    }

    return (
        <div id="payment" className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
                <Button
                    type="button"
                    variant={method === "bank" ? "outline" : "accent"}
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
