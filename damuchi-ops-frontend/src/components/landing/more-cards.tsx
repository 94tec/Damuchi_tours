"use client";

import { useId } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Pointed arch, stretched to fit each tile; the stroke keeps its width.
const TILE_ARCH = "M1 139 V62 C1 34 22 14 50 2 C78 14 99 34 99 62 V139 Z";
const TILE_ARCH_INNER = "M6 134 V63 C6 39 25 21 50 10 C75 21 94 39 94 63 V134 Z";

export function MoreCards({ items }: { items: { href: string; title: string }[] }) {
    const reduceMotion = useReducedMotion();
    const gradientId = useId();

    return (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {items.map((item, index) => (
                <motion.li
                    key={item.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.6,
                        delay: (index % 4) * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <Link
                        href={item.href}
                        className="group relative flex h-full min-h-[13rem] flex-col items-center justify-end rounded-b-md px-5 pb-7 pt-16 text-center transition duration-500 ease-out hover:-translate-y-2 hover:drop-shadow-[0_18px_24px_rgba(0,0,0,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[15rem]"
                    >
                        <svg
                            viewBox="0 0 100 140"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full text-accent"
                        >
                            <defs>
                                <linearGradient id={`${gradientId}-${index}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.02" />
                                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.22" />
                                </linearGradient>
                            </defs>

                            {/* Card surface and outer frame */}
                            <path
                                d={TILE_ARCH}
                                vectorEffect="non-scaling-stroke"
                                className="fill-card stroke-accent/30 transition-colors duration-500 group-hover:stroke-accent"
                            />
                            {/* Gradient that fades in on hover */}
                            <path
                                d={TILE_ARCH}
                                fill={`url(#${gradientId}-${index})`}
                                className="opacity-40 transition-opacity duration-500 group-hover:opacity-100"
                            />
                            {/* Inner frame */}
                            <path
                                d={TILE_ARCH_INNER}
                                fill="none"
                                vectorEffect="non-scaling-stroke"
                                className="stroke-accent/15 transition-colors duration-500 group-hover:stroke-accent/50"
                            />
                        </svg>

                        <span
                            aria-hidden="true"
                            className="relative mb-3 h-1.5 w-1.5 rotate-45 bg-accent transition-transform duration-500 group-hover:rotate-[225deg] group-hover:scale-150"
                        />

                        <span className="relative text-balance font-display text-lg leading-snug sm:text-xl">
                            {item.title}
                        </span>

                        <span className="relative mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 text-accent transition-all duration-500 group-hover:w-14 group-hover:bg-accent group-hover:text-accent-foreground">
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </span>
                    </Link>
                </motion.li>
            ))}
        </ul>
    );
}