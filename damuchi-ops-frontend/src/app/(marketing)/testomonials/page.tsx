import type { Metadata } from "next";

import { EnquiryModal } from "@/components/landing/enquiry/enquiry-modal";
import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Guest Reviews | Kivana Trails & Safaris",
    description: "What guests say about travelling with Kivana Trails & Safaris.",
};

interface Review {
    quote: string;
    name: string;
    from: string;
    trip: string;
}

// Publish only reviews real guests wrote and agreed to have shown.
const REVIEWS: Review[] = [];

export default function TestimonialsPage() {
    return (
        <MarketingPage title="Guest Reviews" description="What our guests say about their journeys." wide>
            <div className={`${SHELL} pt-12 sm:pt-16`}>
                {REVIEWS.length > 0 ? (
                    <ul className="columns-1 gap-6 md:columns-2">
                        {REVIEWS.map((review) => (
                            <li key={review.name + review.trip} className="mb-6 break-inside-avoid border-t border-accent/50 pt-6">
                                <figure>
                                    <blockquote className={`${DISPLAY} text-2xl leading-relaxed`}>{review.quote}</blockquote>
                                    <figcaption className="mt-4 text-sm text-muted-foreground">
                                        {review.name}, {review.from}. {review.trip}
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={`${DISPLAY} max-w-2xl text-3xl leading-snug`}>No guest reviews are published here yet.</p>
                )}

                <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-8">
                    <p className="w-full max-w-xl leading-7 text-muted-foreground">
                        Travelled with us? Send us a few lines and tell us whether we may publish them.
                    </p>
                    <a
                        href={whatsappUrl("Here is my review of my trip with Kivana Trails:")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground"
                    >
                        Share your review
                    </a>
                    <EnquiryModal source="reviews-page" />
                </div>
            </div>
        </MarketingPage>
    );
}