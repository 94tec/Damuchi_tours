"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

import {
    formatDateTime,
    formatHoldLeft,
    holdRemainingMs,
} from "@/components/trip/trip-ui";

const URGENT_MS = 6 * 3_600_000;

export interface HoldBannerProps {
    /** ISO instant the hold ends (booking.holdExpiresAt). */
    expiresAt: string;
    className?: string;
}

/** Shows how long the dates stay held while the deposit is unpaid. */
export function HoldBanner({ expiresAt, className = "" }: HoldBannerProps) {
    const [ms, setMs] = useState(() => holdRemainingMs(expiresAt));

    useEffect(() => {
        setMs(holdRemainingMs(expiresAt));
        const timer = window.setInterval(
            () => setMs(holdRemainingMs(expiresAt)),
            30_000,
        );
        return () => window.clearInterval(timer);
    }, [expiresAt]);

    const urgent = ms > 0 && ms <= URGENT_MS;
    const tone = urgent
        ? "border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/20 dark:text-red-200"
        : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-200";
    const iconTone = urgent
        ? "text-red-700 dark:text-red-400"
        : "text-amber-700 dark:text-amber-400";

    return (
        <div
            role="status"
            className={`flex items-start gap-3 rounded-2xl border p-4 ${tone} ${className}`}
        >
            <Clock3 className={`mt-0.5 h-4 w-4 shrink-0 ${iconTone}`} aria-hidden="true" />
            <p className="text-sm leading-6">
                {ms > 0 ? (
                    <>
                        Your dates are held for{" "}
                        <strong className="font-semibold">{formatHoldLeft(ms)}</strong>.
                        Pay your deposit before {formatDateTime(expiresAt)} to confirm
                        your trip.
                    </>
                ) : (
                    "This hold has ended. Refresh the page, or contact us if you still want these dates."
                )}
            </p>
        </div>
    );
}