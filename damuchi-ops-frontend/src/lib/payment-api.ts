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
export interface OnlineCheckoutStart { paymentId: string; authorizationUrl: string }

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
     * Sends an M-Pesa prompt for an accepted quote (quoteId, before the booking exists)
     * or a booking balance (bookingId). `amount` is in the quote's or booking's own
     * currency; the server converts it and charges the phone in KES. It also re-checks
     * the amount, enforces the deposit minimum and refuses a second open prompt (409).
     */
    async startMpesaPrompt(
        payload: ({ bookingId: string } | { quoteId: string }) & {
            amount: number;
            phoneNumber: string; // 2547XXXXXXXX or 2541XXXXXXXX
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

    /** Shilling estimate for a foreign-currency amount, shown before the customer pays. */
    async mpesaPreview(currency: string, amount: number): Promise<{ kesAmount: number }> {
        const response = await apiClient.get<{ kesAmount: number }>(
            "/payments/mpesa/preview",
            { params: { currency, amount } },
        );
        return response.data;
    },

    /** Poll after startMpesaPrompt until the status is no longer PENDING. */
    async mpesaPromptStatus(paymentId: string): Promise<MpesaPromptStatus> {
        const response = await apiClient.get<MpesaPromptStatus>(`/payments/${paymentId}/status`);
        return response.data;
    },
    async startOnlineCheckout(
        payload: ({ bookingId: string } | { quoteId: string }) & { amount: number },
    ): Promise<OnlineCheckoutStart> {
        const response = await apiClient.post<OnlineCheckoutStart>("/payments/online/checkout", payload);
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
     * Creates the booking from a VERIFIED payment (including an M-Pesa deposit on a quote).
     * This is how every booking is made, so keep it and the backend endpoint.
     */
    async adminCreateBooking(submissionId: string, payload: CreateBookingPayload): Promise<BookingCreatedResponse> {
        const response = await apiClient.post<BookingCreatedResponse>(
            `/admin/payment-submissions/${submissionId}/create-booking`, payload,
        );
        return response.data;
    },
};