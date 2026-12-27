import type { Metadata } from "next";
import { CategoryLandingPage } from "@/components/landing/category-landing-page";
import { EXPERIENCE_CONFIG } from "@/content/category-config";

export const metadata: Metadata = {
    title: "Experiences & Activities | Kivana Trails & Safaris",
    description:
        "Cultural tours, city experiences, trekking adventures, and unforgettable activities across East Africa.",
};

export default function ExperiencesPage() {
    return (
        <CategoryLandingPage
            section={{ href: "/experiences", label: "Experiences", pages: EXPERIENCE_CONFIG }}
            title="Experiences & Activities"
            description="Discover curated cultural experiences, trekking adventures, day trips, and local encounters."
        />
    );
}