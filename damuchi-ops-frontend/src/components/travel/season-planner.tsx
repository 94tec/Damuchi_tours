
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
    ArrowUpRight,
    CalendarDays,
    Check,
    CloudRain,
    Compass,
    MapPin,
    Sparkles,
    Sun,
} from "lucide-react";

import { DISPLAY, SHELL } from "@/components/marketing/marketing-page";

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

const REGIONS = [
    {
        name: "Kenya safari",
        subtitle: "Wildlife encounters",
        icon: "safari",
        months: "BBFRRBBBBBFF",
        note: {
            B: "Dry weather and shorter grass make wildlife easier to find.",
            F: "Some rain, greener parks and fewer visitors.",
            R: "The long rains. Some tracks and camps may close.",
        },
    },
    {
        name: "Tanzania safari",
        subtitle: "Serengeti adventures",
        icon: "safari",
        months: "BBBRRBBBBBFF",
        note: {
            B: "Strong game viewing in the Serengeti.",
            F: "Short rains, greener plains and fewer visitors.",
            R: "The long rains. Expect muddy tracks.",
        },
    },
    {
        name: "Gorilla trekking",
        subtitle: "Rainforest discovery",
        icon: "forest",
        months: "BBRRRBBBBRRB",
        note: {
            B: "Drier forest trails in Uganda and Rwanda. Permits go early.",
            F: "Possible, with mixed weather.",
            R: "Steeper going on muddy trails, with fewer trekkers.",
        },
    },
    {
        name: "Kenya coast",
        subtitle: "Indian Ocean escapes",
        icon: "coast",
        months: "BBFRRFFFFBBB",
        note: {
            B: "Warm days and good conditions for the beach and snorkelling.",
            F: "Pleasant, with a chance of showers.",
            R: "The wettest weeks on the coast.",
        },
    },
] as const;

type Rating = "B" | "F" | "R";

const LABEL: Record<Rating, string> = {
    B: "Best",
    F: "Fair",
    R: "Rainy",
};

const BAR: Record<Rating, string> = {
    B: "h-8 bg-accent",
    F: "h-5 bg-accent/45",
    R: "h-2 bg-foreground/25",
};

const RATING_STYLE: Record<Rating, string> = {
    B: "border-accent/30 bg-accent/10 text-accent",
    F: "border-foreground/15 bg-muted text-foreground",
    R: "border-foreground/15 bg-muted/50 text-muted-foreground",
};

function migration(month: number) {
    if (month <= 2)
        return "The Great Migration herds are usually calving in the southern Serengeti.";

    if (month <= 5)
        return "The herds are usually moving north and west through the Serengeti.";

    if (month <= 8)
        return "River crossings usually happen in the northern Serengeti and the Maasai Mara.";

    if (month === 9)
        return "Many herds are usually still around the Mara before turning south.";

    return "The herds are usually heading back south through the Serengeti.";
}

function getNairobiMonth() {
    return Number(
        new Intl.DateTimeFormat("en-US", {
            timeZone: "Africa/Nairobi",
            month: "numeric",
        }).format(new Date())
    ) - 1;
}

export function SeasonPlanner() {
    const reduceMotion = useReducedMotion();

    const [selected, setSelected] = useState(0);
    const [currentMonth, setCurrentMonth] = useState(0);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const month = getNairobiMonth();

        setSelected(month);
        setCurrentMonth(month);
        setInitialized(true);
    }, []);

    const bestCount = REGIONS.filter(
        (region) => region.months[selected] === "B"
    ).length;

    const fairCount = REGIONS.filter(
        (region) => region.months[selected] === "F"
    ).length;

    const rainyCount = REGIONS.filter(
        (region) => region.months[selected] === "R"
    ).length;

    return (
        <>
            {/* MAIN SEASON PLANNER */}
            <section
                aria-labelledby="month-heading"
                className={`${SHELL} py-16 sm:py-24 lg:py-28`}
            >
                {/* Editorial introduction */}
                <div className="max-w-3xl">
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                            <CalendarDays className="h-3.5 w-3.5" />
                            The African travel calendar
                        </span>

                        <h2
                            id="month-heading"
                            className={`${DISPLAY} mt-6 text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl`}
                        >
                            Every season has
                            <span className="block text-accent">
                                its own story.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                            Discover the best time to explore Africa.
                            Find the right season for wildlife, mountain
                            adventures, gorilla trekking and coastal escapes.
                        </p>
                    </motion.div>
                </div>

                {/* Month selector */}
                <div className="mt-12 sm:mt-16">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                Explore the calendar
                            </p>
                            <p className="mt-1 font-display text-xl">
                                When are you travelling?
                            </p>
                        </div>

                        <span className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="h-2 w-2 rounded-full bg-accent" />
                            {initialized ? "Current month highlighted" : "Loading calendar"}
                        </span>
                    </div>

                    <div
                        role="group"
                        aria-label="Month of travel"
                        className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-12 lg:gap-2"
                    >
                        {MONTHS.map((month, index) => {
                            const active = selected === index;
                            const isCurrent = currentMonth === index;

                            return (
                                <button
                                    key={month}
                                    type="button"
                                    aria-pressed={active}
                                    aria-label={`${month}${isCurrent ? ", current month" : ""}`}
                                    onClick={() => setSelected(index)}
                                    className={`
                                        group relative flex min-h-[100px]
                                        flex-col items-center justify-center
                                        overflow-hidden rounded-t-[48%]
                                        rounded-b-xl border px-2 py-4
                                        transition-all duration-500
                                        hover:-translate-y-1
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-accent
                                        focus-visible:ring-offset-2
                                        ${active
                                        ? "border-accent bg-accent text-accent-foreground shadow-lg shadow-accent/15"
                                        : "border-border bg-card text-foreground hover:border-accent/50 hover:bg-accent/5"
                                    }
                                    `}
                                >
                                    <span className={`text-[9px] tracking-[0.15em] ${active ? "text-accent-foreground/65" : "text-muted-foreground"}`}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="mt-2 font-display text-base font-medium sm:text-lg">
                                        {month.slice(0, 3)}
                                    </span>

                                    <span className="mt-2 flex h-4 items-center justify-center">
                                        {active ? (
                                            <Check className="h-3.5 w-3.5" />
                                        ) : isCurrent ? (
                                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                        ) : null}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Selected month and destination cards */}
                <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12">
                    {/* Month editorial panel */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selected}
                            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.3 }}
                            className="relative overflow-hidden rounded-2xl border border-accent/20 bg-card p-6 sm:p-8"
                        >
                            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-accent/10" />
                            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-accent/10" />

                            <div className="relative">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                        Your travel month
                                    </span>

                                    <Compass className="h-5 w-5 text-accent" />
                                </div>

                                <p className={`${DISPLAY} mt-8 text-5xl tracking-tight sm:text-6xl`}>
                                    {MONTHS[selected]}
                                </p>

                                <div className="mt-5 h-px w-14 bg-accent" />

                                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                                    {migration(selected)}
                                </p>

                                <div className="mt-8 grid grid-cols-3 gap-2 border-t border-border pt-6">
                                    <div>
                                        <p className="font-display text-2xl text-accent">
                                            {bestCount}
                                        </p>
                                        <p className="mt-1 text-[10px] text-muted-foreground">
                                            Best
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-display text-2xl">
                                            {fairCount}
                                        </p>
                                        <p className="mt-1 text-[10px] text-muted-foreground">
                                            Fair
                                        </p>
                                    </div>

                                    <div>
                                        <p className="font-display text-2xl text-muted-foreground">
                                            {rainyCount}
                                        </p>
                                        <p className="mt-1 text-[10px] text-muted-foreground">
                                            Rainy
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Destination recommendations */}
                    <div>
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                    Seasonal outlook
                                </p>
                                <p className="mt-1 font-display text-xl">
                                    Where to go
                                </p>
                            </div>

                            <MapPin className="h-5 w-5 text-accent" />
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selected}
                                initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-3"
                                aria-live="polite"
                            >
                                {REGIONS.map((region, index) => {
                                    const rating = region.months[selected] as Rating;

                                    return (
                                        <motion.article
                                            key={region.name}
                                            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.35,
                                                delay: reduceMotion ? 0 : index * 0.06,
                                            }}
                                            className="group rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-accent/40 hover:shadow-md sm:p-5"
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div>
                                                    <h3 className={`${DISPLAY} text-xl tracking-tight sm:text-2xl`}>
                                                        {region.name}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        {region.subtitle}
                                                    </p>
                                                </div>

                                                <span className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold ${RATING_STYLE[rating]}`}>
                                                    {LABEL[rating]}
                                                </span>
                                            </div>

                                            <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                                {region.note[rating]}
                                            </p>

                                            <div className="mt-4 flex items-center gap-2">
                                                {rating === "B" ? (
                                                    <Sun className="h-3.5 w-3.5 text-accent" />
                                                ) : rating === "F" ? (
                                                    <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
                                                ) : (
                                                    <CloudRain className="h-3.5 w-3.5 text-muted-foreground" />
                                                )}

                                                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                                    {rating === "B"
                                                        ? "Recommended season"
                                                        : rating === "F"
                                                            ? "Good with flexibility"
                                                            : "Plan with care"}
                                                </span>
                                            </div>
                                        </motion.article>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* ANNUAL SEASON OVERVIEW */}
            <section
                aria-labelledby="year-heading"
                className="border-y border-border bg-card/40"
            >
                <div className={`${SHELL} py-16 sm:py-24 lg:py-28`}>
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                                Plan ahead
                            </span>

                            <h2
                                id="year-heading"
                                className={`${DISPLAY} mt-3 text-3xl tracking-tight sm:text-4xl`}
                            >
                                The year at a glance.
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                Compare seasonal conditions across our
                                featured African destinations.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs text-muted-foreground">
                            <CalendarDays className="h-4 w-4 text-accent" />
                            12 months · 4 experiences
                        </div>
                    </div>

                    {/* Legend */}
                    <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-xs">
                        {(["B", "F", "R"] as const).map((rating) => (
                            <li key={rating} className="flex items-center gap-2">
                                <span
                                    aria-hidden="true"
                                    className={`w-3 rounded-t-full ${BAR[rating]}`}
                                />
                                <span className="text-muted-foreground">
                                    {LABEL[rating]}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {/* Scrollable comparison table */}
                    <div
                        className="relative mt-9 overflow-x-auto rounded-2xl border border-border bg-background"
                        tabIndex={0}
                        role="region"
                        aria-label="Seasonal comparison by month. Scroll horizontally to see all months."
                    >
                        <table className="w-full min-w-[760px] table-fixed border-collapse">
                            <thead>
                            <tr className="border-b border-border">
                                <th
                                    scope="col"
                                    className="sticky left-0 z-10 w-36 bg-card px-4 py-5 text-left sm:w-48"
                                >
                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                            Destination
                                        </span>
                                </th>

                                {MONTHS.map((month, index) => (
                                    <th
                                        key={month}
                                        scope="col"
                                        className={`px-1 py-5 text-center transition-colors ${
                                            selected === index
                                                ? "bg-accent/10 text-accent"
                                                : "text-muted-foreground"
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setSelected(index)}
                                            aria-label={`View ${month}`}
                                            aria-pressed={selected === index}
                                            className="rounded-md px-1 py-1 text-[10px] font-semibold transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-xs"
                                        >
                                            {month.slice(0, 3)}
                                        </button>
                                    </th>
                                ))}
                            </tr>
                            </thead>

                            <tbody>
                            {REGIONS.map((region) => (
                                <tr
                                    key={region.name}
                                    className="border-b border-border last:border-0"
                                >
                                    <th
                                        scope="row"
                                        className="sticky left-0 z-10 bg-card px-4 py-6 text-left"
                                    >
                                            <span className={`${DISPLAY} text-sm font-medium leading-snug sm:text-base`}>
                                                {region.name}
                                            </span>
                                    </th>

                                    {MONTHS.map((month, index) => {
                                        const rating = region.months[index] as Rating;

                                        return (
                                            <td
                                                key={month}
                                                className={`px-1 py-5 align-middle ${
                                                    selected === index
                                                        ? "bg-accent/[0.07]"
                                                        : ""
                                                }`}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setSelected(index)}
                                                    aria-label={`${region.name}, ${month}: ${LABEL[rating]}`}
                                                    className="flex h-10 w-full items-center justify-center rounded-md transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                                >
                                                        <span
                                                            aria-hidden="true"
                                                            className={`block w-3 rounded-t-full transition-all duration-300 ${BAR[rating]} ${
                                                                selected === index
                                                                    ? "ring-1 ring-accent/40"
                                                                    : ""
                                                            }`}
                                                        />
                                                </button>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Disclaimer */}
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-background/60 p-5">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />

                        <p className="max-w-3xl text-xs leading-6 text-muted-foreground sm:text-sm">
                            This is a general guide. Rains and herd
                            movements shift from year to year, so ask
                            us about your dates before you book flights.
                        </p>
                    </div>

                    {/* Planning CTA */}
                    <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-accent/20 bg-accent/[0.045] p-6 sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <p className="font-display text-xl sm:text-2xl">
                                Found your perfect season?
                            </p>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                Let us help you plan an unforgettable African journey.
                            </p>
                        </div>

                        <a
                            href="/tours"
                            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                            Explore journeys
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
