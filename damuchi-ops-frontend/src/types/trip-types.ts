import type { Booking } from "@/types/index-types";

export type PaymentChannel = "MPESA" | "BANK_TRANSFER";

export type PaymentSubmissionStatus =
    | "PENDING_VERIFICATION"
    | "VERIFIED"
    | "REJECTED";

/** Customer-safe view of a payment claim (no staff identifiers). */
export interface PaymentSubmissionView {
    id: string;
    channel: PaymentChannel;
    referenceCode: string;
    amountPaid: number;
    /** What staff actually confirmed on the statement. */
    verifiedAmount?: number | null;
    currency?: string;
    status: PaymentSubmissionStatus;
    verifiedAt?: string | null;
    /** Written by staff for the customer to read. */
    rejectionReason?: string | null;
    createdDate: string;
    bookingReference?: string | null;
}

export interface SubmitPaymentPayload {
    channel: PaymentChannel;
    referenceCode: string;
    amountPaid: number;
    /** ISO-8601 instant, e.g. 2026-12-09T10:30:00.000Z */
    paymentDateTime: string;
    payerName?: string;
}

/** Served by the backend so bank / paybill details live in one place only. */
export interface PaymentDetails {
    mpesaPaybill?: string | null;
    mpesaAccount?: string | null;
    bankName?: string | null;
    bankAccountName?: string | null;
    bankAccountNumber?: string | null;
    bankBranch?: string | null;
    bankSwift?: string | null;
}

export interface TripTraveler {
    id: string;
    fullName: string;
    nationality?: string | null;
    dietaryNotes?: string | null;
    leadTraveler: boolean;
}

/** Optional: rendered only when the backend provides it. */
export interface PickupInfo {
    status?: string;
    flightNumber?: string | null;
    arrivalTime?: string | null;
    terminal?: string | null;
    pickupPoint?: string | null;
    driverName?: string | null;
    driverPhone?: string | null;
    vehiclePlate?: string | null;
}

/**
 * The booking as the trip page needs it. Every field beyond the basics is
 * optional so the page degrades gracefully until the DTO carries them.
 */
export type TripBooking = Omit<Booking, "travelers" | "pickup" | "enquiryId"> & {
    bookingReference?: string | null;
    depositAmount?: number | null;
    amountPaid?: number | null;
    balanceAmount?: number | null;
    paymentStatus?: string | null;
    specialRequests?: string | null;
    cancelledAt?: string | null;
    cancellationReason?: string | null;
    refundedAt?: string | null;
    travelers?: TripTraveler[];
    enquiryId?: string | null;
    pickup?: PickupInfo | null;
    holdExpiresAt?: string | null;
};

/** The few enquiry fields the trip pages read, so they don't depend on the full enquiry type. */
export interface TripEnquiryLink {
    id: string;
    status?: string;
    bookingReference?: string | null;
    quotes?: Array<{ id: string; status: string }>;
}