
import type { Metadata } from "next";
import Link from "next/link";
import {
    Banknote,
    Globe2,
    Languages,
    ShieldCheck,
    Sun,
    Users,
} from "lucide-react";

import {
    Bullets,
    GuideLayout,
    type GuideSection,
} from "@/components/travel/guide-layout";

export const metadata: Metadata = {
    title: "East Africa Travel Guide | Damuchi",
    description:
        "Your essential travel guide to Kenya, Tanzania, Uganda and Rwanda. Explore currency, languages, weather, safety and local customs.",
};

const COUNTRIES = [
    {
        name: "Kenya",
        code: "KE",
        currency: "Kenyan shilling",
        time: "UTC+3",
        driving: "Left",
        plugs: "G",
        emergency: "999 / 112",
    },
    {
        name: "Tanzania",
        code: "TZ",
        currency: "Tanzanian shilling",
        time: "UTC+3",
        driving: "Left",
        plugs: "D / G",
        emergency: "112",
    },
    {
        name: "Uganda",
        code: "UG",
        currency: "Ugandan shilling",
        time: "UTC+3",
        driving: "Left",
        plugs: "G",
        emergency: "999 / 112",
    },
    {
        name: "Rwanda",
        code: "RW",
        currency: "Rwandan franc",
        time: "UTC+2",
        driving: "Right",
        plugs: "C / J",
        emergency: "112",
    },
];

const PHRASES = [
    { word: "Jambo", meaning: "Hello" },
    { word: "Asante", meaning: "Thank you" },
    { word: "Karibu", meaning: "Welcome" },
    { word: "Tafadhali", meaning: "Please" },
    { word: "Pole pole", meaning: "Slowly, slowly" },
    { word: "Kwaheri", meaning: "Goodbye" },
];

function CountryComparison() {
    const facts = [
        {
            label: "Currency",
            getValue: (country: typeof COUNTRIES[number]) =>
                country.currency,
        },
        {
            label: "Time zone",
            getValue: (country: typeof COUNTRIES[number]) =>
                country.time,
        },
        {
            label: "Driving side",
            getValue: (country: typeof COUNTRIES[number]) =>
                country.driving,
        },
        {
            label: "Plug types",
            getValue: (country: typeof COUNTRIES[number]) =>
                country.plugs,
        },
        {
            label: "Emergency",
            getValue: (country: typeof COUNTRIES[number]) =>
                country.emergency,
        },
    ];

    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead>
                    <tr className="border-b border-border bg-muted/30">
                        <th className="sticky left-0 z-10 w-32 bg-muted/30 px-5 py-5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Essentials
                        </th>

                        {COUNTRIES.map((country) => (
                            <th
                                key={country.code}
                                scope="col"
                                className="px-4 py-5"
                            >
                                    <span className="block font-display text-lg font-medium">
                                        {country.name}
                                    </span>

                                <span className="mt-1 block text-[10px] tracking-widest text-muted-foreground">
                                        {country.code}
                                    </span>
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {facts.map((fact) => (
                        <tr
                            key={fact.label}
                            className="border-b border-border last:border-0"
                        >
                            <th
                                scope="row"
                                className="sticky left-0 z-10 bg-card px-5 py-5 text-xs font-semibold text-foreground"
                            >
                                {fact.label}
                            </th>

                            {COUNTRIES.map((country) => (
                                <td
                                    key={country.code}
                                    className="px-4 py-5 text-muted-foreground"
                                >
                                    {fact.getValue(country)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-border bg-muted/20 px-5 py-4">
                <p className="text-xs leading-6 text-muted-foreground">
                    Confirm local requirements, emergency numbers and
                    plug compatibility before departure.
                </p>
            </div>
        </div>
    );
}

function LanguageCards() {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PHRASES.map((phrase, index) => (
                <div
                    key={phrase.word}
                    className="group rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-sm"
                >
                    <span className="text-[10px] font-medium tracking-widest text-accent">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    <p
                        lang="sw"
                        className="mt-3 font-display text-xl font-medium text-foreground"
                    >
                        {phrase.word}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        {phrase.meaning}
                    </p>
                </div>
            ))}
        </div>
    );
}

const SECTIONS: GuideSection[] = [
    {
        id: "at-a-glance",
        title: "East Africa at a glance",
        body: (
            <>
                <p>
                    Four remarkable destinations, each with its own
                    character, landscapes and travel experiences.
                    Use this quick reference to prepare for your journey.
                </p>

                <CountryComparison />
            </>
        ),
    },

    {
        id: "money",
        title: "Money & payments",
        body: (
            <>
                <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.045] p-4">
                    <Banknote className="h-6 w-6 shrink-0 text-accent" />

                    <p className="text-sm leading-6 text-foreground">
                        Each country has its own national currency.
                        Plan for local cash as well as electronic payments.
                    </p>
                </div>

                <Bullets
                    items={[
                        <>
                            <strong className="text-foreground">
                                Mobile money:
                            </strong>{" "}
                            M-Pesa is widely used in Kenya and Tanzania.
                            Availability and acceptance vary by location.
                        </>,
                        <>
                            <strong className="text-foreground">
                                Bank cards:
                            </strong>{" "}
                            Major hotels and many established city businesses
                            accept cards. Carry local cash for smaller
                            purchases and rural destinations.
                        </>,
                        <>
                            <strong className="text-foreground">
                                Foreign currency:
                            </strong>{" "}
                            If bringing US dollars, carry clean, undamaged
                            notes and check the applicable exchange and
                            acceptance requirements.
                        </>,
                        <>
                            <strong className="text-foreground">
                                Tipping:
                            </strong>{" "}
                            Tipping guides, drivers and camp staff is
                            customary in many tourism settings. Ask us
                            about appropriate amounts for your itinerary.
                        </>,
                    ]}
                />
            </>
        ),
    },

    {
        id: "language",
        title: "Language & communication",
        body: (
            <>
                <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.045] p-4">
                    <Languages className="h-6 w-6 shrink-0 text-accent" />

                    <p className="text-sm leading-6 text-foreground">
                        English is widely used in tourism across the
                        region. Swahili is particularly useful in
                        Kenya and Tanzania.
                    </p>
                </div>

                <p>
                    Rwanda also uses Kinyarwanda, English, French and
                    Swahili. Uganda has numerous local languages,
                    alongside English and Swahili.
                </p>

                <h3 className="font-display text-xl text-foreground">
                    A few useful Swahili phrases
                </h3>

                <LanguageCards />
            </>
        ),
    },

    {
        id: "weather",
        title: "Weather & seasons",
        body: (
            <>
                <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.045] p-4">
                    <Sun className="h-6 w-6 shrink-0 text-accent" />

                    <p className="text-sm leading-6 text-foreground">
                        The equator shapes the region's climate,
                        but altitude, geography and local rainfall
                        patterns make every destination different.
                    </p>
                </div>

                <p>
                    Highland mornings can be cold, while the Indian
                    Ocean coast is generally warm and humid. Mountain
                    temperatures can fall sharply at higher elevations.
                </p>

                <p>
                    East Africa has distinct dry and rainy periods,
                    but the timing and intensity vary between countries
                    and destinations.
                </p>

                <p>
                    Explore our{" "}
                    <Link
                        href="/best-time-to-visit"
                        className="font-semibold text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                    >
                        month-by-month travel planner
                    </Link>{" "}
                    to compare seasonal conditions before booking.
                </p>
            </>
        ),
    },

    {
        id: "safety",
        title: "Staying safe",
        body: (
            <>
                <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.045] p-4">
                    <ShieldCheck className="h-6 w-6 shrink-0 text-accent" />

                    <p className="text-sm leading-6 text-foreground">
                        A little awareness and preparation help make
                        your African adventure more comfortable.
                    </p>
                </div>

                <Bullets
                    items={[
                        "At safari camps and lodges, follow your guide's advice about walking after dark and moving around wildlife.",
                        "In towns, keep phones and valuables secure and use trusted transport, particularly at night.",
                        "Drink bottled, boiled or appropriately treated water where tap water safety is uncertain.",
                        "Use mosquito repellent and suitable clothing, especially during evening hours.",
                        "Consult a qualified travel-health professional about malaria prevention, vaccinations and other destination-specific health precautions.",
                        "Keep copies of important travel documents and emergency contacts accessible.",
                        "Check current government travel advisories before departure.",
                    ]}
                />
            </>
        ),
    },

    {
        id: "customs",
        title: "Local customs & etiquette",
        body: (
            <>
                <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.045] p-4">
                    <Users className="h-6 w-6 shrink-0 text-accent" />

                    <p className="text-sm leading-6 text-foreground">
                        Respect for local communities is an important
                        part of responsible travel.
                    </p>
                </div>

                <Bullets
                    items={[
                        "Greet people politely before beginning a conversation or asking for assistance.",
                        "Ask permission before photographing people, and respect anyone who declines.",
                        "Dress modestly in villages, places of worship and coastal communities, including Stone Town.",
                        "Remove shoes when requested at homes and places of worship.",
                        "Avoid photographing security personnel, military installations or restricted government facilities.",
                        "Respect wildlife, cultural heritage and local environmental conservation rules.",
                        "Support local businesses and community-led experiences where possible.",
                    ]}
                />
            </>
        ),
    },
];

export default function TravelGuidePage() {
    return (
        <GuideLayout
            title="The East Africa Travel Guide"
            description="Everything worth knowing before you go. Discover practical travel information, local customs, languages, currencies and essential advice for exploring Kenya, Tanzania, Uganda and Rwanda."
            sections={SECTIONS}
            note={
                <>
                    <strong className="text-foreground">
                        Travel responsibly.
                    </strong>{" "}
                    Entry requirements, health guidance, exchange rates
                    and local regulations can change. Verify current
                    information with official authorities before
                    travelling. Our team can also help you prepare
                    for your specific itinerary.
                </>
            }
        />
    );
}
