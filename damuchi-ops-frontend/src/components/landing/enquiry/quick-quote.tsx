"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
    FileDown,
    FileText,
    Mail,
    MessageCircle,
    RefreshCw,
    UserRound,
    CalendarDays,
    Users,
    MapPin,
    Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { enquiryApi } from "@/lib/enquiry-api";
import { tourAdminApi } from "@/lib/tour-admin-api";
import type { EnquiryDetailResponse } from "@/types/enquiry-types";
import { toWhatsAppNumber } from "./whatsapp-composer";

const PAY_TO = process.env.NEXT_PUBLIC_MPESA_INSTRUCTIONS;
const VALID_DAYS = 7;

type Props = {
    enquiryId: string;
    onUpdated?: () => void;
};

function formatDate(value?: string | null) {
    if (!value) return "Not specified";

    return new Intl.DateTimeFormat("en-KE", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(value));
}

function formatMoney(currency: string, amount: number) {
    return `${currency} ${amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export function QuickQuote({ enquiryId, onUpdated }: Props) {
    const [detail, setDetail] = useState<EnquiryDetailResponse | null>(null);
    const [busy, setBusy] = useState(false);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(async () => {
        setLoading(true);

        try {
            const result = await enquiryApi.adminGetDetail(enquiryId);
            setDetail(result);
        } finally {
            setLoading(false);
        }
    }, [enquiryId]);

    useEffect(() => {
        void refresh().catch(() => toast.error("Couldn't load the enquiry."));
    }, [refresh]);

    async function run(action: () => Promise<unknown>, successMessage?: string) {
        setBusy(true);

        try {
            await action();

            if (successMessage) toast.success(successMessage);

            onUpdated?.();
        } catch (error) {
            console.error("WhatsApp enquiry action failed:", error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setBusy(false);
        }
    }

    if (loading && !detail) {
        return (
            <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                Loading customer enquiry...
            </div>
        );
    }

    if (!detail) {
        return (
            <div className="rounded-2xl border border-border bg-card p-6">
                <p className="font-medium">Enquiry unavailable</p>
                <p className="mt-1 text-sm text-muted-foreground">
                    The enquiry could not be loaded.
                </p>
                <Button
                    className="mt-4"
                    variant="outline"
                    onClick={() => void refresh().catch(() => toast.error("Retry failed."))}
                >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retry
                </Button>
            </div>
        );
    }

    const activeQuote = [...(detail.quotes ?? [])]
        .reverse()
        .find((quote) => quote.status === "DRAFT" || quote.status === "SENT");

    const latestQuote = [...(detail.quotes ?? [])].reverse()[0];

    async function draftQuote() {
        const tour = await tourAdminApi.getTour(detail!.tourId);

        const adults = detail!.groupSizeAdults ?? 1;
        const children = detail!.groupSizeChildren ?? 0;
        const adultPrice = Number(tour.price);

        if (!Number.isFinite(adultPrice) || adultPrice <= 0) {
            throw new Error(
                "The tour does not have a valid price. Update the tour price before generating a quote."
            );
        }

        if (!tour.currency) {
            throw new Error("The tour currency is missing.");
        }

        const childPrice = adultPrice;
        const totalPrice = adultPrice * adults + childPrice * children;

        const validUntil = new Date(
            Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000
        ).toISOString().slice(0, 10);

        await enquiryApi.adminCreateQuote(enquiryId, {
            pricePerAdult: adultPrice,
            pricePerChild: childPrice,
            totalPrice,
            currency: tour.currency,
            validUntil,
            adultCount: adults,
            childCount: children,
            inclusionsNote: "As discussed with our safari consultant.",
        });

        await refresh();
    }

    async function downloadPdf() {
        if (!activeQuote) return;

        const blob = await enquiryApi.downloadQuotePdf(
            enquiryId,
            activeQuote.id,
            true
        );

        if (!(blob instanceof Blob) || blob.size === 0) {
            throw new Error("The quote PDF is empty or unavailable.");
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `Kivana-Quote-${activeQuote.id}.pdf`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        // Give the browser time to start the download.
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    const quote = activeQuote;

    const whatsappMessage = quote
        ? [
            `Hello ${detail.fullName},`,
            "",
            `Thank you for your interest in ${detail.tourName}.`,
            "",
            `Your quotation total is ${formatMoney(quote.currency, quote.totalPrice)}.`,
            `Adults: ${quote.adultCount}`,
            `Children: ${quote.childCount}`,
            `Valid until: ${formatDate(quote.validUntil)}`,
            "",
            "We have prepared your quotation PDF for review.",
            "Please review the quotation and reply to confirm if you would like to proceed.",
            "",
            PAY_TO ? `M-Pesa payment details: ${PAY_TO}` : "",
            "",
            "Kivana Trails & Safaris",
        ].filter(Boolean).join("\n")
        : "";

    return (
        <div className="space-y-5">
            {/* Customer information */}
            <section className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="border-b border-border bg-muted/30 p-5">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                                Selected enquiry
                            </p>
                            <h2 className="mt-1 text-xl font-semibold">
                                {detail.fullName}
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {detail.tourName}
                            </p>
                        </div>

                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                            {detail.status}
                        </span>
                    </div>
                </div>

                <div className="grid gap-4 p-5 sm:grid-cols-2">
                    <div className="flex gap-3">
                        <UserRound className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Customer</p>
                            <p className="break-words text-sm font-medium">
                                {detail.fullName}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Email</p>
                            <p className="break-all text-sm font-medium">
                                {detail.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <MessageCircle className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">WhatsApp / Phone</p>
                            <p className="text-sm font-medium">
                                {detail.phone || "Not provided"}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Preferred date</p>
                            <p className="text-sm font-medium">
                                {formatDate(detail.preferredDate)}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Users className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Travellers</p>
                            <p className="text-sm font-medium">
                                {detail.groupSizeAdults ?? 1} adults ·{" "}
                                {detail.groupSizeChildren ?? 0} children
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <Clock3 className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Received</p>
                            <p className="text-sm font-medium">
                                {formatDate(detail.createdDate)}
                            </p>
                        </div>
                    </div>
                </div>

                {detail.requirements && (
                    <div className="border-t border-border p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Customer requirements
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">
                            {detail.requirements}
                        </p>
                    </div>
                )}
            </section>

            {/* Quote workspace */}
            <section className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Commercial workflow
                        </p>
                        <h3 className="mt-1 text-lg font-semibold">
                            Quotation management
                        </h3>
                    </div>

                    <FileText className="h-6 w-6 text-muted-foreground" />
                </div>

                {!quote ? (
                    <div className="mt-5 rounded-xl border border-dashed border-border p-5">
                        <p className="font-medium">No active quotation</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Generate a quotation using the current tour price and
                            the customer's group size.
                        </p>

                        <Button
                            className="mt-4 w-full"
                            disabled={busy}
                            onClick={() => void run(draftQuote, "Draft quotation generated.")}
                        >
                            <FileText className="mr-2 h-4 w-4" />
                            Generate quotation
                        </Button>
                    </div>
                ) : (
                    <div className="mt-5 space-y-4">
                        <div className="rounded-xl bg-muted/40 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium">Quotation total</p>
                                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                    {quote.status}
                                </span>
                            </div>

                            <p className="mt-2 text-3xl font-bold tracking-tight">
                                {formatMoney(quote.currency, quote.totalPrice)}
                            </p>

                            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p className="text-xs text-muted-foreground">Adults</p>
                                    <p className="font-medium">{quote.adultCount}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Children</p>
                                    <p className="font-medium">{quote.childCount}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Valid until</p>
                                    <p className="font-medium">{formatDate(quote.validUntil)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Per adult</p>
                                    <p className="font-medium">
                                        {formatMoney(quote.currency, quote.pricePerAdult)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2">
                            <Button
                                variant="outline"
                                disabled={busy}
                                onClick={() => void run(downloadPdf, "Quote PDF downloaded.")}
                            >
                                <FileDown className="mr-2 h-4 w-4" />
                                Download quote PDF
                            </Button>

                            {detail.phone && (
                                <Button
                                    variant="outline"
                                    disabled={busy}
                                    onClick={() => {
                                        const number = toWhatsAppNumber(detail.phone!);

                                        if (!number) {
                                            toast.error("Invalid customer WhatsApp number.");
                                            return;
                                        }

                                        window.open(
                                            `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`,
                                            "_blank",
                                            "noopener,noreferrer"
                                        );
                                    }}
                                >
                                    <MessageCircle className="mr-2 h-4 w-4" />
                                    Open WhatsApp
                                </Button>
                            )}

                            {quote.status === "DRAFT" && (
                                <Button
                                    className="sm:col-span-2"
                                    disabled={busy}
                                    onClick={() =>
                                        void run(
                                            async () => {
                                                await enquiryApi.adminSendQuote(
                                                    enquiryId,
                                                    quote.id
                                                );
                                                await refresh();
                                            },
                                            "Quotation sent. Check the email delivery result."
                                        )
                                    }
                                >
                                    <Mail className="mr-2 h-4 w-4" />
                                    Send quotation by email
                                </Button>
                            )}
                        </div>

                        {!PAY_TO && (
                            <p className="text-xs text-amber-600">
                                M-Pesa instructions are not configured. Add
                                NEXT_PUBLIC_MPESA_INSTRUCTIONS to your frontend environment
                                if you want payment instructions in WhatsApp messages.
                            </p>
                        )}

                        {quote.status === "SENT" && (
                            <p className="text-xs text-muted-foreground">
                                This quotation has been sent. Track customer acceptance
                                through the enquiry and quote lifecycle.
                            </p>
                        )}
                    </div>
                )}

                {latestQuote && latestQuote.status !== "DRAFT" && latestQuote.status !== "SENT" && (
                    <p className="mt-4 text-xs text-muted-foreground">
                        Latest previous quote: {latestQuote.status}. A new quotation
                        can be generated if the backend permits it.
                    </p>
                )}
            </section>

            {/* Activity history */}
            <section className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold">Enquiry activity</h3>

                {detail.activity?.length ? (
                    <div className="mt-4 space-y-4">
                        {[...detail.activity].reverse().slice(0, 8).map((activity) => (
                            <div key={activity.id} className="flex gap-3">
                                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                <div className="min-w-0">
                                    <p className="text-sm font-medium">
                                        {activity.action.replaceAll("_", " ")}
                                    </p>
                                    {activity.note && (
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {activity.note}
                                        </p>
                                    )}
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {formatDate(activity.createdDate)} · {activity.actorType}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="mt-3 text-sm text-muted-foreground">
                        No activity recorded yet.
                    </p>
                )}
            </section>
        </div>
    );
}