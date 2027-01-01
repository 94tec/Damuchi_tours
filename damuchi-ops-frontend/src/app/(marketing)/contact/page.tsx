
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Compass,
    Headphones,
    MessageCircle,
    MoveUpRight,
    ShieldCheck,
    Sparkles,
    Globe2,
    CalendarDays,
    MapPin,
} from "lucide-react";

import { Navbar } from "@/components/layout/navbar";
import { EnquiryBand } from "@/components/landing/enquiry/enquiry-band";
import { ArchWindow } from "@/components/contact/arch-window";
import { ContactChannels } from "@/components/contact/contact-channels";
import { whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Contact Us | Kivana Trails & Safaris",
    description:
        "Start planning your African adventure. Speak with the Kivana Trails & Safaris team through WhatsApp, phone or email, or request a personalised safari itinerary.",
    alternates: {
        canonical: "/contact",
    },
};

const DISPLAY = "font-[family-name:var(--font-playfair)]";

const STEPS = [
    {
        number: "01",
        icon: MessageCircle,
        title: "Share your vision",
        text: "Tell us where you would love to go, when you plan to travel and the experiences you want to discover.",
    },
    {
        number: "02",
        icon: Compass,
        title: "We craft your journey",
        text: "Our safari specialists thoughtfully design your itinerary around your interests, pace and budget.",
    },
    {
        number: "03",
        icon: Sparkles,
        title: "Make it yours",
        text: "Explore your personalised itinerary, discuss the details and request any adjustments.",
    },
    {
        number: "04",
        icon: CalendarDays,
        title: "Let the adventure begin",
        text: "Once everything feels right, confirm your booking and get ready for an unforgettable experience.",
    },
];

const VALUES = [
    {
        number: "01",
        title: "Personal by nature",
        description:
            "Every journey begins with understanding what matters to you.",
    },
    {
        number: "02",
        title: "Local knowledge",
        description:
            "Thoughtful recommendations shaped by our East African expertise.",
    },
    {
        number: "03",
        title: "Here throughout",
        description:
            "A dedicated team to support your journey from enquiry onwards.",
    },
];

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
            <Navbar />

            <main className="flex-1">

                {/* =====================================================
                    LUXURY HERO
                ===================================================== */}
                <section className="relative isolate overflow-hidden bg-forest-950 text-[#F5F1E8]">

                    {/* Cinematic background */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(195,157,104,0.13),transparent_45%)]" />

                        <div className="absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full border border-white/[0.06]" />
                        <div className="absolute -right-28 -top-28 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
                        <div className="absolute -right-12 -top-12 h-[250px] w-[250px] rounded-full border border-white/[0.05]" />

                        <div className="absolute -bottom-64 -left-48 h-[600px] w-[600px] rounded-full border border-[#D8A66A]/10" />

                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-forest-950/10 to-black/40" />

                        {/* Subtle grain texture */}
                        <div
                            className="absolute inset-0 opacity-[0.035]"
                            style={{
                                backgroundImage:
                                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
                            }}
                        />
                    </div>

                    <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-28">

                        {/* Editorial copy */}
                        <div className="relative z-10 max-w-2xl">

                            <div className="inline-flex items-center gap-3 rounded-full border border-[#D8A66A]/25 bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D8A66A] opacity-50" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D8A66A]" />
                                </span>

                                <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#E8C99F]">
                                    Your African journey starts here
                                </span>
                            </div>

                            <h1
                                className={`${DISPLAY} mt-9 text-balance text-[clamp(3.2rem,6vw,5.8rem)] leading-[1.06] tracking-[-0.045em]`}
                            >
                                Let's make
                                <br />
                                something
                                <br />
                                <span className="relative inline-block italic text-[#D8A66A]">
                                    extraordinary.
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 300 14"
                                        className="absolute -bottom-3 left-0 w-full"
                                        fill="none"
                                    >
                                        <path
                                            d="M3 10C75 0 210 0 296 7"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </span>
                            </h1>

                            <p className="mt-9 max-w-lg text-base leading-8 text-[#F5F1E8]/65 sm:text-lg">
                                A remarkable journey begins with a simple
                                conversation. Tell us what inspires you,
                                and let our team turn your African travel
                                dreams into something unforgettable.
                            </p>

                            {/* Primary actions */}
                            <div className="mt-10 flex flex-col gap-3 sm:flex-row">

                                <Link
                                    href="#enquiry"
                                    className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#F5F1E8] px-8 text-sm font-semibold text-forest-950 shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A66A] focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950"
                                >
                                    Plan your journey

                                    <ArrowUpRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>

                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D8A66A]/60 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A66A]"
                                >
                                    <MessageCircle
                                        size={17}
                                        className="text-[#D8A66A]"
                                    />
                                    Chat with us
                                    <ArrowUpRight
                                        size={15}
                                        className="opacity-50 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                                    />
                                </a>
                            </div>

                            {/* Trust indicators */}
                            <div className="mt-14 grid max-w-lg grid-cols-2 gap-6 border-t border-white/10 pt-8">

                                <div>
                                    <div className="flex items-center gap-2 text-[#D8A66A]">
                                        <Globe2 size={17} />
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                                            East African expertise
                                        </span>
                                    </div>

                                    <p className="mt-2 text-xs leading-6 text-white/50">
                                        Kenya, Tanzania, Uganda and Rwanda.
                                    </p>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 text-[#D8A66A]">
                                        <ShieldCheck size={17} />
                                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                                            Personal service
                                        </span>
                                    </div>

                                    <p className="mt-2 text-xs leading-6 text-white/50">
                                        Thoughtful planning, every step.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Image composition */}
                        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">

                            <div className="relative px-3 pb-8 sm:px-5">

                                {/* Gold framing */}
                                <div className="absolute -right-1 top-8 h-[78%] w-[72%] rounded-t-[200px] border border-[#D8A66A]/25 sm:-right-2" />

                                <div className="relative z-10 overflow-hidden rounded-t-[200px] rounded-b-[22px] border border-white/10 bg-forest-900 p-2 shadow-2xl shadow-black/30">
                                    <div className="overflow-hidden rounded-t-[190px] rounded-b-[16px]">
                                        <ArchWindow />
                                    </div>
                                </div>

                                {/* Floating caption */}
                                <div className="absolute -bottom-1 left-0 right-7 z-20 rounded-2xl border border-white/10 bg-[#14291F]/95 p-5 shadow-2xl backdrop-blur-xl sm:left-0 sm:right-12 sm:p-6">

                                    <div className="flex items-center justify-between gap-4">

                                        <div>
                                            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D8A66A]">
                                                Beyond the ordinary
                                            </p>

                                            <p className={`${DISPLAY} mt-2 text-xl italic text-[#F5F1E8] sm:text-2xl`}>
                                                Africa, your way.
                                            </p>
                                        </div>

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8A66A]/30 text-[#D8A66A]">
                                            <Compass size={21} strokeWidth={1.2} />
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative floating icon */}
                                <div className="absolute -left-1 top-24 z-20 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8A66A]/30 bg-forest-950 text-[#D8A66A] shadow-xl sm:-left-5">
                                    <Sparkles size={23} strokeWidth={1.2} />
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Scroll indicator */}
                    <a
                        href="#contact-options"
                        className="group absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-[#D8A66A] lg:flex"
                    >
                        Discover more
                        <ArrowDown
                            size={14}
                            className="animate-bounce"
                        />
                    </a>
                </section>


                {/* =====================================================
                    CONTACT OPTIONS
                ===================================================== */}
                <section
                    id="contact-options"
                    aria-labelledby="reach-heading"
                    className="relative scroll-mt-20 bg-background"
                >
                    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-9 bg-accent" />

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-accent">
                                        We're just a conversation away
                                    </p>
                                </div>

                                <h2
                                    id="reach-heading"
                                    className={`${DISPLAY} mt-5 text-4xl tracking-tight sm:text-5xl`}
                                >
                                    We'd love to hear
                                    <span className="italic text-accent"> from you.</span>
                                </h2>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                                    Whether you have a destination in mind
                                    or simply need some inspiration, our
                                    team is ready to help.
                                </p>
                            </div>

                            <Link
                                href="/tours"
                                className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                            >
                                Explore our journeys
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </Link>
                        </div>

                        {/* Existing contact cards */}
                        <div className="mt-12">
                            <ContactChannels />
                        </div>

                        {/* Personal assistance CTA */}
                        <div className="relative mt-12 overflow-hidden rounded-3xl bg-forest-950 p-7 text-[#F5F1E8] sm:p-10 lg:p-12">

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/[0.08]"
                            />

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-8 -top-20 h-60 w-60 rounded-full border border-[#D8A66A]/10"
                            />

                            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                                <div className="max-w-xl">
                                    <div className="flex items-center gap-2 text-[#D8A66A]">
                                        <Headphones size={18} />

                                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                                            Need a little guidance?
                                        </span>
                                    </div>

                                    <h3 className={`${DISPLAY} mt-4 text-3xl leading-tight sm:text-4xl`}>
                                        Not sure where to begin?
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-white/60">
                                        Tell us a little about the kind of
                                        adventure you have in mind. We can
                                        help you find the right destination,
                                        experiences and itinerary.
                                    </p>
                                </div>

                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex h-14 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#D8A66A] px-8 text-sm font-semibold text-[#17271E] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8C99F] hover:shadow-xl hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    Let's talk

                                    <MoveUpRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>


                {/* =====================================================
                    ENQUIRY FORM
                ===================================================== */}
                <section
                    id="enquiry"
                    className="scroll-mt-20"
                >
                    <EnquiryBand />
                </section>


                {/* =====================================================
                    HOW IT WORKS
                ===================================================== */}
                <section
                    aria-labelledby="next-heading"
                    className="relative overflow-hidden border-t border-border bg-card/40"
                >

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full border border-accent/[0.08]"
                    />

                    <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">

                        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

                            {/* Section introduction */}
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-9 bg-accent" />

                                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                                        Your journey, thoughtfully planned
                                    </p>
                                </div>

                                <h2
                                    id="next-heading"
                                    className={`${DISPLAY} mt-6 text-4xl leading-tight tracking-tight sm:text-5xl`}
                                >
                                    From the first
                                    <br />
                                    <span className="italic text-accent">
                                        hello
                                    </span>
                                    {" "}to
                                    <br />
                                    unforgettable.
                                </h2>

                                <p className="mt-6 max-w-md text-sm leading-8 text-muted-foreground sm:text-base">
                                    We believe planning your adventure
                                    should be just as enjoyable as
                                    experiencing it. Here's how we bring
                                    your journey to life.
                                </p>

                                <Link
                                    href="/tours"
                                    className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                                >
                                    Find your inspiration

                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>

                            {/* Process cards */}
                            <div className="grid gap-4 sm:grid-cols-2">

                                {STEPS.map((step) => {
                                    const Icon = step.icon;

                                    return (
                                        <article
                                            key={step.number}
                                            className="group relative overflow-hidden rounded-2xl border border-border bg-background p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-foreground/[0.04] sm:p-7"
                                        >
                                            <div className="flex items-start justify-between">

                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent transition-all duration-500 group-hover:rotate-[-5deg] group-hover:bg-forest-950 group-hover:text-[#D8A66A]">
                                                    <Icon
                                                        size={21}
                                                        strokeWidth={1.5}
                                                    />
                                                </div>

                                                <span className={`${DISPLAY} text-3xl text-accent/40 transition-colors group-hover:text-accent`}>
                                                    {step.number}
                                                </span>
                                            </div>

                                            <h3 className="mt-8 text-base font-semibold tracking-tight">
                                                {step.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                {step.text}
                                            </p>

                                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
                                        </article>
                                    );
                                })}

                            </div>
                        </div>


                        {/* =================================================
                            BRAND PROMISE
                        ================================================= */}
                        <div className="mt-24 border-t border-border pt-12">

                            <div className="grid gap-10 md:grid-cols-3">

                                {VALUES.map((value) => (
                                    <div
                                        key={value.number}
                                        className="group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={`${DISPLAY} text-2xl italic text-accent`}>
                                                {value.number}
                                            </span>

                                            <span className="h-px flex-1 bg-border transition-colors group-hover:bg-accent/50" />
                                        </div>

                                        <h3 className={`${DISPLAY} mt-5 text-2xl`}>
                                            {value.title}
                                        </h3>

                                        <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                                            {value.description}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        </div>


                        {/* =================================================
                            FINAL CTA
                        ================================================= */}
                        <div className="relative mt-24 overflow-hidden rounded-[2rem] bg-forest-950 px-7 py-12 text-center text-[#F5F1E8] sm:px-12 sm:py-16 lg:py-20">

                            {/* Decorative circles */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-28 -top-40 h-80 w-80 rounded-full border border-white/[0.08]"
                            />

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-48 -right-20 h-96 w-96 rounded-full border border-[#D8A66A]/15"
                            />

                            <div className="relative mx-auto max-w-2xl">

                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8A66A]/30 text-[#D8A66A]">
                                    <Compass size={23} strokeWidth={1.3} />
                                </div>

                                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D8A66A]">
                                    The world is waiting
                                </p>

                                <h2 className={`${DISPLAY} mt-5 text-4xl leading-tight sm:text-5xl lg:text-6xl`}>
                                    Your next great
                                    <br />
                                    adventure starts
                                    <span className="italic text-[#D8A66A]">
                                        {" "}here.
                                    </span>
                                </h2>

                                <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                                    Discover extraordinary places,
                                    meaningful experiences and the beauty
                                    of travelling Africa your way.
                                </p>

                                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

                                    <Link
                                        href="/tours"
                                        className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#F5F1E8] px-8 text-sm font-semibold text-forest-950 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                                    >
                                        Explore our tours

                                        <ArrowUpRight
                                            size={17}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </Link>

                                    <Link
                                        href="#enquiry"
                                        className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/20 px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D8A66A]/60 hover:bg-white/[0.06]"
                                    >
                                        Start planning

                                        <ArrowRight size={17} />
                                    </Link>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
}
