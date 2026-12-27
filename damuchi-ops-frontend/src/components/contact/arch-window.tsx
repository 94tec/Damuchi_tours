"use client";

import { useEffect, useState } from "react";

const ZONE = "Africa/Nairobi";

/** Current hour (as a decimal) and clock label in Kenya, whatever the visitor's own zone. */
function readKenyaTime() {
    const label = new Intl.DateTimeFormat("en-GB", {
        timeZone: ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).format(new Date());
    const [h, m] = label.split(":").map(Number);
    return { label, hour: h + m / 60 };
}

/** Sky colours, top to horizon. Kenya sits on the equator: sunrise ~06:30, sunset ~18:40 all year. */
function skyFor(hour: number) {
    if (hour < 5.75 || hour >= 19.25) return { top: "#06141A", low: "#1B3A45", night: true };
    if (hour < 7.5) return { top: "#3C5A68", low: "#E7A66B", night: false };
    if (hour >= 17.25) return { top: "#4A4A63", low: "#E08A4B", night: false };
    return { top: "#5C8C93", low: "#E9DDBF", night: false };
}

/** Position of the sun (day) or moon (night) on an arc across the window. */
function orbit(hour: number, night: boolean) {
    const progress = night ? ((hour - 18.75 + 24) % 24) / 11.75 : (hour - 6.5) / 12.25;
    const p = Math.min(Math.max(progress, 0.04), 0.96);
    return { x: 70 + p * 260, y: 330 - Math.sin(p * Math.PI) * 205 };
}

// Pointed coastal arch: straight jambs, two arcs meeting at the apex.
const ARCH = "M40 520 V210 C40 120 118 58 200 24 C282 58 360 120 360 210 V520 Z";

export function ArchWindow() {
    const [time, setTime] = useState<{ label: string; hour: number } | null>(null);

    useEffect(() => {
        setTime(readKenyaTime());
        const timer = window.setInterval(() => setTime(readKenyaTime()), 30_000);
        return () => window.clearInterval(timer);
    }, []);

    // Mid-morning until mounted, so server and client markup match.
    const hour = time?.hour ?? 9;
    const sky = skyFor(hour);
    const body = orbit(hour, sky.night);

    return (
        <figure className="mx-auto w-full max-w-[360px] lg:max-w-[420px]">
            <svg viewBox="0 0 400 540" className="h-auto w-full" aria-hidden="true">
                <defs>
                    <clipPath id="arch-clip">
                        <path d={ARCH} />
                    </clipPath>
                    <linearGradient id="arch-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0.05" stopColor={sky.top} />
                        <stop offset="0.72" stopColor={sky.low} />
                    </linearGradient>
                </defs>

                {/* Stepped reveals, like a carved doorway */}
                <g fill="none" stroke="#C9742F">
                    <path d={ARCH} strokeOpacity="0.9" strokeWidth="1.5" />
                    <path d={ARCH} strokeOpacity="0.45" transform="translate(200 272) scale(1.065 1.045) translate(-200 -272)" />
                    <path d={ARCH} strokeOpacity="0.2" transform="translate(200 272) scale(1.13 1.09) translate(-200 -272)" />
                </g>

                <g clipPath="url(#arch-clip)">
                    <rect width="400" height="540" fill="url(#arch-sky)" />

                    {sky.night &&
                        [[92, 190], [138, 118], [236, 96], [296, 176], [318, 262], [112, 280], [206, 214]].map(
                            ([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#F5F1E8" opacity="0.75" />,
                        )}

                    <g
                        className="motion-safe:transition-transform motion-safe:duration-[1600ms] motion-safe:ease-out"
                        style={{ transform: `translate(${body.x}px, ${body.y}px)` }}
                    >
                        <circle r="46" fill={sky.night ? "#F5F1E8" : "#FFE3B0"} opacity="0.12" />
                        <circle r="24" fill={sky.night ? "#EDE8DA" : "#FFE9C2"} />
                    </g>

                    {/* Far hills, nearer ridge, then the coast */}
                    <path d="M0 372 C70 330 120 352 176 338 C238 322 300 356 400 328 V540 H0Z" fill="#3D5A4C" opacity="0.85" />
                    <path d="M0 408 C84 382 150 414 224 396 C296 378 344 398 400 388 V540 H0Z" fill="#1A3A2A" />
                    <rect y="438" width="400" height="102" fill="#0F3329" />
                    <g stroke="#F5F1E8" strokeLinecap="round" strokeOpacity="0.28">
                        <path d="M128 454 H272 M156 468 H244 M104 484 H190 M222 484 H296 M168 502 H232" />
                    </g>
                </g>

                {/* Threshold */}
                <path d="M16 520 H384 M0 534 H400" stroke="#C9742F" strokeOpacity="0.55" />
            </svg>

            <figcaption className="mt-5 min-h-[1.5rem] text-center text-sm text-[#F5F1E8]/70">
                {time && (
                    <>
                        It is <time className="font-medium tabular-nums text-[#F5F1E8]">{time.label}</time> in Kenya
                    </>
                )}
            </figcaption>
        </figure>
    );
}
