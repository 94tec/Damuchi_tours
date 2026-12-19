/**
 * Trip data layer. Every call the booking pages make goes through this file.
 *
 * It talks to the backend through apiClient (same client enquiry-api.ts uses, so
 * paths are relative to /api). Endpoints used:
 *
 *   GET  /bookings/me                      existing, via bookingApi.myBookings()
 *   GET  /bookings/me/{id}                 customer's own booking
 *   paymentApi.listMine / submitPayment    payment claims per enquiry / quote
 *   GET  /me/payment-details               bank / paybill details from server config
 *
 * myEnquiries, myEnquiryDetail and downloadQuotePdf already exist in enquiry-api.ts.
 */
import { apiClient } from "@/lib/api-client";
import { bookingApi } from "@/lib/booking-api";
import { enquiryApi } from "@/lib/enquiry-api";
import { paymentApi } from "@/lib/payment-api";

import type {
    PaymentDetails,
    PaymentSubmissionView,
    SubmitPaymentPayload,
    TripBooking,
    TripEnquiryLink,
} from "@/types/trip-types";

/**
 * A booking now exists from the moment a quote is accepted, so its enquiry is
 * ACCEPTED while the deposit is unpaid. ACCEPTED must be searchable here.
 */
const LINKED_ENQUIRY_STATUSES = new Set(["ACCEPTED", "CONVERTED", "COMPLETED"]);

export const tripApi = {
    async myBookings(): Promise<TripBooking[]> {
        return (await bookingApi.myBookings()) as unknown as TripBooking[];
    },

    async booking(id: string): Promise<TripBooking> {
        const response = await apiClient.get<TripBooking>(`/bookings/me/${id}`);
        return response.data;
    },

    /**
     * Finds the enquiry a booking came from; payments and the accepted quote
     * hang off the enquiry.
     *
     * Fast path: the booking carries enquiryId. Make BookingDTO always return it,
     * then delete the fallback below (it costs up to 21 requests).
     * Fallback: match bookingReference against the customer's own enquiries.
     */
    async enquiryForBooking(booking: TripBooking): Promise<TripEnquiryLink | null> {
        if (booking.enquiryId) {
            return (await enquiryApi.myEnquiryDetail(
                booking.enquiryId,
            )) as unknown as TripEnquiryLink;
        }
        if (!booking.bookingReference) return null;

        const page = (await enquiryApi.myEnquiries(undefined, 0, 50)) as unknown as {
            content?: Array<{ id: string; status: string }>;
        };

        const candidates = (page.content ?? [])
            .filter((e) => LINKED_ENQUIRY_STATUSES.has(e.status))
            .slice(0, 20);

        const details = await Promise.all(
            candidates.map((e) =>
                enquiryApi
                    .myEnquiryDetail(e.id)
                    .then((d) => d as unknown as TripEnquiryLink)
                    .catch(() => null),
            ),
        );

        return (
            details.find((d) => d?.bookingReference === booking.bookingReference) ?? null
        );
    },

    async payments(enquiryId: string): Promise<PaymentSubmissionView[]> {
        return (await paymentApi.listMine(enquiryId)) as unknown as PaymentSubmissionView[];
    },

    async submitPayment(
        enquiryId: string,
        quoteId: string,
        payload: SubmitPaymentPayload,
    ): Promise<void> {
        // Claims are filed against the accepted quote. If tsc objects here, the
        // PaymentChannel in types/payment-types differs from the one in trip-types.
        await paymentApi.submitPayment(enquiryId, quoteId, payload);
    },

    /**
     * Bank / paybill details. The server is the only source of truth for where
     * money is sent, so there is no client-side fallback: a stale copy could send a
     * customer's money to an old account. The pay screen already shows
     * "contact us before paying" when this call fails.
     */
    async paymentDetails(): Promise<PaymentDetails> {
        const response = await apiClient.get<PaymentDetails>("/me/payment-details");
        return response.data;
    },

    downloadQuotePdf(enquiryId: string, quoteId: string): Promise<Blob> {
        return enquiryApi.downloadQuotePdf(enquiryId, quoteId, false);
    },
};