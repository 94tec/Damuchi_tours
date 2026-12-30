
"use client";

import { useId } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const TILE_ARCH =
    "M1 139 V62 C1 34 22 14 50 2 C78 14 99 34 99 62 V139 Z";

const TILE_ARCH_INNER =
    "M5.5 134 V63 C5.5 40 25 20 50 9 C75 20 94.5 40 94.5 63 V134 Z";

type MoreCardItem = {
    href: string;
    title: string;
};

export function MoreCards({
                              items,
                          }: {
    items: MoreCardItem[];
}) {
    const reduceMotion = useReducedMotion();
    const gradientId = useId().replace(/:/g, "");

    return (
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-5 lg:gap-7">
            {items.map((item, index) => (
                <motion.li
                    key={item.href}
                    initial={
                        reduceMotion
                            ? false
                            : { opacity: 0, y: 24 }
                    }
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.2,
                    }}
                    transition={{
                        duration: 0.65,
                        delay: index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <Link
                        href={item.href}
                        aria-label={`Explore ${item.title}`}
                        className="
                            group relative isolate flex
                            min-h-[15rem] flex-col
                            items-center justify-end
                            overflow-hidden rounded-t-[48%]
                            px-3 pb-7 pt-20 text-center
                            outline-none
                            transition-transform duration-500
                            ease-[cubic-bezier(0.22,1,0.36,1)]
                            hover:-translate-y-2
                            focus-visible:ring-2
                            focus-visible:ring-accent
                            focus-visible:ring-offset-4
                            motion-reduce:transform-none
                            motion-reduce:transition-none
                            sm:min-h-[17rem]
                            sm:pb-9
                        "
                    >
                        {/* Architectural card background */}
                        <svg
                            viewBox="0 0 100 140"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="
                                pointer-events-none absolute
                                inset-0 -z-10 h-full w-full
                                text-accent
                            "
                        >
                            <defs>
                                <linearGradient
                                    id={`${gradientId}-${index}`}
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="currentColor"
                                        stopOpacity="0.015"
                                    />
                                    <stop
                                        offset="55%"
                                        stopColor="currentColor"
                                        stopOpacity="0.045"
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="currentColor"
                                        stopOpacity="0.15"
                                    />
                                </linearGradient>

                                <linearGradient
                                    id={`${gradientId}-hover-${index}`}
                                    x1="0"
                                    y1="0"
                                    x2="1"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="currentColor"
                                        stopOpacity="0.04"
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="currentColor"
                                        stopOpacity="0.23"
                                    />
                                </linearGradient>
                            </defs>

                            {/* Main architectural surface */}
                            <path
                                d={TILE_ARCH}
                                className="
                                    fill-card
                                    stroke-accent/25
                                    transition-all duration-500
                                    group-hover:stroke-accent/80
                                "
                                strokeWidth="0.7"
                                vectorEffect="non-scaling-stroke"
                            />

                            {/* Subtle base gradient */}
                            <path
                                d={TILE_ARCH}
                                fill={`url(#${gradientId}-${index})`}
                            />

                            {/* Hover illumination */}
                            <path
                                d={TILE_ARCH}
                                fill={`url(#${gradientId}-hover-${index})`}
                                className="
                                    opacity-0
                                    transition-opacity duration-700
                                    group-hover:opacity-100
                                "
                            />

                            {/* Fine inner architectural border */}
                            <path
                                d={TILE_ARCH_INNER}
                                fill="none"
                                stroke="currentColor"
                                strokeOpacity="0.15"
                                strokeWidth="0.65"
                                vectorEffect="non-scaling-stroke"
                                className="
                                    transition-all duration-500
                                    group-hover:stroke-accent
                                    group-hover:opacity-70
                                "
                            />
                        </svg>

                        {/* Editorial number */}
                        <span
                            className="
                                absolute left-1/2 top-[19%]
                                -translate-x-1/2
                                font-sans text-[10px]
                                font-medium tracking-[0.28em]
                                text-muted-foreground/65
                                transition-colors duration-500
                                group-hover:text-accent
                            "
                        >
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Decorative ornament */}
                        <span
                            aria-hidden="true"
                            className="
                                relative mb-4 h-2 w-2
                                rotate-45 bg-accent/75
                                transition-all duration-500
                                group-hover:rotate-[225deg]
                                group-hover:scale-125
                            "
                        />

                        {/* Card title */}
                        <span
                            className="
                                relative max-w-[15rem]
                                text-balance font-display
                                text-lg font-medium
                                leading-snug tracking-[-0.025em]
                                text-foreground
                                transition-all duration-500
                                group-hover:-translate-y-1
                                sm:text-xl lg:text-[1.4rem]
                            "
                        >
                            {item.title}
                        </span>

                        {/* Decorative separator */}
                        <span
                            aria-hidden="true"
                            className="
                                relative mt-4 h-px w-8
                                bg-accent/35
                                transition-all duration-500
                                group-hover:w-14
                                group-hover:bg-accent
                            "
                        />

                        {/* Explore action */}
                        <span
                            className="
                                relative mt-5 flex h-10 w-10
                                items-center justify-center
                                rounded-full border border-accent/35
                                bg-background/60 text-accent
                                backdrop-blur-sm
                                transition-all duration-500
                                group-hover:scale-110
                                group-hover:border-accent
                                group-hover:bg-accent
                                group-hover:text-accent-foreground
                                sm:h-11 sm:w-11
                            "
                        >
                            <ArrowUpRight
                                aria-hidden="true"
                                className="
                                    h-[17px] w-[17px]
                                    transition-transform duration-500
                                    group-hover:rotate-45
                                "
                            />
                        </span>

                        {/* Bottom decorative accent */}
                        <span
                            aria-hidden="true"
                            className="
                                pointer-events-none absolute
                                bottom-0 left-1/2 h-1
                                w-0 -translate-x-1/2
                                rounded-full bg-accent
                                transition-all duration-500
                                group-hover:w-1/3
                            "
                        />
                    </Link>
                </motion.li>
            ))}
        </ul>
    );
}
