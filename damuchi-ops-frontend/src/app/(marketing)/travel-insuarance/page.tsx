import type { Metadata } from "next";

import { Bullets, GuideLayout, type GuideSection } from "@/components/travel/guide-layout";
import { ENTRY_RULES_CHECKED } from "@/lib/faq/faq";

export const metadata: Metadata = {
    title: "Travel Insurance | Kivana Trails & Safaris",
    description: "Compulsory inbound insurance and the cover worth having for an East African trip.",
};

const SECTIONS: GuideSection[] = [
    {
        id: "two-kinds",
        title: "You may need two policies",
        body: (
            <p>
                Some countries require their own inbound insurance for entry. It is narrower than a full travel policy, so
                keep your own cover as well.
            </p>
        ),
    },
    {
        id: "compulsory",
        title: "Required for entry",
        body: (
            <Bullets
                items={[
                    "Kenya: inbound travel health insurance for most foreign visitors, bought with the eTA or on eCitizen.",
                    "Mainland Tanzania: government inbound travel insurance, required since October 2026.",
                    "Zanzibar: has its own inbound insurance requirement.",
                ]}
            />
        ),
    },
    {
        id: "your-policy",
        title: "What your policy should cover",
        body: (
            <Bullets
                items={[
                    "Medical treatment and emergency evacuation, including air evacuation from remote parks.",
                    "Cancellation and cutting a trip short. Gorilla permits are often non-refundable.",
                    "Delayed or lost baggage and missed connections.",
                    "Every activity you plan, such as high-altitude trekking, diving or balloon flights.",
                ]}
            />
        ),
    },
    {
        id: "small-print",
        title: "Read before you buy",
        body: (
            <Bullets
                items={[
                    "Altitude limits, if you are climbing Kilimanjaro or Mount Kenya.",
                    "Exclusions for existing medical conditions.",
                    "What happens during a disease outbreak or a government travel warning.",
                    "The emergency number to call, saved on your phone and written down.",
                ]}
            />
        ),
    },
];

export default function TravelInsurancePage() {
    return (
        <GuideLayout
            title="Travel Insurance"
            description="Why travel insurance matters and what cover to consider."
            sections={SECTIONS}
            note={<p>Entry rules checked {ENTRY_RULES_CHECKED}. This is general guidance, not insurance advice.</p>}
        />
    );
}