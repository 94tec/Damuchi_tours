// src/components/landing/enquiry/whatsapp-composer.tsx
"use client";

import { useState } from "react";
import { buildMessage, TEMPLATES, type MessageContext } from "@/lib/whatsapp-messages";

type Props = MessageContext & { preferredContact?: string | null; phone?: string | null };

export function toWhatsAppNumber(phone: string) {
    const trimmed = phone.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (trimmed.startsWith("+")) return digits;
    if (digits.startsWith("00")) return digits.slice(2);
    if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`;
    return digits;
}

export function WhatsAppComposer({ preferredContact, phone, ...context }: Props) {
    const available = TEMPLATES.filter((t) => t.ready(context));
    const [picked, setPicked] = useState("");
    const [draft, setDraft] = useState<string | null>(null);

    if (preferredContact !== "WHATSAPP" || !phone?.trim() || available.length === 0) return null;

    // Default to the latest stage that has its data.
    const template = available.find((t) => t.id === picked) ?? available[available.length - 1];
    const text = draft ?? buildMessage(template, context);

    return (
        <div className="space-y-2">
            <select aria-label="Message template" value={template.id}
                    onChange={(e) => { setPicked(e.target.value); setDraft(null); }}
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm">
                {available.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>

            <textarea aria-label="Message" rows={6} value={text} onChange={(e) => setDraft(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background p-3 text-sm" />

            <a href={`https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(text)}`}
               target="_blank" rel="noopener noreferrer"
               className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted">
                Open in WhatsApp
            </a>
        </div>
    );
}