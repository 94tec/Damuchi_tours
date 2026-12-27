"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";

import { DISPLAY, SHELL } from "@/components/marketing/marketing-page";
import { ENTRY_RULES_CHECKED, type FaqGroup } from "@/lib/faq/faq";

export function FaqList({ groups }: { groups: FaqGroup[] }) {
    const [query, setQuery] = useState("");
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

    const visible = groups
        .map((group) => ({
            ...group,
            items: group.items.filter(({ q, a }) => {
                const text = `${q} ${a}`.toLowerCase();
                return words.every((word) => text.includes(word));
            }),
        }))
        .filter((group) => group.items.length > 0);

    const count = visible.reduce((sum, group) => sum + group.items.length, 0);

    return (
        <div className={`${SHELL} grid gap-12 py-16 sm:py-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20`}>
    <aside className="lg:sticky lg:top-32 lg:self-start">
    <label htmlFor="faq-search" className="text-sm font-semibold">
        Search the questions
    </label>
    <div className="relative mt-3">
    <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    <input
        id="faq-search"
    type="search"
    value={query}
    onChange={(event) => setQuery(event.target.value)}
    placeholder="deposit, visa, gorilla"
    className="h-12 w-full rounded-full border border-foreground/20 bg-background pl-11 pr-4 text-base focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
        />
        </div>
        <p role="status" className="sr-only">
        {words.length > 0 ? `${count} matching questions` : ""}
        </p>

        <nav aria-label="Question topics" className="mt-8 hidden border-l border-foreground/15 lg:block">
        {visible.map((group) => (
                <a
                    key={group.id}
            href={`#${group.id}`}
    className="-ml-px block border-l border-transparent py-2 pl-5 text-sm text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
        {group.title}
        </a>
))}
    </nav>
    </aside>

    <div className="min-w-0 space-y-16">
        {visible.map((group) => (
                <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-32">
    <h2 id={`${group.id}-heading`} className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
    {group.title}
    </h2>
    {group.id === "entry" && (
        <p className="mt-3 text-sm text-muted-foreground">
            Checked {ENTRY_RULES_CHECKED}. Entry rules change, so confirm on official sites before you book flights.
    </p>
    )}
    <div className="mt-6 border-t border-foreground/15">
        {group.items.map((item) => (
                <details key={item.q} className="group border-b border-foreground/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid h-10 w-9 shrink-0 place-items-center rounded-b-md rounded-t-full border border-foreground/25 transition-colors group-open:border-accent group-open:bg-accent group-open:text-forest-950">
            <Plus aria-hidden="true" className="h-4 w-4 group-open:rotate-45 motion-safe:transition-transform" />
                </span>
                </summary>
                <p className="max-w-2xl pb-7 leading-8 text-muted-foreground">{item.a}</p>
                </details>
))}
    </div>
    </section>
))}

    {count === 0 && (
        <p className="leading-8">
            No question matches &ldquo;{query.trim()}&rdquo;. Try a shorter word, or ask us below.
    </p>
    )}
    </div>
    </div>
);
}