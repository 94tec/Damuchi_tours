// src/app/(admin)/enquiries/whatsapp/page.tsx
"use client";

import { useState, useEffect } from "react";

import { QuickQuote } from "@/components/landing/enquiry/quick-quote";
import { WhatsAppEnquiryForm } from "@/components/landing/enquiry/whatsapp-enquiry-form";
import { enquiryApi } from "@/lib/enquiry-api";
import { tourAdminApi } from "@/lib/tour-admin-api";
import { toast } from "sonner";


const [tours, setTours] = useState<{ id: string; name: string }[]>([]);

useEffect(() => {
    tourAdminApi.listTours({ size: 100 })
        .then((data) => setTours(data.content))
        .catch(() => toast.error("Couldn't load tours."));
}, []);

export default function WhatsAppDeskPage() {
    const [enquiryId, setEnquiryId] = useState<string | null>(null);

    return (
        <main className="mx-auto max-w-3xl space-y-6 p-4">
            <h1 className="text-2xl font-semibold">WhatsApp enquiries</h1>
            <WhatsAppEnquiryForm
                tours={tours}
                onSave={async (data) => {
                    const saved = await enquiryApi.adminCreateWhatsApp(data);
                    setEnquiryId(saved.id);
                }}
            />
            {enquiryId && <QuickQuote key={enquiryId} enquiryId={enquiryId} />}
        </main>
    );
}