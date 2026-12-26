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

/** What the customer submits for a bank / paybill payment. */
export interface PaymentClaimPayload {
    channel: PaymentChannel;
    referenceCode: string;
    amountPaid: number;
    /** ISO-8601 instant. Was missing from this type although PayPanel sends it. */
    paymentDateTime: string;
    payerName?: string;
}

export const paymentApi = {
    // ── Customer: manual payment claims (bank transfer / paybill) ──
    async submitPayment(
        enquiryId: string,
        quoteId: string,
        payload: PaymentClaimPayload,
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
     *
     * Server rules this relies on: the amount is re-checked against the booking
     * balance (whole KES, KES bookings only), a deposit-sized minimum applies while
     * the booking is PENDING_PAYMENT, 409 means a prompt is already waiting, and the
     * Idempotency-Key header makes a repeated request return the first result instead
     * of sending a second prompt.
     */
    async startMpesaPrompt(
        payload: ({ bookingId: string } | { quoteId: string }) & {
            amount: number;
            phoneNumber: string;
        },
        idempotencyKey: string = crypto.randomUUID(),
    ): Promise<MpesaPromptStart> {
        const response = await apiClient.post<MpesaPromptStart>(
            "/payments/mpesa/stk-push",
            { ...payload, description: "Safari" },
            { headers: { "Idempotency-Key": idempotencyKey } },
        );
        return response.data;
    },

    /** Poll after startMpesaPrompt until the status is no longer PENDING. */
    async mpesaPromptStatus(paymentId: string): Promise<MpesaPromptStatus> {
        const response = await apiClient.get<MpesaPromptStatus>(`/payments/${paymentId}/status`);
        return response.data;
    },

    async mpesaPreview(currency: string, amount: number): Promise<{ kesAmount: number }> {
        const response = await apiClient.get<{ kesAmount: number }>(
            "/payments/mpesa/preview", {params: { currency, amount },
        });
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

    /**
     * Legacy: bookings used to be created here, after verification. Under the new flow
     * the booking exists from quote acceptance, so verifying a claim credits it directly.
     * Keep this only until the backend drops the endpoint.
     */
    async adminCreateBooking(submissionId: string, payload: CreateBookingPayload): Promise<BookingCreatedResponse> {
        const response = await apiClient.post<BookingCreatedResponse>(
            `/admin/payment-submissions/${submissionId}/create-booking`, payload,
        );
        return response.data;
    },
};