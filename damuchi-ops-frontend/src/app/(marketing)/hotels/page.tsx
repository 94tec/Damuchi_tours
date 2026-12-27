import type { Metadata } from "next";
import { CategoryLandingPage } from "@/components/landing/category-landing-page";
import { HOTEL_CONFIG } from "@/content/category-config";

export const metadata: Metadata = {
    title: "Hotels & Lodges | Kivana Trails & Safaris",
    description:
        "Beach resorts, safari lodges, luxury camps, and city hotels across East Africa.",
};

export default function HotelsPage() {
    return (
        <CategoryLandingPage
            section={{ href: "/hotels", label: "Hotels", pages: HOTEL_CONFIG }}
            title="Hotels & Lodges"
            description="Find handpicked beach resorts, safari lodges, luxury camps, and city stays throughout East Africa."
            search="hotel"
        />
    );
}