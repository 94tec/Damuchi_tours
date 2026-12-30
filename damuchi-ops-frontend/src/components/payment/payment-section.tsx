"use client";

import { useState } from "react";

import { HoldBanner } from "@/components/payment/hold-banner";
import { PayChoice } from "@/components/payment/pay-choice";
import { PayOnlineCard } from "@/components/payment/pay-online-card";
import type { PaymentOptions } from "@/components/payment/payment-options";
import { MpesaPromptCard } from "@/components/trip/mpesa-prompt-card";
import { PayPanel } from "@/components/trip/pay-panel";
import {
    money,
    paymentPosition,
    paymentTargets,
} from "@/components/trip/trip-ui";

import type { PaymentDetails, TripBooking } from "@/types/trip-types";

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
 * Everything a customer needs to pay one booking: the hold countdown, the online methods
 * (M-Pesa prompt, hosted checkout) and the manual paybill / bank route, which is always
 * reachable and leads when online payment is off or down.
 * The id="payment" anchor lives in PayChoice so "Pay now" lands on the choices.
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
    // Keep the M-Pesa card on screen after success, even when the refreshed balance is zero.
    const [paidNow, setPaidNow] = useState(false);
    // An online provider couldn't be reached: lead with manual payment until the customer retries.
    const [onlineDown, setOnlineDown] = useState(false);

    const position = paymentPosition(booking);
    const targets = paymentTargets(booking);
    const currency = booking.currency ?? "KES";

    const manualAllowed = options.manual && !!enquiryId && !!quoteId;
    // A claim awaiting staff blocks a second payment, so the customer can't pay twice.
    const onlineAllowed = !hasPending && !onlineDown;
    const showPrompt = (options.mpesa && onlineAllowed) || paidNow;
    const showOnline = options.online && onlineAllowed;
    const showHold =
        String(booking.status).toUpperCase() === "PENDING_PAYMENT" && !!booking.holdExpiresAt;

    if (!showHold && !showPrompt && !showOnline && !manualAllowed) return null;

    const suggestions = [
        ...(targets.depositDue > 0 && targets.depositDue < position.balance
            ? [{ label: `Deposit ${money(targets.depositDue, currency)}`, amount: targets.depositDue }]
            : []),
        { label: `Full balance ${money(position.balance, currency)}`, amount: position.balance },
    ];

    const renderManual = (channel: "MPESA" | "BANK_TRANSFER") =>
        manualAllowed && enquiryId && quoteId ? (
            <PayPanel
                key={`${channel}-${position.balance}`}
                initialChannel={channel}
                enquiryId={enquiryId}
                quoteId={quoteId}
                currency={currency}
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
        ) : (
            <p className="rounded-2xl border border-border/70 bg-muted/20 p-4 text-sm leading-6 text-muted-foreground">
                Manual payment can&apos;t be recorded for this booking online. Please contact us and
                we&apos;ll help you complete it.
            </p>
        );

    const prompt = showPrompt ? (
        <MpesaPromptCard
            bookingId={booking.id}
            currency={currency}
            amountDue={position.balance}
            defaultAmount={targets.payNow}
            minAmount={targets.minNow}
            suggestions={suggestions}
            onUnavailable={() => setOnlineDown(true)}
            onPaid={() => {
                setPaidNow(true);
                onRefresh();
            }}
        />
    ) : null;

    const online = showOnline ? (
        <PayOnlineCard
            target={{ bookingId: booking.id }}
            currency={currency}
            amountDue={position.balance}
            defaultAmount={targets.payNow}
            minAmount={targets.minNow}
            suggestions={suggestions}
            onUnavailable={() => setOnlineDown(true)}
        />
    ) : null;

    return (
        <div className="space-y-5">
            {showHold && booking.holdExpiresAt && <HoldBanner expiresAt={booking.holdExpiresAt} />}

            {/* A claim being checked: show it, don't offer a second payment. */}
            {hasPending ? (
                renderManual("BANK_TRANSFER")
            ) : (
                <PayChoice
                    mpesaPrompt={prompt}
                    onlineCheckout={online}
                    onlineUnavailable={onlineDown}
                    onRetryOnline={() => setOnlineDown(false)}
                    hasPaybill={!!(details?.mpesaPaybill || details?.mpesaAccount)}
                    details={details}
                    reference={reference ?? `BK-${booking.id.slice(0, 8).toUpperCase()}`}
                    renderManual={renderManual}
                />
            )}
        </div>
    );
}