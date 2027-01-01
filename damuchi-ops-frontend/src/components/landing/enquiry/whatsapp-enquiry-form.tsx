// src/components/landing/enquiry/whatsapp-enquiry-form.tsx
"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export type WhatsAppEnquiry = {
    tourId: string; fullName: string; email: string; phone: string; preferredDate?: string;
    adults: number; children: number; requirements?: string; consent: boolean;
};

type Props = {
    tours: { id: string; name: string }[];
    onSave: (data: WhatsAppEnquiry) => Promise<unknown>;
};

const FIELD = "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm";

export function WhatsAppEnquiryForm({ tours, onSave }: Props) {
    const [saving, setSaving] = useState(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const text = (key: string) => String(data.get(key) ?? "").trim();

        setSaving(true);
        try {
            await onSave({
                tourId: text("tourId"), fullName: text("fullName"), email: text("email"), phone: text("phone"),
                preferredDate: text("preferredDate") || undefined,
                adults: Number(text("adults")), children: Number(text("children")),
                requirements: text("requirements") || undefined,
                consent: data.get("consent") === "on",
            });
            toast.success("Enquiry saved");
            form.reset();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Couldn't save the enquiry.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <form onSubmit={submit} className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
            <select name="tourId" aria-label="Tour" required defaultValue="" className={FIELD}>
                <option value="" disabled>Select tour</option>
                {tours.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <input name="fullName" aria-label="Full name" placeholder="Full name" required className={FIELD} />
            <input name="phone" aria-label="WhatsApp number" placeholder="WhatsApp number" required className={FIELD} />
            <input name="email" type="email" aria-label="Email" placeholder="Email" required className={FIELD} />
            <input name="preferredDate" type="date" aria-label="Preferred date" className={FIELD} />
            <div className="grid grid-cols-2 gap-3">
                <input name="adults" type="number" min={1} defaultValue={2} aria-label="Adults" className={FIELD} />
                <input name="children" type="number" min={0} defaultValue={0} aria-label="Children" className={FIELD} />
            </div>
            <textarea name="requirements" aria-label="Notes" placeholder="Notes from the chat" rows={3}
                      className="rounded-lg border border-border bg-background p-3 text-sm sm:col-span-2" />
            <label className="flex gap-2 text-sm sm:col-span-2">
                <input name="consent" type="checkbox" required />
                Customer agreed to us storing these details and contacting them.
            </label>
            <button disabled={saving} className="h-10 rounded-lg bg-primary text-sm font-semibold text-primary-foreground sm:col-span-2">
                {saving ? "Saving…" : "Save WhatsApp enquiry"}
            </button>
        </form>
    );
}