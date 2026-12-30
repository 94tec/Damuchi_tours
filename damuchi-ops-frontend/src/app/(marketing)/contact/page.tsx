
import type { Metadata } from "next";
import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";
import { EnquiryBand } from "@/components/landing/enquiry/enquiry-band";
import { ArchWindow } from "@/components/contact/arch-window";
import { ContactChannels } from "@/components/contact/contact-channels";
import { CONTACT, whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Contact Us | Kivana Trails & Safaris",
    description:
        "Talk to our safari planning team. Contact Kivana Trails & Safaris by WhatsApp, phone or email, or request a personalised East African safari.",
    alternates: {
        canonical: "/contact",
    },
};

const DISPLAY = "font-[family-name:var(--font-playfair)]";

const STEPS = [
    {
        number: "01",
        title: "Tell us what you imagine",
        text: "Share your preferred destinations, travel dates, group size and the experiences that matter most.",
    },
    {
        number: "02",
        title: "We plan your journey",
        text: "Our team reviews your enquiry and prepares a personalised itinerary and quotation.",
    },
    {
        number: "03",
        title: "Make it yours",
        text: "Review your itinerary, ask questions and request adjustments before accepting your quotation.",
    },
    {
        number: "04",
        title: "Confirm your adventure",
        text: "Once you accept the quotation, follow the agreed payment instructions to secure your booking.",
    },
];

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
            <Navbar />

            <main className="flex-1">
                {/* HERO */}
                <section className="relative isolate overflow-hidden bg-forest-950 text-[#F5F1E8]">
                    {/* Decorative background */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
                        <div className="absolute -right-16 -top-24 h-[25rem] w-[25rem] rounded-full border border-white/[0.07]" />
                        <div className="absolute -bottom-48 -left-40 h-[34rem] w-[34rem] rounded-full border border-white/[0.05]" />

                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20" />
                    </div>

                    <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:px-8 lg:py-24">
                        {/* Copy */}
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D8A66A]" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F1E8]/80">
                                    Let's plan something extraordinary
                                </span>
                            </div>

                            <h1
                                className={`${DISPLAY} mt-8 text-balance text-5xl leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl`}
                            >
                                Every great journey begins with a{" "}
                                <span className="italic text-[#D8A66A]">
                                    conversation.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#F5F1E8]/70 sm:text-lg">
                                From the open savannah to the Indian Ocean
                                coastline and the forests of the mountain
                                gorillas, tell us what you dream of exploring.
                                We will help turn it into a journey worth
                                remembering.
                            </p>

                            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="#enquiry"
                                    className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#F5F1E8] px-8 text-sm font-semibold text-forest-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950"
                                >
                                    Start planning

                                    <span
                                        aria-hidden="true"
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    >
                                        →
                                    </span>
                                </a>

                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 px-8 text-sm font-semibold text-[#F5F1E8] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>

                            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-white/15 pt-7">
                                <div>
                                    <p className={`${DISPLAY} text-2xl text-[#D8A66A]`}>
                                        Personal
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#F5F1E8]/55">
                                        Itineraries shaped around you
                                    </p>
                                </div>

                                <div>
                                    <p className={`${DISPLAY} text-2xl text-[#D8A66A]`}>
                                        Thoughtful
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#F5F1E8]/55">
                                        Support from enquiry to journey
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Visual */}
                        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                            <ArchWindow />

                            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/10 bg-forest-950/90 p-4 shadow-2xl backdrop-blur-md sm:-left-7 sm:right-8 sm:p-5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8A66A]">
                                    Your next chapter
                                </p>

                                <p className={`${DISPLAY} mt-2 text-xl text-[#F5F1E8] sm:text-2xl`}>
                                    Explore beyond borders.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DIRECT CONTACT */}
                <section
                    aria-labelledby="reach-heading"
                    className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                We're here to help
                            </p>

                            <h2
                                id="reach-heading"
                                className={`${DISPLAY} mt-4 text-3xl tracking-tight sm:text-4xl`}
                            >
                                Reach us directly
                            </h2>

                            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                                Already have a question? Speak with our team
                                through your preferred contact channel.
                            </p>
                        </div>

                        <Link
                            href="/tours"
                            className="hidden text-sm font-semibold text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent sm:inline-flex"
                        >
                            Explore our journeys →
                        </Link>
                    </div>

                    <div className="mt-12">
                        <ContactChannels />
                    </div>
                </section>

                {/* ENQUIRY */}
                <section id="enquiry" className="scroll-mt-24">
                    <EnquiryBand />
                </section>

                {/* PROCESS */}
                <section
                    aria-labelledby="next-heading"
                    className="relative overflow-hidden border-t border-border bg-card/40"
                >
                    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                From hello to take-off
                            </p>

                            <h2
                                id="next-heading"
                                className={`${DISPLAY} mt-4 text-3xl tracking-tight sm:text-4xl lg:text-5xl`}
                            >
                                A simple way to get started.
                            </h2>

                            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                                We keep the planning process personal,
                                straightforward and transparent, so you can
                                focus on the experience ahead.
                            </p>
                        </div>

                        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                            {STEPS.map((step) => (
                                <li
                                    key={step.number}
                                    className="group relative border-t border-border pt-6 transition-colors duration-300 hover:border-accent"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`${DISPLAY} text-4xl text-accent/70 transition-colors duration-300 group-hover:text-accent`}
                                    >
                                        {step.number}
                                    </span>

                                    <h3 className="mt-7 text-base font-semibold tracking-tight text-foreground">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                        {step.text}
                                    </p>
                                </li>
                            ))}
                        </ol>

                        <div className="mt-16 flex flex-col gap-5 rounded-3xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div>
                                <h3 className={`${DISPLAY} text-2xl tracking-tight`}>
                                    Have a destination in mind?
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                    Let's create a journey around the
                                    experiences you want to remember.
                                </p>
                            </div>

                            <Link
                                href="/tours"
                                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-forest-950 px-7 text-sm font-semibold text-[#F5F1E8] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                Discover our tours
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
