import type { Metadata } from "next";
import { CategoryLandingPage } from "@/components/landing/category-landing-page";
import { DESTINATION_CONFIG } from "@/content/category-config";

export const metadata: Metadata = {
    title: "Destinations | Kivana Trails & Safaris",
    description:
        "Explore iconic destinations across Kenya, Tanzania, Uganda, and Rwanda.",
};

export default function DestinationsPage() {
    return (
        <CategoryLandingPage
            section={{ href: "/destinations", label: "Destinations", pages: DESTINATION_CONFIG }}
            title="Explore Destinations"
            description="Wildlife safaris, tropical beaches, mountain adventures, and cultural discoveries across East Africa."
        />
    );
}