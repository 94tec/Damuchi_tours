// lib/cash-summary-api.ts
import { apiClient } from "@/lib/api-client";

export interface CurrencyAmount {
    currency: string;
    amount: number;
    count: number;
}

export interface CashPeriod {
    collected: CurrencyAmount[];
}

/** Matches CashSummaryResponse: money actually received, one entry per currency. */
export interface CashSummaryResponse {
    today: CashPeriod;
    thisWeek: CashPeriod;
    thisMonth: CashPeriod;
    lastMonth: CashPeriod;
    awaitingVerification: number;
    awaitingPaymentEnquiries: number;
    outstandingBalances: CurrencyAmount[];
}

export const cashSummaryApi = {
    async get(): Promise<CashSummaryResponse> {
        const response = await apiClient.get<CashSummaryResponse>("/admin/dashboard/cash");
        return response.data;
    },
};