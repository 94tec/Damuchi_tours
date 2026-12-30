
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    CalendarCheck,
    CircleHelp,
    FileText,
    ShieldCheck,
} from "lucide-react";

import { ContactChannels } from "@/components/contact/contact-channels";
import {
    DISPLAY,
    MarketingPage,
    SHELL,
} from "@/components/marketing/marketing-page";

export const metadata: Metadata = {
    title: "Customer Support | Kivana Trails & Safaris",
    description:
        "Get help with safari enquiries, quotations, M-Pesa payments and existing bookings. Contact the Kivana Trails & Safaris support team.",
};

const TASKS = [
    {
        href: "/me/bookings",
        title: "Manage your booking",
        text: "View booking details, check payment status and settle an outstanding balance.",
        action: "View my bookings",
        icon: CalendarCheck,
        number: "01",
    },
    {
        href: "/me/enquiries",
        title: "Review your quotations",
        text: "Follow your travel enquiries, review proposals and respond to your quotations.",
        action: "View my enquiries",
        icon: FileText,
        number: "02",
    },
    {
        href: "/faq",
        title: "Explore frequently asked questions",
        text: "Find helpful information about payments, travel documents, permits and your journey.",
        action: "Browse FAQs",
        icon: CircleHelp,
        number: "03",
    },
];

export default function SupportPage() {
    return (
        <MarketingPage
            title="Customer Support"
            description="Good journeys begin with good communication. We're here to help you every step of the way."
            wide
        >
            <div className={`${SHELL} pb-20 pt-10 sm:pb-28 sm:pt-16`}>
                <div className="mx-auto max-w-5xl">

                    {/* Introduction */}
                    <section
                        aria-label="Support introduction"
                        className="mb-16 grid gap-6 border-b border-foreground/15 pb-12 sm:mb-20 sm:grid-cols-[1fr_auto] sm:items-end sm:pb-16"
                    >
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                <span className="h-px w-7 bg-accent" />
                                We're here to help
                            </span>

                            <h2
                                className={`${DISPLAY} mt-5 text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl`}
                            >
                                Your journey matters.
                                <span className="block italic text-accent">
                                    So does your peace of mind.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                                Whether you are planning your next
                                adventure or need assistance with an
                                existing booking, our team is ready
                                to help.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground sm:pb-2">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/5">
                                <ShieldCheck
                                    className="h-5 w-5 text-accent"
                                    aria-hidden="true"
                                />
                            </span>
                            <span className="max-w-36 leading-5">
                                Your booking information deserves care.
                            </span>
                        </div>
                    </section>

                    {/* Self-service */}
                    <section aria-labelledby="self-heading">
                        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                    Quick assistance
                                </span>

                                <h2
                                    id="self-heading"
                                    className={`${DISPLAY} mt-2 text-3xl tracking-tight sm:text-4xl`}
                                >
                                    How can we help?
                                </h2>
                            </div>

                            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
                                Find what you need directly from your
                                customer account.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            {TASKS.map((task) => {
                                const Icon = task.icon;

                                return (
                                    <Link
                                        key={task.href}
                                        href={task.href}
                                        className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:p-7"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                                                <Icon
                                                    className="h-5 w-5"
                                                    aria-hidden="true"
                                                />
                                            </span>

                                            <span className="font-display text-sm tracking-widest text-muted-foreground/60">
                                                {task.number}
                                            </span>
                                        </div>

                                        <div className="mt-8">
                                            <h3 className={`${DISPLAY} text-xl leading-snug tracking-tight sm:text-2xl`}>
                                                {task.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                                {task.text}
                                            </p>
                                        </div>

                                        <div className="mt-auto flex items-center justify-between border-t border-foreground/10 pt-5">
                                            <span className="text-sm font-semibold transition-colors group-hover:text-accent">
                                                {task.action}
                                            </span>

                                            <ArrowUpRight
                                                className="h-4 w-4 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </section>

                    {/* Contact */}
                    <section
                        aria-labelledby="talk-heading"
                        className="mt-20 border-t border-foreground/15 pt-14 sm:mt-28 sm:pt-20"
                    >
                        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                                    Personal assistance
                                </span>

                                <h2
                                    id="talk-heading"
                                    className={`${DISPLAY} mt-3 text-3xl leading-tight tracking-tight sm:text-4xl`}
                                >
                                    Prefer to speak with us?
                                </h2>

                                <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
                                    Our team can help with travel
                                    arrangements, quotations, payment
                                    questions and booking support.
                                    Choose the contact method that
                                    works best for you.
                                </p>

                                <div className="mt-7 flex items-start gap-3 rounded-xl border border-accent/20 bg-accent/5 p-4">
                                    <ShieldCheck
                                        className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                                        aria-hidden="true"
                                    />

                                    <p className="text-sm leading-6 text-muted-foreground">
                                        Have your booking or quotation
                                        reference ready when contacting
                                        us. For your security, never
                                        share your M-Pesa PIN, banking
                                        password or card security code.
                                    </p>
                                </div>
                            </div>

                            <div className="min-w-0">
                                <ContactChannels />
                            </div>
                        </div>
                    </section>

                    {/* Closing */}
                    <section className="mt-20 overflow-hidden rounded-2xl bg-foreground px-6 py-9 text-background sm:mt-28 sm:px-10 sm:py-12">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="max-w-xl">
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-background/60">
                                    Still need a hand?
                                </span>

                                <h2 className={`${DISPLAY} mt-3 text-2xl leading-tight tracking-tight sm:text-3xl`}>
                                    Let's make your next journey happen.
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-background/70">
                                    Tell us what you need and we'll
                                    help you take the next step.
                                </p>
                            </div>

                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-accent px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-foreground sm:self-center"
                            >
                                Contact our team
                                <ArrowRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </MarketingPage>
    );
}
