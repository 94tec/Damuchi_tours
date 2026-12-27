// lib/contact.ts
// One place for customer-facing contact details. SupportCard and the contact page read from here.

export const CONTACT = {
    email: "support@kivanasafaris.com",
    /** General enquiries, shown on the contact page. */
    infoEmail: "info@kivanasafaris.com",
    /** E.164, used for tel: links. ⚠️ confirm this number; 01xx mobile ranges are 010x / 011x */
    phone: "+254185528874",
    phoneDisplay: "+254 185 528 874",
    /** Digits only: country code + number, no "+" and no spaces. wa.me rejects a "+". */
    whatsapp: "254185528874",
    location: "Mombasa, Kenya",
} as const;

export const mailtoUrl = () => `mailto:${CONTACT.email}`;
export const whatsappUrl = (message?: string) =>
    `https://wa.me/${CONTACT.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
