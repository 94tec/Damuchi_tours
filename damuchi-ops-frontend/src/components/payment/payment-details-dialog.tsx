"use client";

import { useState } from "react";
import { Building2, Copy, Link2, Share2, Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { copyText } from "@/components/trip/trip-ui";

import type { PaymentDetails } from "@/types/trip-types";

function detailsText(details: PaymentDetails, reference: string) {
    return [
        details.mpesaPaybill && `M-Pesa paybill: ${details.mpesaPaybill}`,
        details.mpesaAccount && `Account number: ${details.mpesaAccount}`,
        details.bankName && `Bank: ${details.bankName}`,
        details.bankAccountName && `Account name: ${details.bankAccountName}`,
        details.bankAccountNumber && `Account number: ${details.bankAccountNumber}`,
        details.bankBranch && `Branch: ${details.bankBranch}`,
        details.bankSwift && `SWIFT: ${details.bankSwift}`,
        `Reference: ${reference}`,
    ]
        .filter(Boolean)
        .join("\n");
}

function Row({ label, value }: { label: string; value?: string | null }) {
    if (!value) return null;
    return (
        <div className="flex items-center justify-between gap-3 border-b border-border/50 py-2.5 last:border-0">
            <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
                <p className="mt-0.5 break-words font-mono text-sm font-semibold">{value}</p>
            </div>
            <button
                type="button"
                onClick={() => copyText(value, `${label} copied.`)}
                aria-label={`Copy ${label}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-coral/40 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
                <Copy className="h-3.5 w-3.5" />
            </button>
        </div>
    );
}

export interface PaymentDetailsDialogProps {
    details: PaymentDetails | null;
    /** What the customer puts in the transfer narration. */
    reference: string;
    /** Label of the trigger button. */
    label?: string;
}

/**
 * "View payment details": everything needed to pay by hand, available at any time,
 * including when online payment is down. Paying this way needs a transaction code
 * afterwards so our team can verify it.
 */
export function PaymentDetailsDialog({
                                         details,
                                         reference,
                                         label = "View payment details",
                                     }: PaymentDetailsDialogProps) {
    const [open, setOpen] = useState(false);
    if (!details) return null;

    const hasPaybill = !!(details.mpesaPaybill || details.mpesaAccount);
    const hasBank = !!(details.bankAccountNumber || details.bankName);
    if (!hasPaybill && !hasBank) return null;

    async function share() {
        const text = detailsText(details as PaymentDetails, reference);
        try {
            if (navigator.share) await navigator.share({ title: "Payment details", text });
            else {
                await navigator.clipboard.writeText(text);
                toast.success("Payment details copied.");
            }
        } catch (err) {
            if ((err as Error)?.name !== "AbortError") toast.error("Couldn't share the details.");
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-xs font-semibold text-coral underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
            >
                {label}
            </button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-3xl sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Payment details</DialogTitle>
                        <DialogDescription>
                            For paying by hand. If you pay online instead, it is confirmed
                            automatically and you send us nothing.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="rounded-2xl border border-coral/20 bg-coral/[0.05] p-4">
                            <p className="text-[11px] font-medium text-muted-foreground">
                                Put this in the reference / narration
                            </p>
                            <div className="mt-1 flex items-center justify-between gap-3">
                                <p className="break-all font-mono text-sm font-bold">{reference}</p>
                                <button
                                    type="button"
                                    onClick={() => copyText(reference, "Reference copied.")}
                                    aria-label="Copy reference"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-coral"
                                >
                                    <Copy className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>

                        {hasPaybill && (
                            <section>
                                <h3 className="flex items-center gap-2 text-sm font-bold">
                                    <Smartphone className="h-4 w-4 text-coral" aria-hidden="true" />
                                    M-Pesa paybill
                                </h3>
                                <div className="mt-1 rounded-2xl border border-border/70 px-4">
                                    <Row label="Paybill number" value={details.mpesaPaybill} />
                                    <Row label="Account number" value={details.mpesaAccount} />
                                </div>
                            </section>
                        )}

                        {hasBank && (
                            <section>
                                <h3 className="flex items-center gap-2 text-sm font-bold">
                                    <Building2 className="h-4 w-4 text-coral" aria-hidden="true" />
                                    Bank transfer
                                </h3>
                                <div className="mt-1 rounded-2xl border border-border/70 px-4">
                                    <Row label="Bank" value={details.bankName} />
                                    <Row label="Account name" value={details.bankAccountName} />
                                    <Row label="Account number" value={details.bankAccountNumber} />
                                    <Row label="Branch" value={details.bankBranch} />
                                    <Row label="SWIFT code" value={details.bankSwift} />
                                </div>
                            </section>
                        )}

                        <ol className="list-decimal space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
                            <li>Pay the amount shown on your payment page, using the reference above.</li>
                            <li>Copy the transaction code from your SMS or bank receipt.</li>
                            <li>
                                Send it on the payment page. Our team matches it to our statement and
                                confirms your booking. We never confirm from a screenshot alone.
                            </li>
                        </ol>

                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="h-10 rounded-xl"
                                onClick={() =>
                                    copyText(detailsText(details, reference), "Payment details copied.")
                                }
                            >
                                <Copy className="h-3.5 w-3.5" />
                                Copy all
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                className="h-10 rounded-xl"
                                onClick={() => void share()}
                            >
                                <Share2 className="h-3.5 w-3.5" />
                                Share
                            </Button>
                        </div>

                        <Button
                            type="button"
                            variant="ghost"
                            className="h-9 w-full rounded-xl text-xs"
                            onClick={() =>
                                copyText(window.location.href.split("#")[0], "Payment page link copied.")
                            }
                        >
                            <Link2 className="h-3.5 w-3.5" />
                            Copy link to this payment page (sign-in required)
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}