import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";

export const metadata: Metadata = {
    title: "Our Story",
    description:
        "Kivana Trails & Safaris plans tailored journeys across Kenya, Tanzania, Uganda and Rwanda with local knowledge and a human team behind every enquiry.",
    alternates: { canonical: "/about" },
};

/**
 * Your own history: when you started, who founded the company and why.
 * One string per paragraph. The section stays hidden while this is empty.
 */
const STORY: string[] = [];

const COUNTRIES = [
    { name: "Kenya", slug: "kenya", line: "Savannah in the Maasai Mara and the Indian Ocean at Diani." },
    { name: "Tanzania", slug: "tanzania", line: "The Serengeti plains and the island of Zanzibar." },
    { name: "Uganda", slug: "uganda", line: "Rainforest tracking among mountain gorillas." },
    { name: "Rwanda", slug: "rwanda", line: "Volcano slopes and gorilla encounters." },
];

const PRINCIPLES = [
    {
        title: "Local knowledge",
        text: "Your trip is planned by people who live in East Africa.",
    },
    {
        title: "Built around you",
        text: "Dates, pace, budget and interests shape the quote. You can ask for changes before you accept.",
    },
    {
        title: "A person on the other end",
        text: "Every enquiry reaches our team, and we usually reply within 2 hours.",
    },
];

export default function AboutPage() {
    return (
        <MarketingPage
            wide
            title="Our Story"
            description="We plan East African journeys from the coast of Kenya, for travellers who want someone who knows the ground."
        >
            {STORY.length > 0 && (
                <section className={`${SHELL} pt-20 sm:pt-28`}>
                    <div className="max-w-2xl space-y-6 text-lg leading-9">
                        {STORY.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </section>
            )}

            <section aria-labelledby="principles-heading" className={`${SHELL} py-20 sm:py-28`}>
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
                    <h2 id="principles-heading" className={`${DISPLAY} text-balance text-3xl leading-tight tracking-tight sm:text-4xl`}>
                        How we plan a journey
                    </h2>
                    <dl className="border-t border-foreground/15">
                        {PRINCIPLES.map((item) => (
                            <div key={item.title} className="border-b border-foreground/15 py-8">
                                <dt className={`${DISPLAY} text-2xl`}>{item.title}</dt>
                                <dd className="mt-3 max-w-xl leading-8 text-muted-foreground">{item.text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section aria-labelledby="countries-heading" className="border-y border-foreground/10 bg-card/40">
                <div className={`${SHELL} py-20 sm:py-28`}>
                    <h2 id="countries-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        Where we travel
                    </h2>
                    <ul className="mt-10 border-t border-foreground/15">
                        {COUNTRIES.map((country) => (
                            <li key={country.slug} className="border-b border-foreground/15">
                                <Link
                                    href={`/destinations/${country.slug}`}
                                    className="group grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-2 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] md:py-9"
                                >
                                    <span className={`${DISPLAY} text-4xl tracking-tight transition-colors group-hover:text-accent sm:text-5xl`}>
                                        {country.name}
                                    </span>
                                    <span className="order-last col-span-2 leading-7 text-muted-foreground md:order-none md:col-span-1">
                                        {country.line}
                                    </span>
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-6 w-6 text-muted-foreground group-hover:text-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className={`${SHELL} flex flex-col items-start justify-between gap-8 pt-20 sm:pt-28 lg:flex-row lg:items-center`}>
                <p className={`${DISPLAY} max-w-2xl text-balance text-3xl leading-snug tracking-tight`}>
                    Tell us what you want to see, and we will take it from there.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Contact us
                    </Link>
                    <Link
                        href="/about/guides"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/25 px-8 text-sm font-semibold transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        Meet our local guides
                    </Link>
                </div>
            </section>
        </MarketingPage>
    );
}