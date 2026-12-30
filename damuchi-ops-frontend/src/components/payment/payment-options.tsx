import { isInactive, paymentPosition } from "@/components/trip/trip-ui";

import type { TripBooking, TripEnquiryLink } from "@/types/trip-types";

/**
 * Switched on per environment. Which provider sits behind each switch (Daraja or KCB Buni
 * for the prompt, Paystack for hosted checkout) is a backend choice.
 */
const STK_ENABLED = process.env.NEXT_PUBLIC_MPESA_STK_ENABLED === "true";
const ONLINE_ENABLED = process.env.NEXT_PUBLIC_ONLINE_CHECKOUT_ENABLED === "true";

export interface PaymentOptions {
    /** Money is still owed on a booking that can take payments. */
    due: boolean;
    /** M-Pesa prompt: any currency (the server converts to KES), confirmed automatically. */
    mpesa: boolean;
    /** Hosted online checkout: card, bank transfer, M-Pesa. Confirmed automatically. */
    online: boolean;
    /** Paybill or bank transfer with a transaction code. A person verifies it. Always the fallback. */
    manual: boolean;
    canPay: boolean;
    /** No online method is switched on, so the manual details should lead. */
    manualOnly: boolean;
}

export function paymentOptions(
    booking: TripBooking,
    enquiry: TripEnquiryLink | null,
): PaymentOptions {
    const { balance } = paymentPosition(booking);
    const due = !isInactive(booking.status) && balance > 0;

    const mpesa = due && STK_ENABLED;
    const online = due && ONLINE_ENABLED;
    const manual = due && !!enquiry?.quotes?.some((q) => q.status === "ACCEPTED");

    return {
        due,
        mpesa,
        online,
        manual,
        canPay: mpesa || online || manual,
        manualOnly: manual && !mpesa && !online,
    };
}

/** Same switches for the enquiry page, where the target is a quote and there is no booking yet. */
export function onlineSwitches() {
    return { mpesa: STK_ENABLED, online: ONLINE_ENABLED };
}