import Link from "next/link";

import { EnquiryModal } from "@/components/landing/enquiry/enquiry-modal";
import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { TourGrid } from "@/components/tours/tour-grid";
import { Button } from "@/components/ui/button";
import type { CategoryConfigMap } from "@/content/category-config";
import type { TourCategory } from "@/types/tour";

interface CategoryLandingPageProps {
    title: string;
    description: string;
    category?: TourCategory | null;
    search?: string;
    country?: string;
    destination?: string;
    /** The section this page belongs to, used for the breadcrumb and sibling links. */
    section: { href: string; label: string; pages: CategoryConfigMap };
    /** Omit on the section's own index page. */
    slug?: string;
}

// Pointed arch, stretched to fit each tile; the stroke keeps its width.
const TILE_ARCH = "M1 139 V62 C1 34 22 14 50 2 C78 14 99 34 99 62 V139 Z";

export function CategoryLandingPage({
                                        title,
                                        description,
                                        category,
                                        search,
                                        country,
                                        destination,
                                        section,
                                        slug,
                                    }: CategoryLandingPageProps) {
    const others = Object.entries(section.pages).filter(([key]) => key !== slug);

    return (
        <MarketingPage
            title={title}
            description={description}
            parent={slug ? { href: section.href, label: section.label } : undefined}
            closingBand={false}
            wide
            actions={
                <>
                    <EnquiryModal source="category-page-hero">
                        <Button variant="accent" size="lg" className="rounded-full px-7">
                            Plan this trip
                        </Button>
                    </EnquiryModal>
                    <Button
                        asChild
                        variant="ghost"
                        size="lg"
                        className="rounded-full border border-[#F5F1E8]/25 px-7 text-[#F5F1E8] hover:bg-[#F5F1E8]/10 hover:text-[#F5F1E8]"
                    >
                        <a href="#tours">See journeys</a>
                    </Button>
                </>
            }
        >
            {/* Keyed so filter state never carries from one page to the next */}
            <TourGrid
                key={`${section.href}/${slug ?? ""}`}
                variant="page"
                initialCategory={category}
                initialSearch={search}
                country={country}
                destination={destination}
            />

            {others.length > 0 && (
                <nav aria-labelledby="more-heading" className={`${SHELL} pb-16 pt-12 sm:pb-24 sm:pt-16`}>
                    <h2 id="more-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        {slug ? `More ${section.label.toLowerCase()}` : `Browse ${section.label.toLowerCase()}`}
                    </h2>

                    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                        {others.map(([key, page]) => (
                            <li key={key}>
                                <Link
                                    href={`${section.href}/${key}`}
                                    className="group relative flex h-full min-h-[11rem] items-end justify-center rounded-b px-5 pb-7 pt-14 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    <svg
                                        viewBox="0 0 100 140"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                        className="absolute inset-0 h-full w-full"
                                    >
                                        <path
                                            d={TILE_ARCH}
                                            vectorEffect="non-scaling-stroke"
                                            className="fill-transparent stroke-accent/40 transition-colors group-hover:fill-accent/10 group-hover:stroke-accent motion-reduce:transition-none"
                                        />
                                    </svg>
                                    <span className={`${DISPLAY} relative text-balance text-lg leading-snug`}>
                                        {page.title}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}

        </MarketingPage>
    );
}