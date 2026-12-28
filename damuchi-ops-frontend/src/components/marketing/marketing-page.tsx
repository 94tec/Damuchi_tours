import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaBandGate } from "@/components/landing/cta-band-gate";
import { ArchFrame } from "@/components/marketing/arch-frame";

interface MarketingPageProps {
    title: string;
    description: string;
    /** Page body, shown in a centred reading column. */
    children?: React.ReactNode;
    /** Set when the children are full-width sections that manage their own spacing. */
    wide?: boolean;
    /** Middle breadcrumb, for pages that sit under a section. */
    parent?: { href: string; label: string };
    /** Buttons under the description. */
    actions?: React.ReactNode;
    /** Set to false when the page ends with its own call to action. */
    closingBand?: boolean;
    /** Set to false to drop the sales call to action above the footer. */
    footerCta?: boolean;
}

/** Page width shared with the navbar and footer. */
export const SHELL = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export const DISPLAY = "font-[family-name:var(--font-playfair)]";

export function MarketingPage({
                                  title,
                                  description,
                                  children,
                                  wide = false,
                                  parent,
                                  actions,
                                  closingBand = true,
                                  footerCta = true,
                              }: MarketingPageProps) {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1">
                <section className="overflow-hidden bg-forest-950 text-[#F5F1E8]">
                    <div className={`${SHELL} grid items-end gap-12 pt-10 sm:pt-14 md:grid-cols-[minmax(0,1fr)_auto]`}>
                        <div className="self-center pb-14 sm:pb-20 md:pt-6">
                            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-[#F5F1E8]/60">
                                <Link
                                    href="/"
                                    className="rounded underline-offset-4 hover:text-[#F5F1E8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    Home
                                </Link>
                                <span className="mx-2" aria-hidden="true">/</span>
                                {parent && (
                                    <>
                                        <Link
                                            href={parent.href}
                                            className="rounded underline-offset-4 hover:text-[#F5F1E8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                        >
                                            {parent.label}
                                        </Link>
                                        <span className="mx-2" aria-hidden="true">/</span>
                                    </>
                                )}
                                <span aria-current="page">{title}</span>
                            </nav>

                            <h1 className={`${DISPLAY} text-balance text-5xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl`}>
                                {title}
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#F5F1E8]/75 sm:text-lg">
                                {description}
                            </p>

                            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
                        </div>

                        {/* The arch stands on the section's lower edge */}
                        <ArchFrame className="hidden h-auto w-[260px] md:block lg:mr-12 lg:w-[300px]" />
                    </div>
                </section>

                {wide ? (
                    children
                ) : children ? (
                    <section className={`${SHELL} pt-16 sm:pt-20`}>
                        <div className="mx-auto max-w-4xl">{children}</div>
                    </section>
                ) : null}

                {closingBand && (
                    <div className="pt-16 sm:pt-20">
                        <CtaBandGate />
                    </div>
                )}
            </main>

            <Footer showCta={footerCta} />
        </div>
    );
}