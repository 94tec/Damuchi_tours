"use client";

import { useEffect, useState } from "react";

import { DISPLAY, SHELL } from "@/components/marketing/marketing-page";

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

// B = best, F = fair, R = rainy. One letter per month, January first.
const REGIONS = [
    {
        name: "Kenya safari",
        months: "BBFRRBBBBBFF",
        note: {
            B: "Dry weather and shorter grass make wildlife easier to find.",
            F: "Some rain, greener parks and fewer visitors.",
            R: "The long rains. Some tracks and camps may close.",
        },
    },
    {
        name: "Tanzania safari",
        months: "BBBRRBBBBBFF",
        note: {
            B: "Strong game viewing in the Serengeti.",
            F: "Short rains, greener plains and fewer visitors.",
            R: "The long rains. Expect muddy tracks.",
        },
    },
    {
        name: "Gorilla trekking",
        months: "BBRRRBBBBRRB",
        note: {
            B: "Drier forest trails in Uganda and Rwanda. Permits go early.",
            F: "Possible, with mixed weather.",
            R: "Steeper going on muddy trails, with fewer trekkers.",
        },
    },
    {
        name: "Kenya coast",
        months: "BBFRRFFFFBBB",
        note: {
            B: "Warm days and good conditions for the beach and snorkelling.",
            F: "Pleasant, with a chance of showers.",
            R: "The wettest weeks on the coast.",
        },
    },
] as const;

type Rating = "B" | "F" | "R";

const LABEL: Record<Rating, string> = { B: "Best", F: "Fair", R: "Rainy" };

// Height as well as colour carries the rating, so it reads without colour vision.
const BAR: Record<Rating, string> = {
    B: "h-7 bg-accent",
    F: "h-4 bg-accent/40",
    R: "h-1.5 bg-foreground/25",
};

function migration(month: number) {
    if (month <= 2) return "The Great Migration herds are usually calving in the southern Serengeti.";
    if (month <= 5) return "The herds are usually moving north and west through the Serengeti.";
    if (month <= 8) return "River crossings usually happen in the northern Serengeti and the Maasai Mara.";
    if (month === 9) return "Many herds are usually still around the Mara before turning south.";
    return "The herds are usually heading back south through the Serengeti.";
}

export function SeasonPlanner() {
    const [selected, setSelected] = useState(0);

    useEffect(() => {
        const current = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Nairobi", month: "numeric" })
            .format(new Date());
        setSelected(Number(current) - 1);
    }, []);

    return (
        <>
            <section aria-labelledby="month-heading" className={`${SHELL} py-20 sm:py-28`}>
                <h2 id="month-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                    When are you travelling?
                </h2>

                <div role="group" aria-label="Month of travel" className="mt-10 grid grid-cols-6 gap-2 lg:grid-cols-12">
                    {MONTHS.map((month, i) => (
                        <button
                            key={month}
                            type="button"
                            aria-pressed={selected === i}
                            aria-label={month}
                            onClick={() => setSelected(i)}
                            className="h-16 rounded-b-md rounded-t-full border border-foreground/20 pt-3 text-sm font-semibold transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-pressed:border-forest-950 aria-pressed:bg-forest-950 aria-pressed:text-[#F5F1E8] dark:aria-pressed:border-accent sm:h-20"
                        >
                            {month.slice(0, 3)}
                        </button>
                    ))}
                </div>

                <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20" aria-live="polite">
                    <div>
                        <h3 className={`${DISPLAY} text-5xl tracking-tight sm:text-6xl`}>{MONTHS[selected]}</h3>
                        <p className="mt-5 max-w-md leading-8 text-muted-foreground">{migration(selected)}</p>
                    </div>
                    <ul className="border-t border-foreground/15">
                        {REGIONS.map((region) => {
                            const rating = region.months[selected] as Rating;
                            return (
                                <li key={region.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-foreground/15 py-6">
                                    <h4 className={`${DISPLAY} text-2xl`}>{region.name}</h4>
                                    <span
                                        className={`rounded-full px-4 py-1 text-sm font-semibold ${
                                            rating === "B" ? "bg-accent text-forest-950" : "border border-foreground/25"
                                        }`}
                                    >
                                        {LABEL[rating]}
                                    </span>
                                    <p className="col-span-2 leading-7 text-muted-foreground">{region.note[rating]}</p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <section aria-labelledby="year-heading" className="border-y border-foreground/10 bg-card/40">
                <div className={`${SHELL} py-20 sm:py-28`}>
                    <h2 id="year-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        The year at a glance
                    </h2>

                    <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                        {(["B", "F", "R"] as const).map((rating) => (
                            <li key={rating} className="flex items-end gap-2">
                                <span aria-hidden="true" className={`w-4 rounded-t-full ${BAR[rating]}`} />
                                {LABEL[rating]}
                            </li>
                        ))}
                    </ul>

                    <div className="relative mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Seasons by month, scrollable">
                        <table className="w-full min-w-[640px] table-fixed border-collapse">
                            <thead>
                            <tr>
                                <th scope="col" className="sticky left-0 w-28 bg-background sm:w-48">
                                    <span className="sr-only">Trip</span>
                                </th>
                                {MONTHS.map((month, i) => (
                                    <th
                                        key={month}
                                        scope="col"
                                        className={`rounded-t-full pb-3 pt-4 text-sm font-medium ${selected === i ? "bg-foreground/[0.07]" : "text-muted-foreground"}`}
                                    >
                                        <abbr title={month} className="no-underline">{month.slice(0, 3)}</abbr>
                                    </th>
                                ))}
                            </tr>
                            </thead>
                            <tbody>
                            {REGIONS.map((region) => (
                                <tr key={region.name} className="border-t border-foreground/15">
                                    <th scope="row" className="sticky left-0 bg-background py-5 pr-3 text-left text-sm font-semibold sm:text-base">
                                        {region.name}
                                    </th>
                                    {MONTHS.map((month, i) => {
                                        const rating = region.months[i] as Rating;
                                        return (
                                            <td key={month} className={`h-16 px-1 pb-4 align-bottom ${selected === i ? "bg-foreground/[0.07]" : ""}`}>
                                                <span aria-hidden="true" className={`block w-full rounded-t-full ${BAR[rating]}`} />
                                                <span className="sr-only">{LABEL[rating]}</span>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
                        This is a general guide. Rains and herd movements shift from year to year,
                        so ask us about your dates before you book flights.
                    </p>
                </div>
            </section>
        </>
    );
}