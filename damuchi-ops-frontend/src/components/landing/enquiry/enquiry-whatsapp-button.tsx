// components/enquiry/enquiry-whatsapp-button.tsx
"use client";

import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/contact/contact";
import type { EnquiryFormValues } from "@/lib/validations/enquiry";

type Props = {
    tourName?: string;
    getValues: () => EnquiryFormValues;
};

function buildMessage(v: EnquiryFormValues, tourName?: string) {
    const children = v.groupSizeChildren ? `, ${v.groupSizeChildren} children` : "";

    return [
        `Hello Kivana, I'd like to enquire about ${tourName ?? "a trip"}.`,
        v.fullName?.trim() && `Name: ${v.fullName.trim()}`,
        `Travellers: ${v.groupSizeAdults} adults${children}`,
        v.preferredDate && `Preferred date: ${v.preferredDate}`,
        v.flexibleDates && "My dates are flexible.",
        v.budgetRange?.trim() && `Budget: ${v.budgetRange.trim()}`,
        v.requirements?.trim() && `Notes: ${v.requirements.trim()}`,
    ]
        .filter(Boolean)
        .join("\n");
}

export function EnquiryWhatsAppButton({ tourName, getValues }: Props) {
    return (
        <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-12 w-full rounded-xl text-sm font-semibold"
            onClick={() =>
                window.open(whatsappUrl(buildMessage(getValues(), tourName)), "_blank", "noopener,noreferrer")
            }
        >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            Enquire on WhatsApp
        </Button>
    );
}