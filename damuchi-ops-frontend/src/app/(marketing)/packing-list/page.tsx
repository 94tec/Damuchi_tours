import type { Metadata } from "next";

import { MarketingPage } from "@/components/marketing/marketing-page";
import { PackingChecklist } from "@/components/travel/packing-checklist";

export const metadata: Metadata = {
    title: "Packing Lists | Kivana Trails & Safaris",
    description: "Tick-off packing lists for safari, gorilla trekking, beach and mountain trips.",
};

export default function PackingListPage() {
    return (
        <MarketingPage title="Packing Lists" description="Safari, gorilla trekking, beach and mountain packing guides." wide>
            <PackingChecklist />
        </MarketingPage>
    );
}