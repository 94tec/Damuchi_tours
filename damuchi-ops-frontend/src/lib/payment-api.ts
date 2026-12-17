// lib/payment-api.ts (full replacement)
import { apiClient } from "@/lib/api-client";
import type { PagedResponse } from "@/types/enquiry-types";
import type {
    BookingCreatedResponse,
    CreateBookingPayload,
    PaymentChannel,
    PaymentSubmissionResponse,
} from "@/types/payment-types";

export type PaymentQueueView = "pending" | "awaiting-booking";

/** Matches payment.models.PaymentStatus on the server. */
export type MpesaPromptState =
    | "PENDING"
    | "SUCCESS"
    | "FAILED"
    | "CANCELLED"
    | "EXPIRED"
    | "REQUIRES_REVIEW"
    | "REFUNDED";

export interface MpesaPromptStart {
    paymentId: string;
    checkoutRequestId?: string;
    message?: string;
}

export interface MpesaPromptStatus {
    paymentId?: string;
    status: MpesaPromptState;
    statusDescription?: string;
    message?: string;
    mpesaReceiptNumber?: string | null;
}

export const paymentApi = {
    // ── Customer: manual payment claims ──
    async submitPayment(
        enquiryId: string,
        quoteId: string,
        payload: { channel: PaymentChannel; referenceCode: string; amountPaid: number; payerName?: string },
    ): Promise<PaymentSubmissionResponse> {
        const response = await apiClient.post<PaymentSubmissionResponse>(
            `/me/enquiries/${enquiryId}/quotes/${quoteId}/payment-submissions`, payload,
        );
        return response.data;
    },

    async listMine(enquiryId: string): Promise<PaymentSubmissionResponse[]> {
        const response = await apiClient.get<PaymentSubmissionResponse[]>(
            `/me/enquiries/${enquiryId}/payment-submissions`,
        );
        return response.data;
    },

    // ── Customer: M-Pesa prompt (needs payments.mpesa.enabled=true on the server) ──

    /**
     * Sends an M-Pesa prompt to the customer's phone for one of their bookings.
     * The server re-checks the amount against the booking balance (whole KES only,
     * KES bookings only) and returns 409 if a prompt is already waiting.
     */
    async startMpesaPrompt(payload: {
        bookingId: string;
        amount: number;
        phoneNumber: string; // 2547XXXXXXXX or 2541XXXXXXXX
    }): Promise<MpesaPromptStart> {
        const response = await apiClient.post<MpesaPromptStart>("/payments/mpesa/stk-push", {
            ...payload,
            description: "Safari",
        });
        return response.data;
    },

    /** Poll after startMpesaPrompt until the status is no longer PENDING. */
    async mpesaPromptStatus(paymentId: string): Promise<MpesaPromptStatus> {
        const response = await apiClient.get<MpesaPromptStatus>(`/payments/${paymentId}/status`);
        return response.data;
    },

    // ── Admin ──
    async adminList(view: PaymentQueueView, page = 0, size = 50): Promise<PagedResponse<PaymentSubmissionResponse>> {
        const response = await apiClient.get<PagedResponse<PaymentSubmissionResponse>>(
            "/admin/payment-submissions", { params: { view, page, size } },
        );
        return response.data;
    },

    /**
     * The server needs the amount staff actually saw on the statement. Calling this
     * without a body is rejected (400), so the staff verify screen must collect it.
     */
    async adminVerify(
        id: string,
        body?: { receivedAmount: number; note?: string },
    ): Promise<PaymentSubmissionResponse> {
        const response = await apiClient.post<PaymentSubmissionResponse>(
            `/admin/payment-submissions/${id}/verify`, body,
        );
        return response.data;
    },

    async adminReject(id: string, reason: string): Promise<PaymentSubmissionResponse> {
        const response = await apiClient.post<PaymentSubmissionResponse>(
            `/admin/payment-submissions/${id}/reject`, { reason },
        );
        return response.data;
    },

    async adminCreateBooking(submissionId: string, payload: CreateBookingPayload): Promise<BookingCreatedResponse> {
        const response = await apiClient.post<BookingCreatedResponse>(
            `/admin/payment-submissions/${submissionId}/create-booking`, payload,
        );
        return response.data;
    },
};