/**
 * Trip data layer.
 *
 * Every call the booking pages make goes through this file, so if a method on
 * bookingApi / enquiryApi is named differently in your project, this is the
 * only place to change. Methods this file expects:
 *
 *   bookingApi.myBookingById(id)                 GET  /api/bookings/me/{id}
 *   enquiryApi.myPayments(enquiryId)             GET  customer's payment claims for an enquiry
 *   enquiryApi.submitPayment(enquiryId, payload) POST a payment claim (proof, not payment)
 *   enquiryApi.paymentDetails()                  GET  /api/me/payment-details
 *
 * The other calls (myBookings, myEnquiries, myEnquiryDetail, downloadQuotePdf)
 * already exist; the enquiries pages use them.
 */
import { bookingApi } from "@/lib/booking-api";
import { enquiryApi } from "@/lib/enquiry-api";

import type { EnquiryDetailResponse } from "@/types/enquiry-types";
import type {
    PaymentDetails,
    PaymentSubmissionView,
    SubmitPaymentPayload,
    TripBooking,
} from "@/types/trip-types";

const CLOSED_ENQUIRY_STATUSES = new Set(["CONVERTED", "COMPLETED"]);

export const tripApi = {
    myBookings(): Promise<TripBooking[]> {
        return bookingApi.myBookings() as Promise<TripBooking[]>;
    },

    booking(id: string): Promise<TripBooking> {
        return bookingApi.myBookingById(id) as Promise<TripBooking>;
    },

    /**
     * Finds the enquiry a booking came from; payments and the accepted quote
     * hang off the enquiry.
     *
     * Fast path: the booking carries enquiryId (add it to BookingDTO when you
     * can). Fallback: match bookingReference against the customer's own
     * enquiries, which are already scoped to them server-side.
     */
    async enquiryForBooking(
        booking: TripBooking,
    ): Promise<EnquiryDetailResponse | null> {
        if (booking.enquiryId) {
            return enquiryApi.myEnquiryDetail(booking.enquiryId);
        }
        if (!booking.bookingReference) return null;

        const page = await enquiryApi.myEnquiries(undefined, 0, 50);
        const candidates = (page.content ?? [])
            .filter((e) => CLOSED_ENQUIRY_STATUSES.has(e.status))
            .slice(0, 20);

        const details = await Promise.all(
            candidates.map((e) =>
                enquiryApi.myEnquiryDetail(e.id).catch(() => null),
            ),
        );

        return (
            details.find(
                (d) => d?.bookingReference === booking.bookingReference,
            ) ?? null
        );
    },

    payments(enquiryId: string): Promise<PaymentSubmissionView[]> {
        return enquiryApi.myPayments(enquiryId) as Promise<
            PaymentSubmissionView[]
        >;
    },

    submitPayment(
        enquiryId: string,
        payload: SubmitPaymentPayload,
    ): Promise<unknown> {
        return enquiryApi.submitPayment(enquiryId, payload);
    },

    paymentDetails(): Promise<PaymentDetails> {
        return enquiryApi.paymentDetails() as Promise<PaymentDetails>;
    },

    downloadQuotePdf(
        enquiryId: string,
        quoteId: string,
    ): Promise<Blob> {
        return enquiryApi.downloadQuotePdf(enquiryId, quoteId, false);
    },
};