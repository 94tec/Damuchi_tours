import type { Metadata } from "next";
import Link from "next/link";

import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Local Guides",
    description:
        "What a local guide does on a Kivana Trails safari, from game drives and gorilla treks to the coast, and how to ask for what you need.",
    alternates: { canonical: "/about/guides" },
};

interface Guide {
    name: string;
    base: string;
    languages: string[];
    bio: string;
}

/**
 * Real guide profiles only, added with each guide's agreement.
 * The section stays hidden while this is empty.
 */
const GUIDES: Guide[] = [];

const SETTINGS = [
    {
        place: "On the savannah",
        text: "Your guide reads tracks and animal behaviour, decides where to wait and when to move, and explains what you are watching.",
    },
    {
        place: "In the gorilla forest",
        text: "In Uganda and Rwanda, national park rangers lead the trek. A permit is required, so tell us your dates early.",
    },
    {
        place: "Along the coast",
        text: "Swahili towns, reefs and beaches make more sense with someone who can explain the history, the tides and the customs.",
    },
];

const ASKS = [
    { title: "Language", text: "The language you are most comfortable in, so we can check who is available." },
    { title: "Interests", text: "Birds, big cats, photography, history or food: say what you would hate to miss." },
    { title: "Pace and access", text: "Young children, limited walking or early starts you would rather avoid." },
];

export default function GuidesPage() {
    return (
        <MarketingPage
            wide
            title="Local Guides"
            description="Experienced local experts leading every trip."
        >
            <section aria-labelledby="settings-heading" className={`${SHELL} py-20 sm:py-28`}>
                <h2 id="settings-heading" className={`${DISPLAY} max-w-xl text-balance text-3xl leading-tight tracking-tight sm:text-4xl`}>
                    What a good guide changes
                </h2>
                <div className="mt-14 grid gap-y-12 md:grid-cols-3">
                    {SETTINGS.map((item) => (
                        <article key={item.place} className="border-foreground/15 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
                            <h3 className={`${DISPLAY} border-t border-accent pt-6 text-2xl`}>{item.place}</h3>
                            <p className="mt-3 leading-8 text-muted-foreground">{item.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            {GUIDES.length > 0 && (
                <section aria-labelledby="guides-heading" className={`${SHELL} pb-20 sm:pb-28`}>
                    <h2 id="guides-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        Our guides
                    </h2>
                    <ul className="mt-10 border-t border-foreground/15">
                        {GUIDES.map((guide) => (
                            <li key={guide.name} className="grid gap-4 border-b border-foreground/15 py-8 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-10">
                                <div>
                                    <h3 className={`${DISPLAY} text-2xl`}>{guide.name}</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {guide.base}. Speaks {guide.languages.join(", ")}.
                                    </p>
                                </div>
                                <p className="max-w-2xl leading-8">{guide.bio}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section aria-labelledby="ask-heading" className="border-y border-foreground/10 bg-card/40">
                <div className={`${SHELL} grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20`}>
                    <div>
                        <h2 id="ask-heading" className={`${DISPLAY} text-balance text-3xl leading-tight tracking-tight sm:text-4xl`}>
                            Tell us who you travel with
                        </h2>
                        <p className="mt-4 max-w-md leading-8 text-muted-foreground">
                            Add these to your enquiry and we can plan the guiding around you.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/safaris"
                                className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            >
                                Choose a safari
                            </Link>
                            <a
                                href={whatsappUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/25 px-8 text-sm font-semibold transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                Ask on WhatsApp
                            </a>
                        </div>
                    </div>
                    <dl className="border-t border-foreground/15">
                        {ASKS.map((item) => (
                            <div key={item.title} className="border-b border-foreground/15 py-7">
                                <dt className={`${DISPLAY} text-2xl`}>{item.title}</dt>
                                <dd className="mt-2 leading-8 text-muted-foreground">{item.text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
        </MarketingPage>
    );
}