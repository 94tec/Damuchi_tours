// src/components/landing/enquiry/quick-quote.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { enquiryApi } from "@/lib/enquiry-api";
import { tourAdminApi } from "@/lib/tour-admin-api";
import type { EnquiryDetailResponse } from "@/types/enquiry-types";
import { toWhatsAppNumber } from "./whatsapp-composer";

// e.g. "M-Pesa Buy Goods, Till 000000 (Kivana Trails & Safaris)"
const PAY_TO = process.env.NEXT_PUBLIC_MPESA_INSTRUCTIONS;
const VALID_DAYS = 7;

export function QuickQuote({ enquiryId }: { enquiryId: string }) {
    const [detail, setDetail] = useState<EnquiryDetailResponse | null>(null);
    const [busy, setBusy] = useState(false);

    const refresh = useCallback(async () => {
        setDetail(await enquiryApi.adminGetDetail(enquiryId));
    }, [enquiryId]);

    useEffect(() => {
        setDetail(null);
        refresh().catch(() => toast.error("Couldn't load the enquiry."));
    }, [refresh]);

    async function run(action: () => Promise<unknown>) {
        setBusy(true);
        try {
            await action();
        } catch (error) {
            toast.error((error as { message?: string }).message ?? "Something went wrong.");
        } finally {
            setBusy(false);
        }
    }

    if (!detail) return <p className="text-sm text-muted-foreground">Loading…</p>;

    const quote = detail.quotes.find((q) => q.status === "DRAFT" || q.status === "SENT");

    async function draft() {
        const d = detail!;
        const tour = await tourAdminApi.getTour(d.tourId);
        const adults = d.groupSizeAdults ?? 1;
        const children = d.groupSizeChildren ?? 0;
        const price = Number(tour.price);
        const until = new Date(Date.now() + VALID_DAYS * 86_400_000).toISOString().slice(0, 10);

        await enquiryApi.adminCreateQuote(enquiryId, {
            pricePerAdult: price,
            pricePerChild: price, // check child rates before sending
            totalPrice: price * (adults + children),
            currency: tour.currency,
            validUntil: until,
            adultCount: adults,
            childCount: children,
        });
        await refresh();
    }

    if (!quote) {
        return <Button disabled={busy} onClick={() => run(draft)}>Generate quote</Button>;
    }

    const message = [
        `Hello ${detail.fullName},`,
        `Your quote for ${detail.tourName}: ${quote.currency} ${quote.totalPrice.toLocaleString()}, valid until ${String(quote.validUntil).slice(0, 10)}.`,
        `To accept, reply YES. Then pay to: ${PAY_TO}`,
        "Send us the M-Pesa confirmation message after paying.",
        "Kivana Trails & Safaris",
    ].join("\n\n");

    async function downloadPdf() {
        const blob = await enquiryApi.downloadQuotePdf(enquiryId, quote!.id, true);
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `quote-${quote!.id}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <div className="space-y-3 rounded-xl border border-border p-4">
            <p className="font-semibold">
                {quote.currency} {quote.totalPrice.toLocaleString()} ({quote.status})
            </p>
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" disabled={busy} onClick={() => run(downloadPdf)}>1. Download PDF</Button>
                {detail.phone && PAY_TO && (
                    <Button variant="outline" asChild>
                        <a target="_blank" rel="noopener noreferrer"
                           href={`https://wa.me/${toWhatsAppNumber(detail.phone)}?text=${encodeURIComponent(message)}`}>
                            2. Send on WhatsApp
                        </a>
                    </Button>
                )}
                {quote.status === "DRAFT" && (
                    <Button disabled={busy}
                            onClick={() => run(async () => { await enquiryApi.adminSendQuote(enquiryId, quote.id); await refresh(); })}>
                        3. Mark sent (also emails)
                    </Button>
                )}
            </div>
            {!PAY_TO && <p className="text-sm text-destructive">Set NEXT_PUBLIC_MPESA_INSTRUCTIONS to send.</p>}
        </div>
    );
}