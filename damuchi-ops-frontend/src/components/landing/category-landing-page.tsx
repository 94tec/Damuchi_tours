import Link from "next/link";

import { EnquiryModal } from "@/components/landing/enquiry/enquiry-modal";
import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { TourGrid } from "@/components/tours/tour-grid";
// import { MoreCards } from "./more-cards";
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

            {/*/* {others.length > 0 && (*/}
            {/*    <nav aria-labelledby="more-heading" className={`${SHELL} pb-16 pt-12 sm:pb-24 sm:pt-16`}>*/}
            {/*        <h2 id="more-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>*/}
            {/*            {slug ? `More ${section.label.toLowerCase()}` : `Browse ${section.label.toLowerCase()}`}*/}
            {/*        </h2>*/}
            {/*        <MoreCards*/}
            {/*            items={others.map(([key, page]) => ({*/}
            {/*                href: `${section.href}/${key}`,*/}
            {/*                title: page.title,*/}
            {/*            }))}*/}
            {/*        />*/}
            {/*    </nav>*/}
            {/*)} */}

        </MarketingPage>
    );
}