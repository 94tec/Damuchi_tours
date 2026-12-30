
"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Check,
    CheckCheck,
    ClipboardList,
    Luggage,
    Printer,
    RotateCcw,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import { DISPLAY, SHELL } from "@/components/marketing/marketing-page";
import { Button } from "@/components/ui/button";

const LISTS = [
    {
        id: "safari",
        name: "Safari",
        subtitle: "Into the wild",
        number: "01",
        note: "Bush flights often limit bags to about 15 kg in a soft holdall. Check your ticket.",
        items: [
            "Neutral-coloured shirts and trousers",
            "Warm layer for early game drives",
            "Sun hat and sunscreen",
            "Sunglasses",
            "Binoculars",
            "Closed walking shoes",
            "Camera, spare batteries and memory cards",
            "Dust-proof cloth bag for electronics",
            "Insect repellent",
        ],
    },
    {
        id: "gorilla",
        name: "Gorilla trekking",
        subtitle: "Into the rainforest",
        number: "02",
        note: "Trekkers must be 15 or older. Stay back if you are ill, wear a mask and keep the distance your ranger sets.",
        items: [
            "Broken-in waterproof boots",
            "Gaiters or long thick socks",
            "Long trousers and long sleeves",
            "Waterproof jacket",
            "Gardening gloves for gripping plants",
            "Face mask",
            "Water and energy snacks",
            "Small daypack a porter can carry",
            "Gorilla permit and passport",
        ],
    },
    {
        id: "beach",
        name: "Beach",
        subtitle: "Coastal escapes",
        number: "03",
        note: "Cover up away from the beach, especially in Stone Town and coastal villages.",
        items: [
            "Swimwear",
            "Light cover-up for town",
            "Reef-safe sunscreen",
            "Sandals and reef shoes",
            "Dry bag for boat trips",
            "Sun hat",
            "Insect repellent",
        ],
    },
    {
        id: "mountain",
        name: "Mountain",
        subtitle: "Above the clouds",
        number: "04",
        note: "Summit nights are far below freezing. Confirm with us what can be hired.",
        items: [
            "Broken-in mountain boots",
            "Base, fleece and insulated layers",
            "Waterproof jacket and trousers",
            "Warm hat and gloves",
            "Sleeping bag rated for freezing nights",
            "Head torch with spare batteries",
            "Trekking poles",
            "Water bottles or bladder",
            "Altitude medicine, if your doctor advises it",
        ],
    },
];

const ESSENTIALS = [
    "Passport, visa or eTA and insurance certificates",
    "Yellow fever certificate, if your route needs it",
    "Prescription medicines in hand luggage",
    "Plug adaptor",
    "Power bank",
];

const STORE_KEY = "kivana-packing";

export function PackingChecklist() {
    const reduceMotion = useReducedMotion();

    const [active, setActive] = useState(LISTS[0].id);
    const [packed, setPacked] = useState<string[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORE_KEY) ?? "[]"
            );

            if (
                Array.isArray(saved) &&
                saved.every((item) => typeof item === "string")
            ) {
                setPacked(saved);
            }
        } catch {
            // Storage may be unavailable.
        }

        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;

        try {
            localStorage.setItem(
                STORE_KEY,
                JSON.stringify(packed)
            );
        } catch {
            // Continue working without persistence.
        }
    }, [packed, ready]);

    const list =
        LISTS.find((item) => item.id === active) ?? LISTS[0];

    const groups = useMemo(
        () => [
            {
                id: "trip",
                name: `${list.name} essentials`,
                description: "Everything for your experience",
                icon: Luggage,
                items: list.items.map((item) => ({
                    key: `${list.id}:${item}`,
                    item,
                })),
            },
            {
                id: "every-trip",
                name: "Every journey",
                description: "The essentials you should never leave behind",
                icon: ShieldCheck,
                items: ESSENTIALS.map((item) => ({
                    key: `all:${item}`,
                    item,
                })),
            },
        ],
        [list]
    );

    const keys = groups.flatMap((group) =>
        group.items.map((item) => item.key)
    );

    const done = keys.filter((key) =>
        packed.includes(key)
    ).length;

    const total = keys.length;
    const progress = total ? Math.round((done / total) * 100) : 0;

    const toggle = (key: string) => {
        setPacked((current) =>
            current.includes(key)
                ? current.filter((item) => item !== key)
                : [...current, key]
        );
    };

    const clearCurrent = () => {
        setPacked((current) =>
            current.filter((key) => !keys.includes(key))
        );
    };

    return (
        <div className={`${SHELL} pt-12 sm:pt-16`}>

            {/* Introductory heading */}
            <div className="mx-auto mb-10 max-w-3xl text-center">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                        <Sparkles className="h-3.5 w-3.5" />
                        Travel preparation
                    </span>

                    <h2 className={`${DISPLAY} mt-5 text-4xl tracking-tight sm:text-5xl`}>
                        Pack well.
                        <span className="block text-accent">
                            Travel beautifully.
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                        Thoughtfully prepare for your next African
                        adventure. Choose your experience and keep
                        every essential within reach.
                    </p>
                </motion.div>
            </div>

            {/* Experience selector */}
            <section aria-label="Choose your trip">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            Your experience
                        </p>
                        <p className="mt-1 text-sm text-foreground">
                            Select a packing guide
                        </p>
                    </div>

                    <ClipboardList className="h-5 w-5 text-accent" />
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 print:hidden">
                    {LISTS.map((option) => {
                        const selected = option.id === active;

                        return (
                            <button
                                key={option.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setActive(option.id)}
                                className={`
                                    group relative flex min-h-[145px]
                                    flex-col items-center justify-center
                                    overflow-hidden rounded-t-[48%]
                                    rounded-b-xl border px-3 py-6
                                    text-center transition-all duration-500
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-accent
                                    focus-visible:ring-offset-2
                                    ${selected
                                    ? "border-accent bg-accent text-accent-foreground shadow-lg shadow-accent/15"
                                    : "border-border bg-card hover:-translate-y-1 hover:border-accent/50 hover:bg-accent/5"
                                }
                                `}
                            >
                                <span className={`mb-3 text-[10px] tracking-[0.2em] ${selected ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                                    {option.number}
                                </span>

                                <span className="font-display text-base font-medium leading-tight sm:text-lg">
                                    {option.name}
                                </span>

                                <span className={`mt-2 text-[10px] ${selected ? "text-accent-foreground/75" : "text-muted-foreground"}`}>
                                    {option.subtitle}
                                </span>

                                <span className={`mt-4 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${selected ? "border-accent-foreground/40 bg-accent-foreground/15" : "border-accent/30 group-hover:border-accent"}`}>
                                    {selected ? (
                                        <Check className="h-3.5 w-3.5" />
                                    ) : (
                                        <ArrowRight className="h-3.5 w-3.5 text-accent" />
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>

            {/* Progress dashboard */}
            <section className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <CheckCheck className="h-4 w-4 text-accent" />
                                Packing progress
                            </div>

                            <p className="mt-2 text-sm text-muted-foreground">
                                {done === total
                                    ? "Wonderful. Your packing checklist is complete!"
                                    : "One step closer to a stress-free adventure."}
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="font-display text-3xl font-semibold tabular-nums text-accent">
                                {progress}%
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {done} of {total} packed
                            </p>
                        </div>
                    </div>

                    <div
                        className="mt-6 h-2 overflow-hidden rounded-full bg-muted"
                        role="progressbar"
                        aria-label="Packing progress"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <motion.div
                            className="h-full rounded-full bg-accent"
                            initial={false}
                            animate={{ width: `${progress}%` }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.6,
                                ease: "easeOut",
                            }}
                        />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-muted-foreground">
                            {total - done} items remaining
                        </p>

                        <div className="flex flex-wrap gap-2 print:hidden">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={clearCurrent}
                                disabled={done === 0}
                                className="gap-2"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                Reset
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => window.print()}
                                className="gap-2"
                            >
                                <Printer className="h-3.5 w-3.5" />
                                Print checklist
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Selected trip information */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={list.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="mt-9"
                >
                    <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-accent/[0.045] p-5 sm:p-6">
                        <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border border-accent/10" />

                        <div className="relative flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                <Sparkles className="h-5 w-5" />
                            </div>

                            <div>
                                <p className="font-display text-lg font-medium">
                                    A little preparation goes a long way.
                                </p>
                                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                    {list.note}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Checklist groups */}
                    <div className="mt-8 grid gap-6 lg:grid-cols-2">
                        {groups.map((group, groupIndex) => {
                            const Icon = group.icon;

                            const groupDone = group.items.filter(
                                (item) => packed.includes(item.key)
                            ).length;

                            return (
                                <section
                                    key={group.id}
                                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-md"
                                >
                                    <div className="border-b border-border bg-muted/25 p-5 sm:p-6">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                                                    <Icon className="h-5 w-5" />
                                                </div>

                                                <div>
                                                    <h3 className={`${DISPLAY} text-xl tracking-tight`}>
                                                        {group.name}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        {group.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="shrink-0 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium tabular-nums text-accent">
                                                {groupDone}/{group.items.length}
                                            </span>
                                        </div>

                                        <div className="mt-5 h-1 overflow-hidden rounded-full bg-muted">
                                            <motion.div
                                                className="h-full rounded-full bg-accent"
                                                initial={false}
                                                animate={{
                                                    width: `${(groupDone / group.items.length) * 100}%`,
                                                }}
                                                transition={{ duration: 0.4 }}
                                            />
                                        </div>
                                    </div>

                                    <ul className="divide-y divide-border px-5 sm:px-6">
                                        {group.items.map(({ key, item }, index) => {
                                            const checked = packed.includes(key);

                                            return (
                                                <li key={key}>
                                                    <label className="group flex cursor-pointer items-center gap-3 py-4">
                                                        <input
                                                            type="checkbox"
                                                            checked={checked}
                                                            onChange={() => toggle(key)}
                                                            className="peer sr-only"
                                                        />

                                                        <span
                                                            aria-hidden="true"
                                                            className={`
                                                                flex h-5 w-5 shrink-0
                                                                items-center justify-center
                                                                rounded-md border
                                                                transition-all duration-200
                                                                peer-focus-visible:ring-2
                                                                peer-focus-visible:ring-accent
                                                                peer-focus-visible:ring-offset-2
                                                                ${checked
                                                                ? "border-accent bg-accent text-accent-foreground"
                                                                : "border-border bg-background group-hover:border-accent"
                                                            }
                                                            `}
                                                        >
                                                            {checked && (
                                                                <Check className="h-3.5 w-3.5" />
                                                            )}
                                                        </span>

                                                        <span
                                                            className={`
                                                                flex-1 text-sm leading-6
                                                                transition-colors duration-200
                                                                ${checked
                                                                ? "text-muted-foreground line-through decoration-accent/50"
                                                                : "text-foreground group-hover:text-accent"
                                                            }
                                                            `}
                                                        >
                                                            {item}
                                                        </span>

                                                        <span className="text-[10px] tabular-nums text-muted-foreground/50">
                                                            {String(index + 1).padStart(2, "0")}
                                                        </span>
                                                    </label>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </section>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Travel advice */}
            <div className="mt-8 rounded-2xl border border-border bg-card/60 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />

                    <div>
                        <h3 className="font-display text-lg">
                            A few things to remember
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-muted-foreground">
                            Leave plastic carrier bags and camouflage
                            clothing at home: several East African
                            countries restrict them. Drones need
                            permission in advance.
                        </p>
                    </div>
                </div>
            </div>

            {/* Print-only heading */}
            <div className="hidden print:block">
                <h2 className="text-2xl font-bold">
                    {list.name} Packing Checklist
                </h2>
                <p className="mt-2 text-sm">
                    {done} of {total} items packed
                </p>
            </div>
        </div>
    );
}
