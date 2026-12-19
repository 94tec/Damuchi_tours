// lib/contact.ts
// One place for customer-facing contact details. SupportCard (both pages) reads from here.

export const CONTACT = {
    email: "support@kivanasafaris.com",
    /** Digits only: country code + number, no "+" and no spaces. wa.me rejects a "+". */
    whatsapp: "254185528874", // ⚠️ confirm this number; 01xx mobile ranges are 010x / 011x
} as const;

export const mailtoUrl = () => `mailto:${CONTACT.email}`;
export const whatsappUrl = () => `https://wa.me/${CONTACT.whatsapp}`;