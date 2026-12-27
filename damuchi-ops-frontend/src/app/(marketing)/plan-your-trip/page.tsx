import type { Metadata } from "next";

import { ArchTile } from "@/components/marketing/arch-tile";
import { MarketingPage, SHELL } from "@/components/marketing/marketing-page";

export const metadata: Metadata = {
    title: "Plan Your Trip | Kivana Trails & Safaris",
    description: "Visas, seasons, packing, insurance and more for East African travel.",
};

const GUIDES = [
    { href: "/best-time-to-visit", title: "When to go", text: "Seasons month by month, from the migration to the coast." },
    { href: "/visa-information", title: "Visas and entry", text: "Permits, insurance and health rules for each country." },
    { href: "/travel-insurance", title: "Insurance", text: "What is compulsory and what your own policy should cover." },
    { href: "/packing-list", title: "What to pack", text: "Lists you can tick off and print for your kind of trip." },
    { href: "/travel-guide", title: "On the ground", text: "Money, language, safety and local customs." },
    { href: "/faq", title: "Common questions", text: "Quotes, payments, permits and more." },
];

export default function PlanYourTripPage() {
    return (
        <MarketingPage
            title="Plan Your Trip"
            description="Everything you need before travelling through Kenya, Tanzania, Uganda and Rwanda."
            wide
        >
            <ul className={`${SHELL} grid gap-4 pt-12 sm:grid-cols-2 sm:pt-16 lg:grid-cols-3`}>
                {GUIDES.map((guide) => (
                    <li key={guide.href}>
                        <ArchTile {...guide} />
                    </li>
                ))}
            </ul>
        </MarketingPage>
    );
}