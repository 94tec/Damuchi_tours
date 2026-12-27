// Pointed coastal arch over a quiet horizon. Decorative only.
const ARCH = "M40 520 V210 C40 120 118 58 200 24 C282 58 360 120 360 210 V520 Z";

export function ArchFrame({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 400 540" className={className} aria-hidden="true">
            <defs>
                <clipPath id="frame-clip">
                    <path d={ARCH} />
                </clipPath>
                <linearGradient id="frame-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0.05" stopColor="#4A4A63" />
                    <stop offset="0.72" stopColor="#E08A4B" />
                </linearGradient>
            </defs>

            <g fill="none" stroke="#C9742F">
                <path d={ARCH} strokeOpacity="0.9" strokeWidth="1.5" />
                <path d={ARCH} strokeOpacity="0.45" transform="translate(200 272) scale(1.065 1.045) translate(-200 -272)" />
                <path d={ARCH} strokeOpacity="0.2" transform="translate(200 272) scale(1.13 1.09) translate(-200 -272)" />
            </g>

            <g clipPath="url(#frame-clip)">
                <rect width="400" height="540" fill="url(#frame-sky)" />
                <circle cx="200" cy="330" r="62" fill="#FFE3B0" opacity="0.9" />
                <path d="M0 372 C70 330 120 352 176 338 C238 322 300 356 400 328 V540 H0Z" fill="#3D5A4C" />
                <path d="M0 408 C84 382 150 414 224 396 C296 378 344 398 400 388 V540 H0Z" fill="#1A3A2A" />
                <rect y="438" width="400" height="102" fill="#0F3329" />
                <path
                    d="M128 454 H272 M156 468 H244 M104 484 H190 M222 484 H296 M168 502 H232"
                    stroke="#F5F1E8"
                    strokeLinecap="round"
                    strokeOpacity="0.28"
                />
            </g>

            <path d="M16 520 H384 M0 534 H400" stroke="#C9742F" strokeOpacity="0.55" />
        </svg>
    );
}