"use client";

import { useState } from "react";
import { Building2, ChevronDown } from "lucide-react";

import { HoldBanner } from "@/components/payment/hold-banner";
import type { PaymentOptions } from "@/components/payment/payment-options";
import { MpesaPromptCard } from "@/components/trip/mpesa-prompt-card";
import { PayPanel } from "@/components/trip/pay-panel";
import {
    money,
    paymentPosition,
    paymentTargets,
} from "@/components/trip/trip-ui";

import type { PaymentDetails, TripBooking } from "@/types/trip-types";

/* ============================================================
   "PAID ANOTHER WAY?" DISCLOSURE
============================================================ */

export function OtherWaysToPay({
                                   defaultOpen,
                                   children,
                               }: {
    defaultOpen: boolean;
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="space-y-5">
            <button
                type="button"
                aria-expanded={open}
                aria-controls="other-ways-to-pay"
                onClick={() => setOpen((value) => !value)}
                className="flex w-full items-center gap-3 rounded-3xl border border-border/70 bg-card p-4 text-left shadow-sm transition-colors hover:border-coral/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:p-5"
            >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">Paid another way?</span>
                    <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                        Bank transfer or paybill. Our team checks it against our statement.
                    </span>
                </span>
                <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        open ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                />
            </button>

            {open && <div id="other-ways-to-pay">{children}</div>}
        </div>
    );
}

/* ============================================================
   PAYMENT SECTION
============================================================ */

export interface PaymentSectionProps {
    booking: TripBooking;
    options: PaymentOptions;
    /** Bank / paybill claims are filed against the enquiry's accepted quote. */
    enquiryId?: string | null;
    quoteId?: string | null;
    /** What the customer puts in the transfer narration. */
    reference?: string | null;
    details: PaymentDetails | null;
    detailsFailed: boolean;
    /** A bank / paybill claim is already waiting for staff. */
    hasPending: boolean;
    onRefresh: () => void;
}

/**
 * Everything a customer needs to pay one booking:
 * the hold countdown, the M-Pesa prompt (primary), and bank / paybill (secondary).
 * The id="payment" anchor lives here so "Pay now" lands on the first card.
 */
export function PaymentSection({
                                   booking,
                                   options,
                                   enquiryId,
                                   quoteId,
                                   reference,
                                   details,
                                   detailsFailed,
                                   hasPending,
                                   onRefresh,
                               }: PaymentSectionProps) {
    // Keep the M-Pesa card on screen after it reports success, even when the
    // refreshed balance drops to zero, so the customer sees the confirmation.
    const [paidNow, setPaidNow] = useState(false);

    const position = paymentPosition(booking);
    const targets = paymentTargets(booking);

    // A bank claim awaiting staff blocks a prompt, so the customer can't pay twice.
    const showMpesa = (options.mpesa && !hasPending) || paidNow;
    const showManual = options.manual && !!enquiryId && !!quoteId;
    const showHold =
        String(booking.status).toUpperCase() === "PENDING_PAYMENT" && !!booking.holdExpiresAt;

    if (!showHold && !showMpesa && !showManual) return null;

    const suggestions = [
        ...(targets.depositDue > 0 && targets.depositDue < position.balance
            ? [
                {
                    label: `Deposit ${money(targets.depositDue, booking.currency)}`,
                    amount: targets.depositDue,
                },
            ]
            : []),
        {
            label: `Full balance ${money(position.balance, booking.currency)}`,
            amount: position.balance,
        },
    ];

    const manualPanel =
        showManual && enquiryId && quoteId ? (
            <PayPanel
                key={position.balance}
                enquiryId={enquiryId}
                quoteId={quoteId}
                currency={booking.currency ?? "USD"}
                amountDue={position.balance}
                defaultAmount={targets.payNow}
                minAmount={targets.minNow}
                suggestions={suggestions}
                reference={reference}
                details={details}
                detailsFailed={detailsFailed}
                hasPending={hasPending}
                onSubmitted={onRefresh}
            />
        ) : null;

    return (
        <div id="payment" className="scroll-mt-24 space-y-5">
            {showHold && booking.holdExpiresAt && (
                <HoldBanner expiresAt={booking.holdExpiresAt} />
            )}

            {showMpesa && (
                <MpesaPromptCard
                    bookingId={booking.id}
                    currency={booking.currency ?? "KES"}
                    amountDue={position.balance}
                    defaultAmount={targets.payNow}
                    minAmount={targets.minNow}
                    suggestions={suggestions}
                    onPaid={() => {
                        setPaidNow(true);
                        onRefresh();
                    }}
                />
            )}

            {manualPanel &&
                (showMpesa ? (
                    <OtherWaysToPay defaultOpen={hasPending}>{manualPanel}</OtherWaysToPay>
                ) : (
                    manualPanel
                ))}
        </div>
    );
}