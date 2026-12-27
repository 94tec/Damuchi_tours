import type { Metadata } from "next";
import Link from "next/link";

import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { FaqList } from "@/components/faq/faq-list";
import { FAQ_GROUPS } from "@/lib/faq/faq";
import { whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Frequently Asked Questions",
    description: "Answers on booking, payments, visas, insurance and travelling in East Africa.",
    alternates: { canonical: "/faq" },
};

// Lets search engines read the questions and answers.
const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GROUPS.flatMap((group) =>
        group.items.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    ),
};

export default function FAQPage() {
    return (
        <MarketingPage
            wide
            title="Frequently Asked Questions"
            description="Answers to the most common travel questions."
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
            />

            <FaqList groups={FAQ_GROUPS} />

            <section className={`${SHELL} flex flex-col items-start justify-between gap-8 border-t border-foreground/15 pt-16 sm:pt-20 lg:flex-row lg:items-center`}>
                <p className={`${DISPLAY} max-w-2xl text-balance text-3xl leading-snug tracking-tight`}>
                    Still have a question? Ask us directly.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Ask on WhatsApp
                    </a>
                    <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/25 px-8 text-sm font-semibold transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                        Contact us
                    </Link>
                </div>
            </section>
        </MarketingPage>
    );
}