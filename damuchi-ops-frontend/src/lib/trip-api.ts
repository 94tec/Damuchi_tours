/**
 * Trip data layer. Every call the booking pages make goes through this file.
 *
 * It talks to the backend through apiClient (same client enquiry-api.ts uses, so
 * paths are relative to /api). Endpoints used:
 *
 *   GET  /bookings/me                      existing, via bookingApi.myBookings()
 *   GET  /bookings/me/{id}                 customer's own booking
 *   GET  /me/enquiries/{id}/payments       customer-safe payment claims
 *   POST /me/enquiries/{id}/payments       submit proof of payment
 *   GET  /me/payment-details               bank / paybill details from server config
 *
 * myEnquiries, myEnquiryDetail and downloadQuotePdf already exist in enquiry-api.ts.
 */
import { apiClient } from "@/lib/api-client";
import { bookingApi } from "@/lib/booking-api";
import { enquiryApi } from "@/lib/enquiry-api";

import type {
    PaymentDetails,
    PaymentSubmissionView,
    SubmitPaymentPayload,
    TripBooking,
    TripEnquiryLink,
} from "@/types/trip-types";

const CLOSED_ENQUIRY_STATUSES = new Set(["CONVERTED", "COMPLETED"]);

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
     * Fast path: the booking carries enquiryId (add it to BookingDTO when you can).
     * Fallback: match bookingReference against the customer's own enquiries,
     * which the backend already scopes to the signed-in user.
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
            .filter((e) => CLOSED_ENQUIRY_STATUSES.has(e.status))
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
        const response = await apiClient.get<PaymentSubmissionView[]>(
            `/me/enquiries/${enquiryId}/payments`,
        );
        return response.data;
    },

    async submitPayment(enquiryId: string, payload: SubmitPaymentPayload): Promise<void> {
        await apiClient.post(`/me/enquiries/${enquiryId}/payments`, payload);
    },

    async paymentDetails(): Promise<PaymentDetails> {
        const response = await apiClient.get<PaymentDetails>("/me/payment-details");
        return response.data;
    },

    downloadQuotePdf(enquiryId: string, quoteId: string): Promise<Blob> {
        return enquiryApi.downloadQuotePdf(enquiryId, quoteId, false);
    },
};