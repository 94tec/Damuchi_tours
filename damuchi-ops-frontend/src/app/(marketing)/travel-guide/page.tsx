import type { Metadata } from "next";
import Link from "next/link";

import { Bullets, GuideLayout, type GuideSection } from "@/components/travel/guide-layout";

export const metadata: Metadata = {
    title: "Travel Guide | Kivana Trails & Safaris",
    description: "Currency, language, weather, safety and customs in Kenya, Tanzania, Uganda and Rwanda.",
};

const COUNTRIES = ["Kenya", "Tanzania", "Uganda", "Rwanda"];
const FACTS = [
    ["Currency", "Kenyan shilling", "Tanzanian shilling", "Ugandan shilling", "Rwandan franc"],
    ["Time", "UTC+3", "UTC+3", "UTC+3", "UTC+2"],
    ["Drives on the", "Left", "Left", "Left", "Right"],
    ["Plug types", "G", "D and G", "G", "C and J"],
    ["Emergency", "999 or 112", "112", "999 or 112", "112"],
];

const SECTIONS: GuideSection[] = [
    {
        id: "at-a-glance",
        title: "At a glance",
        body: (
            <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] text-left text-sm">
                    <thead>
                    <tr className="border-b border-accent/50 text-foreground">
                        <td className="py-3 pr-4" />
                        {COUNTRIES.map((country) => (
                            <th key={country} scope="col" className="py-3 pr-4 font-semibold">{country}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {FACTS.map(([label, ...values]) => (
                        <tr key={label} className="border-b border-border">
                            <th scope="row" className="py-3 pr-4 font-medium text-foreground">{label}</th>
                            {values.map((value, index) => (
                                <td key={COUNTRIES[index]} className="py-3 pr-4">{value}</td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        ),
    },
    {
        id: "money",
        title: "Money",
        body: (
            <Bullets
                items={[
                    "Mobile money is everyday payment, especially M-Pesa in Kenya.",
                    "Cards work in most hotels and city shops. Carry cash for markets, tips and rural stops.",
                    "If you bring US dollars, bring recent, undamaged notes. Older ones are often refused.",
                    "Tipping guides, drivers and camp staff is customary. Ask us what is usual for your trip.",
                ]}
            />
        ),
    },
    {
        id: "language",
        title: "Language",
        body: (
            <>
                <p>
                    English is widely used in tourism. Swahili is spoken across the region, and Rwanda also uses
                    Kinyarwanda and French.
                </p>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                    {[["Jambo", "Hello"], ["Asante", "Thank you"], ["Karibu", "Welcome"], ["Tafadhali", "Please"], ["Pole pole", "Slowly, slowly"], ["Kwaheri", "Goodbye"]].map(([word, meaning]) => (
                        <div key={word}>
                            <dt lang="sw" className="font-semibold text-foreground">{word}</dt>
                            <dd className="text-sm">{meaning}</dd>
                        </div>
                    ))}
                </dl>
            </>
        ),
    },
    {
        id: "weather",
        title: "Weather",
        body: (
            <p>
                The equator means altitude matters more than the calendar: highland mornings are cold and the coast is
                hot and humid. See the{" "}
                <Link href="/best-time-to-visit" className="font-medium text-foreground underline underline-offset-4">month-by-month guide</Link>.
            </p>
        ),
    },
    {
        id: "safety",
        title: "Staying safe",
        body: (
            <Bullets
                items={[
                    "In camp, follow your guide's advice about walking after dark.",
                    "In towns, keep phones and valuables out of sight and use trusted transport at night.",
                    "Drink bottled or treated water.",
                    "Use mosquito repellent from dusk and ask a clinic about malaria tablets.",
                ]}
            />
        ),
    },
    {
        id: "customs",
        title: "Local customs",
        body: (
            <Bullets
                items={[
                    "Greet people before asking for anything.",
                    "Ask before photographing anyone, and accept a no.",
                    "Dress modestly in villages, places of worship and coastal towns, including Stone Town.",
                    "Do not photograph police, soldiers or government buildings.",
                ]}
            />
        ),
    },
];

export default function TravelGuidePage() {
    return (
        <GuideLayout
            title="Travel Guide"
            description="Currency, language, weather, safety tips and local customs."
            sections={SECTIONS}
        />
    );
}