import type { Metadata } from "next";
import { CategoryLandingPage } from "@/components/landing/category-landing-page";
import { SAFARI_CONFIG } from "@/content/category-config";

export const metadata: Metadata = {
    title: "East Africa Safaris | Kivana Trails & Safaris",
    description:
        "Discover luxury, family, honeymoon, and wildlife safaris across Kenya, Tanzania, Uganda, and Rwanda.",
};

export default function SafarisPage() {
    return (
        <CategoryLandingPage
            section={{ href: "/safaris", label: "Safaris", pages: SAFARI_CONFIG }}
            title="East Africa Safaris"
            description="From the Maasai Mara to the Serengeti and Bwindi Forest, explore unforgettable safari adventures across East Africa."
            category="SAFARI"
        />
    );
}