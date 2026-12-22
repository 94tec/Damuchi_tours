import { isInactive, paymentPosition } from "@/components/trip/trip-ui";

import type { TripBooking, TripEnquiryLink } from "@/types/trip-types";

/** Switched on per environment; the provider (Daraja or KCB Buni) is a backend choice. */
const STK_ENABLED = process.env.NEXT_PUBLIC_MPESA_STK_ENABLED === "true";

export interface PaymentOptions {
    /** Money is still owed on a booking that can take payments. */
    due: boolean;
    /** M-Pesa prompt: KES bookings only, confirmed automatically. */
    mpesa: boolean;
    /** Bank transfer or paybill with a transaction code, filed against the accepted quote. */
    manual: boolean;
    canPay: boolean;
}

export function paymentOptions(
    booking: TripBooking,
    enquiry: TripEnquiryLink | null,
): PaymentOptions {
    const { balance } = paymentPosition(booking);
    const due = !isInactive(booking.status) && balance > 0;

    const mpesa = due && STK_ENABLED && String(booking.currency).toUpperCase() === "KES";
    const manual = due && !!enquiry?.quotes?.some((q) => q.status === "ACCEPTED");

    return { due, mpesa, manual, canPay: mpesa || manual };
}