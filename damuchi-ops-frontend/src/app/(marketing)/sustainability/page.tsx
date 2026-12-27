import type { Metadata } from "next";

import { Bullets, GuideLayout, type GuideSection } from "@/components/travel/guide-layout";

export const metadata: Metadata = {
    title: "Sustainability | Kivana Trails & Safaris",
    description: "How to travel in East Africa in a way that supports wildlife and local communities.",
};

// Add only commitments the company actually keeps. The section stays hidden while this is empty.
const COMMITMENTS: string[] = [];

const SECTIONS: GuideSection[] = [
    ...(COMMITMENTS.length > 0
        ? [{ id: "commitments", title: "Our commitments", body: <Bullets items={COMMITMENTS} /> }]
        : []),
    {
        id: "wildlife",
        title: "Around wildlife",
        body: (
            <Bullets
                items={[
                    "Stay on tracks and never ask a driver to crowd or follow an animal that is moving away.",
                    "Keep quiet at sightings and do not feed animals.",
                    "With gorillas, follow the ranger on distance and masks, and do not trek if you are ill.",
                ]}
            />
        ),
    },
    {
        id: "communities",
        title: "With communities",
        body: (
            <Bullets
                items={[
                    "Buy crafts from the people who make them.",
                    "Give to schools or community projects through a recognised organisation, not sweets or cash to children.",
                    "Ask before taking photographs.",
                ]}
            />
        ),
    },
    {
        id: "what-you-carry",
        title: "What you carry and leave",
        body: (
            <Bullets
                items={[
                    "Bring a refillable bottle and skip single-use plastic.",
                    "Never buy ivory, coral, turtle shell or other wildlife products.",
                    "Use reef-safe sunscreen at the coast and do not stand on coral.",
                    "Save water in dry-country camps.",
                ]}
            />
        ),
    },
];

export default function SustainabilityPage() {
    return (
        <GuideLayout
            title="Sustainability"
            description="Responsible tourism that supports local communities."
            sections={SECTIONS}
        />
    );
}