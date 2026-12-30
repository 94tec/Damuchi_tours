// lib/whatsapp-messages.ts
export type MessageContext = {
    enquiryId: string;
    status: string;
    fullName: string;
    tourName: string;
    currency?: string;
    totalPrice?: number;
    validUntil?: string;
    amountPaid?: number;        // pass only for a VERIFIED payment
    remainingBalance?: number;
    bookingReference?: string;
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kivanasafaris.com";
const portal = (c: MessageContext) => `${SITE}/me/enquiries/${c.enquiryId}`;
const money = (amount: number | undefined, c: MessageContext) => `${c.currency} ${amount?.toLocaleString("en-KE")}`;
const has = (...values: unknown[]) => values.every((v) => v !== undefined && v !== null && v !== "");

type Template = {
    id: string;
    label: string;
    ready: (c: MessageContext) => boolean;
    body: (c: MessageContext) => string;
};

export const TEMPLATES: Template[] = [
    {
        id: "received", label: "Request received",
        ready: (c) => ["NEW", "CONTACTED"].includes(c.status),
        body: (c) => `We've received your request about ${c.tourName}. Our team will be in touch with the next steps.`,
    },
    {
        id: "quote", label: "Quote ready",
        ready: (c) => c.status === "QUOTED" && has(c.totalPrice, c.currency, c.validUntil),
        body: (c) => `Your quote for ${c.tourName} is ready: ${money(c.totalPrice, c)}, valid until ${c.validUntil}.\nView and accept it here: ${portal(c)}`,
    },
    {
        id: "pay", label: "Payment instructions",
        ready: (c) => c.status === "ACCEPTED" && has(c.totalPrice, c.currency),
        body: (c) => `Thank you for accepting your quote for ${c.tourName} (${money(c.totalPrice, c)}).\nPlease complete your payment here: ${portal(c)}`,
    },
    {
        id: "verified", label: "Payment verified",
        ready: (c) => ["ACCEPTED", "CONVERTED"].includes(c.status) && has(c.amountPaid, c.currency),
        body: (c) => `We've verified your payment of ${money(c.amountPaid, c)} for ${c.tourName}. Thank you.`,
    },
    {
        id: "balance", label: "Balance update",
        ready: (c) => c.status === "CONVERTED" && has(c.amountPaid, c.remainingBalance, c.currency, c.bookingReference),
        body: (c) => `We've received ${money(c.amountPaid, c)} for booking ${c.bookingReference}. ` +
            (c.remainingBalance! <= 0 ? "Your trip is now fully paid." : `Remaining balance: ${money(c.remainingBalance, c)}.`),
    },
    {
        id: "booked", label: "Booking confirmed",
        ready: (c) => c.status === "CONVERTED" && has(c.bookingReference),
        body: (c) => `Your booking for ${c.tourName} is confirmed. Reference: ${c.bookingReference}.\nDetails: ${portal(c)}`,
    },
    {
        id: "closed", label: "Follow-up closed",
        ready: (c) => c.status === "LOST",
        body: (c) => `We're closing your enquiry about ${c.tourName} for now. If your plans change, just reply here.`,
    },
    {
        id: "thanks", label: "Thank you",
        ready: (c) => c.status === "COMPLETED",
        body: (c) => `Thank you for travelling with us on ${c.tourName}. We'd love to hear how it went.`,
    },
];

export const buildMessage = (t: Template, c: MessageContext) =>
    `Hello ${c.fullName},\n\n${t.body(c)}\n\nKivana Trails & Safaris`;