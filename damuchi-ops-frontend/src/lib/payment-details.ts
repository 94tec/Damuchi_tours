// lib/payment-details.ts
// ⚠️ These values also live in QuotePdfService (backend). Keep both in sync,
// or serve them from one endpoint. The pay screen no longer reads this file for
// bank/paybill details: tripApi.paymentDetails() uses GET /me/payment-details only.
// Once nothing else imports PAYMENT_DETAILS.mpesa / .bank, delete them.
export const PAYMENT_DETAILS = {
    mpesa: { paybill: "522522", account: "2037863" },
    bank: {
        name: "KCB Bank Kenya",
        accountName: "Kivana Trails & Safaris",
        accountNumber: "1091234323",
        branch: "Mtwapa",
        swift: "KCBLKENX",
    },
    depositPercent: 30,
} as const;

/** How long dates stay held after a quote is accepted. Must match the backend hold. */
export const HOLD_HOURS = 72;

// Same wording as the terms printed on the quote PDF.
export const PAYMENT_TERMS = [
    `A ${PAYMENT_DETAILS.depositPercent}% deposit is due within ${HOLD_HOURS} hours of accepting the quote. We hold your dates for that time.`,
    "If the deposit isn't received in time, the hold is released and the dates may be offered to other travellers.",
    "The remaining balance is due no later than 14 days before your travel start date.",
    "Bookings made within 14 days of travel require full payment upfront.",
    "Your booking is confirmed once your payment is confirmed: straight away for an M-Pesa prompt, or after our team checks a bank or paybill payment against our statement. Submitting a reference is not confirmation.",
    "Quoted prices are valid until the date shown on the quote.",
];