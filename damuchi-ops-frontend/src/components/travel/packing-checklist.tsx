"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";

import { DISPLAY, SHELL } from "@/components/marketing/marketing-page";
import { Button } from "@/components/ui/button";

const LISTS = [
    {
        id: "safari",
        name: "Safari",
        note: "Bush flights often limit bags to about 15 kg in a soft holdall. Check your ticket.",
        items: ["Neutral-coloured shirts and trousers", "Warm layer for early game drives", "Sun hat and sunscreen", "Sunglasses", "Binoculars", "Closed walking shoes", "Camera, spare batteries and memory cards", "Dust-proof cloth bag for electronics", "Insect repellent"],
    },
    {
        id: "gorilla",
        name: "Gorilla trekking",
        note: "Trekkers must be 15 or older. Stay back if you are ill, wear a mask and keep the distance your ranger sets.",
        items: ["Broken-in waterproof boots", "Gaiters or long thick socks", "Long trousers and long sleeves", "Waterproof jacket", "Gardening gloves for gripping plants", "Face mask", "Water and energy snacks", "Small daypack a porter can carry", "Gorilla permit and passport"],
    },
    {
        id: "beach",
        name: "Beach",
        note: "Cover up away from the beach, especially in Stone Town and coastal villages.",
        items: ["Swimwear", "Light cover-up for town", "Reef-safe sunscreen", "Sandals and reef shoes", "Dry bag for boat trips", "Sun hat", "Insect repellent"],
    },
    {
        id: "mountain",
        name: "Mountain",
        note: "Summit nights are far below freezing. Confirm with us what can be hired.",
        items: ["Broken-in mountain boots", "Base, fleece and insulated layers", "Waterproof jacket and trousers", "Warm hat and gloves", "Sleeping bag rated for freezing nights", "Head torch with spare batteries", "Trekking poles", "Water bottles or bladder", "Altitude medicine, if your doctor advises it"],
    },
];

const ESSENTIALS = ["Passport, visa or eTA and insurance certificates", "Yellow fever certificate, if your route needs it", "Prescription medicines in hand luggage", "Plug adaptor", "Power bank"];

const STORE_KEY = "kivana-packing";

export function PackingChecklist() {
    const [active, setActive] = useState(LISTS[0].id);
    const [packed, setPacked] = useState<string[]>([]);
    const [ready, setReady] = useState(false);

    // Ticks are a convenience for this browser only; storage may be unavailable.
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "[]");
            if (Array.isArray(saved)) setPacked(saved);
        } catch {}
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;
        try {
            localStorage.setItem(STORE_KEY, JSON.stringify(packed));
        } catch {}
    }, [packed, ready]);

    const list = LISTS.find((l) => l.id === active) ?? LISTS[0];
    const groups = [
        { name: list.name, items: list.items.map((item) => ({ key: `${list.id}:${item}`, item })) },
        { name: "Every trip", items: ESSENTIALS.map((item) => ({ key: `all:${item}`, item })) },
    ];
    const keys = groups.flatMap((g) => g.items.map((i) => i.key));
    const done = keys.filter((key) => packed.includes(key)).length;

    const toggle = (key: string) =>
        setPacked((current) => (current.includes(key) ? current.filter((k) => k !== key) : [...current, key]));

    return (
        <div className={`${SHELL} pt-12 sm:pt-16`}>
            <div role="group" aria-label="Type of trip" className="grid grid-cols-2 gap-3 sm:grid-cols-4 print:hidden">
                {LISTS.map((option) => (
                    <button
                        key={option.id}
                        type="button"
                        aria-pressed={option.id === active}
                        onClick={() => setActive(option.id)}
                        className="rounded-b-xl rounded-t-[999px] border border-accent/40 px-4 pb-4 pt-8 font-medium transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 motion-reduce:transition-none"
                    >
                        {option.name}
                    </button>
                ))}
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                    <p className="leading-7 text-muted-foreground">{list.note}</p>
                    <p className="mt-2 text-sm font-semibold" aria-live="polite">{done} of {keys.length} packed</p>
                </div>
                <div className="flex gap-2 print:hidden">
                    <Button type="button" variant="ghost" onClick={() => setPacked((c) => c.filter((k) => !keys.includes(k)))} disabled={done === 0}>
                        Clear ticks
                    </Button>
                    <Button type="button" variant="outline" onClick={() => window.print()} className="gap-2">
                        <Printer className="h-4 w-4" aria-hidden="true" />
                        Print list
                    </Button>
                </div>
            </div>

            <div className="mt-8 grid gap-10 md:grid-cols-2">
                {groups.map((group) => (
                    <section key={group.name}>
                        <h2 className={`${DISPLAY} text-3xl tracking-tight`}>{group.name}</h2>
                        <ul className="mt-4 border-t border-border">
                            {group.items.map(({ key, item }) => (
                                <li key={key} className="border-b border-border">
                                    <label className="flex min-h-12 cursor-pointer items-center gap-3 py-3">
                                        <input type="checkbox" checked={packed.includes(key)} onChange={() => toggle(key)} className="h-5 w-5 shrink-0 accent-[#C9742F]" />
                                        <span className={packed.includes(key) ? "text-muted-foreground line-through" : ""}>{item}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>

            <p className="mt-8 max-w-2xl text-sm leading-6 text-muted-foreground">
                Leave plastic carrier bags and camouflage clothing at home: several East African countries restrict them.
                Drones need permission in advance.
            </p>
        </div>
    );
}