import Link from "next/link";

import { DISPLAY } from "@/components/marketing/marketing-page";

// Pointed arch, stretched to fit the tile; the stroke keeps its width.
const ARCH = "M1 139 V62 C1 34 22 14 50 2 C78 14 99 34 99 62 V139 Z";

export function ArchTile({ href, title, text }: { href: string; title: string; text: string }) {
    return (
        <Link
            href={href}
            className="group relative flex h-full min-h-[18rem] flex-col items-center justify-end rounded-b px-7 pb-9 pt-24 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
            <svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
                <path
                    d={ARCH}
                    vectorEffect="non-scaling-stroke"
                    className="fill-transparent stroke-accent/40 transition-colors group-hover:fill-accent/10 group-hover:stroke-accent motion-reduce:transition-none"
                />
            </svg>
            <span className={`${DISPLAY} relative text-2xl leading-snug`}>{title}</span>
            <span className="relative mt-3 text-sm leading-6 text-muted-foreground">{text}</span>
        </Link>
    );
}