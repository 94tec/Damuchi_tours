
"use client";

import { useEffect, useId, useState } from "react";

const ZONE = "Africa/Nairobi";

type KenyaTime = {
    label: string;
    hour: number;
};

function readKenyaTime(): KenyaTime {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(new Date());

    const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
    const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);

    return {
        label: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
        hour: hour + minute / 60,
    };
}

function skyFor(hour: number) {
    if (hour < 5.75 || hour >= 19.25) {
        return {
            top: "#071821",
            middle: "#193642",
            horizon: "#52616B",
            glow: "#C58A70",
            celestial: "#F5F1E8",
            night: true,
        };
    }

    if (hour < 7.5) {
        return {
            top: "#435D70",
            middle: "#A47B78",
            horizon: "#E9A66F",
            glow: "#F5BE83",
            celestial: "#FFF0D1",
            night: false,
        };
    }

    if (hour >= 17.25) {
        return {
            top: "#465064",
            middle: "#A66B64",
            horizon: "#E5A06A",
            glow: "#F0B47A",
            celestial: "#FFE2B5",
            night: false,
        };
    }

    return {
        top: "#477B89",
        middle: "#92B0A5",
        horizon: "#E8D9B7",
        glow: "#F8E1B6",
        celestial: "#FFF0CE",
        night: false,
    };
}

function orbit(hour: number, night: boolean) {
    const progress = night
        ? ((hour - 18.75 + 24) % 24) / 11.75
        : (hour - 6.5) / 12.25;

    const p = Math.min(Math.max(progress, 0.04), 0.96);

    return {
        x: 70 + p * 260,
        y: 330 - Math.sin(p * Math.PI) * 205,
    };
}

const ARCH =
    "M40 520 V210 C40 120 118 58 200 24 C282 58 360 120 360 210 V520 Z";

const STARS = [
    [92, 190],
    [138, 118],
    [236, 96],
    [296, 176],
    [318, 262],
    [112, 280],
    [206, 214],
    [270, 132],
    [164, 168],
    [330, 214],
] as const;

export function ArchWindow() {
    const [time, setTime] = useState<KenyaTime | null>(null);

    const id = useId().replace(/:/g, "");

    const clipId = `arch-clip-${id}`;
    const skyId = `arch-sky-${id}`;
    const glowId = `arch-glow-${id}`;

    useEffect(() => {
        const update = () => setTime(readKenyaTime());

        update();

        const timer = window.setInterval(update, 30_000);

        return () => window.clearInterval(timer);
    }, []);

    // Stable fallback prevents server/client hydration mismatch.
    const hour = time?.hour ?? 9;

    const sky = skyFor(hour);
    const celestial = orbit(hour, sky.night);

    return (
        <figure className="mx-auto w-full max-w-[360px] lg:max-w-[420px]">
            <svg
                viewBox="0 0 400 540"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="A decorative coastal landscape framed by an architectural arch, showing the sky at the current time in Kenya."
            >
                <defs>
                    <clipPath id={clipId}>
                        <path d={ARCH} />
                    </clipPath>

                    <linearGradient
                        id={skyId}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >
                        <stop offset="0%" stopColor={sky.top} />
                        <stop offset="55%" stopColor={sky.middle} />
                        <stop offset="100%" stopColor={sky.horizon} />
                    </linearGradient>

                    <radialGradient id={glowId}>
                        <stop
                            offset="0%"
                            stopColor={sky.glow}
                            stopOpacity="0.85"
                        />
                        <stop
                            offset="100%"
                            stopColor={sky.glow}
                            stopOpacity="0"
                        />
                    </radialGradient>
                </defs>

                {/* Architectural arch */}
                <g fill="none" stroke="#C9742F">
                    <path
                        d={ARCH}
                        strokeWidth="1.6"
                        strokeOpacity="0.95"
                    />

                    <path
                        d={ARCH}
                        strokeWidth="1"
                        strokeOpacity="0.38"
                        transform="translate(200 272) scale(1.065 1.045) translate(-200 -272)"
                    />

                    <path
                        d={ARCH}
                        strokeWidth="1"
                        strokeOpacity="0.18"
                        transform="translate(200 272) scale(1.13 1.09) translate(-200 -272)"
                    />
                </g>

                <g clipPath={`url(#${clipId})`}>
                    {/* Sky */}
                    <rect
                        width="400"
                        height="540"
                        fill={`url(#${skyId})`}
                    />

                    {/* Atmospheric light */}
                    <ellipse
                        cx="200"
                        cy="325"
                        rx="190"
                        ry="125"
                        fill={`url(#${glowId})`}
                        opacity="0.65"
                    />

                    {/* Stars */}
                    {sky.night &&
                        STARS.map(([x, y], index) => (
                            <circle
                                key={`${x}-${y}`}
                                cx={x}
                                cy={y}
                                r={index % 3 === 0 ? 1.7 : 1.1}
                                fill="#F5F1E8"
                                opacity={index % 2 === 0 ? 0.8 : 0.5}
                            />
                        ))}

                    {/* Sun or moon */}
                    <g
                        className="motion-safe:transition-transform motion-safe:duration-[1800ms] motion-safe:ease-in-out"
                        style={{
                            transform: `translate(${celestial.x}px, ${celestial.y}px)`,
                        }}
                    >
                        <circle
                            r="48"
                            fill={sky.celestial}
                            opacity="0.12"
                        />

                        <circle
                            r="34"
                            fill={sky.celestial}
                            opacity="0.12"
                        />

                        <circle
                            r="23"
                            fill={sky.celestial}
                        />
                    </g>

                    {/* Distant hills */}
                    <path
                        d="M0 372 C70 330 120 352 176 338 C238 322 300 356 400 328 V540 H0Z"
                        fill="#526D59"
                        opacity="0.78"
                    />

                    {/* Middle landscape */}
                    <path
                        d="M0 408 C84 382 150 414 224 396 C296 378 344 398 400 388 V540 H0Z"
                        fill="#284C39"
                    />

                    {/* Coastal foreground */}
                    <rect
                        y="438"
                        width="400"
                        height="102"
                        fill="#10382E"
                    />

                    {/* Water reflections */}
                    <g
                        stroke="#F5F1E8"
                        strokeLinecap="round"
                        strokeOpacity="0.28"
                        fill="none"
                    >
                        <path d="M128 454 H272" />
                        <path d="M156 468 H244" />
                        <path d="M104 484 H190" />
                        <path d="M222 484 H296" />
                        <path d="M168 502 H232" />
                    </g>

                    {/* Subtle coastal shimmer */}
                    <path
                        d="M0 447 C75 439 125 454 200 445 C280 436 325 452 400 442"
                        fill="none"
                        stroke={sky.glow}
                        strokeOpacity="0.18"
                    />
                </g>

                {/* Architectural threshold */}
                <path
                    d="M16 520 H384 M0 534 H400"
                    stroke="#C9742F"
                    strokeOpacity="0.55"
                    fill="none"
                />
            </svg>

            <figcaption className="mt-5 min-h-6 text-center text-sm text-[#F5F1E8]/70">
                {time && (
                    <>
                        It is{" "}
                        <time
                            dateTime={time.label}
                            className="font-medium tabular-nums text-[#F5F1E8]"
                        >
                            {time.label}
                        </time>{" "}
                        in Kenya
                    </>
                )}
            </figcaption>
        </figure>
    );
}
