// components/enquiry/whatsapp-reply-button.tsx
"use client";

type Props = {
    preferredContact?: string | null;
    phone?: string | null;
    fullName: string;
    tourName: string;
};

/** Turns 07xx / 01xx / +254... into the digits-only form wa.me needs. */
function toWhatsAppNumber(phone: string) {
    const trimmed = phone.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (trimmed.startsWith("+")) return digits;
    if (digits.startsWith("00")) return digits.slice(2);
    if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`;
    return digits;
}

// Keep this wording the same as the enquiry auto-reply email.
function buildMessage(fullName: string, tourName: string) {
    return [
        `Hello ${fullName},`,
        `Thank you for your enquiry about ${tourName}. We have received it and will be in touch shortly with the next steps.`,
        "Reply here if you have any questions.",
        "Kivana Trails & Safaris",
    ].join("\n\n");
}

export function WhatsAppReplyButton({ preferredContact, phone, fullName, tourName }: Props) {
    if (preferredContact !== "WHATSAPP" || !phone?.trim()) return null;

    const href = `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(buildMessage(fullName, tourName))}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted"
        >
            Send on WhatsApp
        </a>
    );
}