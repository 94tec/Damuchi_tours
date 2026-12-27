import type { Metadata } from "next";
import Link from "next/link";

import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { SeasonPlanner } from "@/components/travel/season-planner";

export const metadata: Metadata = {
    title: "Best Time To Visit",
    description:
        "Month-by-month guide to safari, gorilla trekking and beach seasons in Kenya, Tanzania, Uganda and Rwanda.",
    alternates: { canonical: "/best-time-to-visit" },
};

export default function BestTimeToVisitPage() {
    return (
        <MarketingPage
            wide
            title="Best Time To Visit"
            description="Seasonal travel recommendations across East Africa."
        >
            <SeasonPlanner />

            <section className={`${SHELL} flex flex-col items-start justify-between gap-8 pt-20 sm:pt-28 lg:flex-row lg:items-center`}>
                <p className={`${DISPLAY} max-w-2xl text-balance text-3xl leading-snug tracking-tight`}>
                    Have dates in mind? We will tell you what they are good for.
                </p>
                <Link
                    href="/contact"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    Ask about your dates
                </Link>
            </section>
        </MarketingPage>
    );
}