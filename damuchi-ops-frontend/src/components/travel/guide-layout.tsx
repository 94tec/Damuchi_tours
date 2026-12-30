
"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
    ArrowUpRight,
    BookOpen,
    Check,
    Compass,
} from "lucide-react";

import {
    DISPLAY,
    MarketingPage,
    SHELL,
} from "@/components/marketing/marketing-page";

export interface GuideSection {
    id: string;
    title: string;
    body: ReactNode;
}

interface GuideLayoutProps {
    title: string;
    description: string;
    sections: GuideSection[];
    note?: ReactNode;
}

export function GuideLayout({
                                title,
                                description,
                                sections,
                                note,
                            }: GuideLayoutProps) {
    const [activeSection, setActiveSection] = useState(
        sections[0]?.id ?? ""
    );

    useEffect(() => {
        if (!sections.length) return;

        const elements = sections
            .map((section) => document.getElementById(section.id))
            .filter((element): element is HTMLElement => Boolean(element));

        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            a.boundingClientRect.top -
                            b.boundingClientRect.top
                    );

                if (visible[0]) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                rootMargin: "-18% 0px -68% 0px",
                threshold: 0,
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, [sections]);

    return (
        <MarketingPage
            title={title}
            description={description}
            wide
        >
            <div className={`${SHELL} pb-20 pt-10 sm:pt-16`}>
                {/* Editorial introduction */}
                <div className="relative mb-12 overflow-hidden rounded-3xl border border-accent/15 bg-card px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-accent/10" />
                    <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-accent/10" />

                    <div className="relative max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                            <Compass className="h-3.5 w-3.5" />
                            Your travel companion
                        </span>

                        <h2 className={`${DISPLAY} mt-6 text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl`}>
                            {title}
                        </h2>

                        <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                            {description}
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-xs text-muted-foreground">
                            <BookOpen className="h-4 w-4 text-accent" />
                            <span>{sections.length} essential reading sections</span>
                        </div>
                    </div>
                </div>

                {/* Main reading layout */}
                <div className="grid items-start gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">

                    {/* Table of contents */}
                    <aside className="print:hidden lg:sticky lg:top-28 lg:self-start">
                        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                                        Navigation
                                    </p>
                                    <p className="mt-1 font-display text-lg">
                                        On this page
                                    </p>
                                </div>

                                <BookOpen className="h-4 w-4 text-muted-foreground" />
                            </div>

                            <nav aria-label="On this page">
                                <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                                    {sections.map((section, index) => {
                                        const active =
                                            activeSection === section.id;

                                        return (
                                            <li
                                                key={section.id}
                                                className="shrink-0"
                                            >
                                                <a
                                                    href={`#${section.id}`}
                                                    aria-current={
                                                        active
                                                            ? "location"
                                                            : undefined
                                                    }
                                                    onClick={() =>
                                                        setActiveSection(section.id)
                                                    }
                                                    className={`
                                                        group flex items-center gap-3
                                                        rounded-lg px-3 py-3
                                                        text-sm transition-all duration-300
                                                        focus-visible:outline-none
                                                        focus-visible:ring-2
                                                        focus-visible:ring-accent
                                                        ${active
                                                        ? "bg-accent/10 font-semibold text-accent"
                                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                                    }
                                                    `}
                                                >
                                                    <span className="text-[10px] tabular-nums opacity-60">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    <span className="whitespace-nowrap lg:whitespace-normal">
                                                        {section.title}
                                                    </span>

                                                    {active && (
                                                        <Check className="ml-auto h-3.5 w-3.5 shrink-0" />
                                                    )}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </nav>
                        </div>

                        <div className="mt-4 hidden rounded-2xl border border-accent/15 bg-accent/[0.045] p-4 lg:block">
                            <Compass className="h-5 w-5 text-accent" />

                            <p className="mt-3 font-display text-base">
                                Explore with confidence.
                            </p>

                            <p className="mt-2 text-xs leading-6 text-muted-foreground">
                                A little preparation makes every journey
                                more memorable.
                            </p>
                        </div>
                    </aside>

                    {/* Reading column */}
                    <div className="min-w-0 max-w-3xl">
                        {sections.map((section, index) => (
                            <section
                                key={section.id}
                                id={section.id}
                                aria-labelledby={`${section.id}-heading`}
                                className="
                                    scroll-mt-28 border-t border-border
                                    py-10 first:border-t-0 first:pt-0
                                    sm:py-12
                                "
                            >
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="h-px w-8 bg-accent/40" />
                                </div>

                                <h2
                                    id={`${section.id}-heading`}
                                    className={`${DISPLAY} text-3xl leading-tight tracking-tight sm:text-4xl`}
                                >
                                    {section.title}
                                </h2>

                                <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
                                    {section.body}
                                </div>
                            </section>
                        ))}

                        {note && (
                            <div className="mt-2 rounded-2xl border border-accent/20 bg-accent/[0.045] p-5 sm:p-6">
                                <div className="flex items-start gap-3">
                                    <Compass className="mt-1 h-5 w-5 shrink-0 text-accent" />

                                    <div className="min-w-0 text-sm leading-7 text-muted-foreground">
                                        {note}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                            <p className="text-xs text-muted-foreground">
                                Prepared for more meaningful journeys.
                            </p>

                            <a
                                href="/tours"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                Discover our journeys
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </MarketingPage>
    );
}

/* Reusable editorial bullet list */

export function Bullets({
                            items,
                        }: {
    items: ReactNode[];
}) {
    return (
        <ul className="space-y-3">
            {items.map((item, index) => (
                <li
                    key={index}
                    className="flex items-start gap-3"
                >
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="min-w-0">{item}</span>
                </li>
            ))}
        </ul>
    );
}

/* Reusable external link */

export function ExternalLink({
                                 href,
                                 children,
                             }: {
    href: string;
    children: ReactNode;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline decoration-accent decoration-1 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
            {children}
            <ArrowUpRight
                aria-hidden="true"
                className="ml-0.5 inline h-3.5 w-3.5"
            />
        </a>
    );
}
