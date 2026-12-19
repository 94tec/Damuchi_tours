"use client";

import {
    Ban,
    CheckCircle2,
    CircleDashed,
    Clock3,
    Flag,
    Hourglass,
    TimerOff,
    UserX,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

import type { TripBooking } from "@/types/trip-types";

/* ============================================================
   CONSTANTS
============================================================ */

export const ENTER =
    "animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none";

export const HERO_BG =
    "bg-gradient-to-br from-[#123D32] via-[#0F3329] to-[#0B2A22]";

const TZ = "Africa/Nairobi";

/* ============================================================
   FORMATTING
============================================================ */

export function formatDate(iso?: string | null) {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: TZ,
    });
}

export function formatDateTime(iso?: string | null) {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: TZ,
    });
}

export function money(amount: number | null | undefined, currency?: string) {
    return formatCurrency(Number(amount ?? 0), currency ?? "USD");
}

/** Whole days until a yyyy-MM-dd travel date, counted in Nairobi time. */
export function daysUntil(dateStr?: string | null): number | null {
    if (!dateStr) return null;
    const target = new Date(`${dateStr.slice(0, 10)}T00:00:00+03:00`).getTime();
    if (Number.isNaN(target)) return null;
    return Math.ceil((target - Date.now()) / 86_400_000);
}

/** Milliseconds left on a payment hold; 0 once it has passed or the date is invalid. */
export function holdRemainingMs(iso?: string | null): number {
    if (!iso) return 0;
    const end = new Date(iso).getTime();
    if (Number.isNaN(end)) return 0;
    return Math.max(0, end - Date.now());
}

/** 3d 4h / 5h 12m / 12m. Never shows less than 1m while time remains. */
export function formatHoldLeft(ms: number) {
    const mins = Math.floor(ms / 60_000);
    const d = Math.floor(mins / 1440);
    const h = Math.floor((mins % 1440) / 60);
    const m = mins % 60;

    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${Math.max(m, 1)}m`;
}

export async function copyText(value: string, message: string) {
    try {
        await navigator.clipboard.writeText(value);
        toast.success(message);
    } catch {
        toast.error("Couldn't copy to clipboard.");
    }
}

/* ============================================================
   BOOKING STATE
============================================================ */

type StatusMeta = {
    label: string;
    description: string;
    className: string;
    icon: React.ElementType;
};

const FALLBACK: StatusMeta = {
    label: "Booking",
    description: "Track the progress of your safari booking.",
    className: "border-border bg-muted text-muted-foreground",
    icon: CircleDashed,
};

const STATUS_META: Record<string, StatusMeta> = {
    PENDING_PAYMENT: {
        label: "Awaiting deposit",
        description: "Your dates are held. Pay your deposit to confirm your trip.",
        className:
            "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-400",
        icon: Hourglass,
    },
    CONFIRMED: {
        label: "Confirmed",
        description: "Your trip is confirmed. We can't wait to host you.",
        className:
            "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-400",
        icon: CheckCircle2,
    },
    COMPLETED: {
        label: "Completed",
        description: "We hope you had an unforgettable journey.",
        className:
            "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-teal-400",
        icon: Flag,
    },
    CANCELLED: {
        label: "Cancelled",
        description: "This booking has been cancelled.",
        className:
            "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-400",
        icon: Ban,
    },
    EXPIRED: {
        label: "Hold expired",
        description:
            "The payment window passed and your dates were released. Contact us if you'd still like to travel.",
        className: "border-border bg-muted text-muted-foreground",
        icon: TimerOff,
    },
    NO_SHOW: {
        label: "No show",
        description: "This booking was marked as a no-show.",
        className: "border-border bg-muted text-muted-foreground",
        icon: UserX,
    },
};

export function statusMeta(status: unknown): StatusMeta {
    const key = String(status ?? "").toUpperCase();
    if (STATUS_META[key]) return STATUS_META[key];

    return {
        ...FALLBACK,
        label:
            key
                .replace(/_/g, " ")
                .toLowerCase()
                .replace(/\b\w/g, (c) => c.toUpperCase()) || FALLBACK.label,
    };
}

/** No further payment or action is possible on these bookings. */
export function isInactive(status: unknown) {
    const s = String(status ?? "").toUpperCase();
    return s === "CANCELLED" || s === "COMPLETED" || s === "NO_SHOW" || s === "EXPIRED";
}

export function isCancelled(status: unknown) {
    const s = String(status ?? "").toUpperCase();
    return s === "CANCELLED" || s === "NO_SHOW";
}

/** The deposit window passed with nothing paid; the dates were released. */
export function isExpired(status: unknown) {
    return String(status ?? "").toUpperCase() === "EXPIRED";
}

/** Money position of a booking, with safe fallbacks for missing fields. */
export function paymentPosition(booking: TripBooking) {
    const total = Number(booking.totalPrice ?? 0);
    const paid =
        booking.amountPaid != null
            ? Number(booking.amountPaid)
            : Math.max(total - Number(booking.balanceAmount ?? 0), 0);
    const balance =
        booking.balanceAmount != null
            ? Number(booking.balanceAmount)
            : Math.max(total - paid, 0);
    const deposit = Number(booking.depositAmount ?? 0);
    const percent = total > 0 ? Math.min(Math.round((paid / total) * 100), 100) : 0;

    return { total, paid, balance, deposit, percent };
}

/** Deposit still to pay, and the sensible default amount for the next payment. */
export function paymentTargets(booking: TripBooking) {
    const { total, paid, balance, deposit } = paymentPosition(booking);
    // Same rule as Booking.requiredToConfirm(): no deposit means the full price is due upfront.
    const required = deposit > 0 ? deposit : total;
    const depositDue = Math.max(0, required - paid);
    const payNow = depositDue > 0 ? Math.min(depositDue, balance) : balance;
    const holding = String(booking.status ?? "").toUpperCase() === "PENDING_PAYMENT";

    return {
        depositDue,
        payNow,
        /** The least a customer may pay now. Only enforced while the booking is held. */
        minNow: holding ? Math.min(depositDue, balance) : 0,
    };
}

/** Five-step journey derived from real data, never from guesses. */
export const TRIP_STEPS = [
    "Dates held",
    "Deposit paid",
    "Fully paid",
    "On safari",
    "Completed",
] as const;

export function tripStepIndex(booking: TripBooking) {
    const status = String(booking.status ?? "").toUpperCase();
    if (status === "COMPLETED") return 4;

    const { total, paid, deposit } = paymentPosition(booking);
    const days = daysUntil(booking.tourDate);

    if (days !== null && days <= 0 && paid > 0) return 3;
    if (total > 0 && paid >= total) return 2;
    if (paid > 0 && (deposit <= 0 || paid >= deposit)) return 1;
    return 0;
}

/* ============================================================
   SMALL PIECES
============================================================ */

export function BookingStatusBadge({ status }: { status: unknown }) {
    const meta = statusMeta(status);
    const Icon = meta.icon;

    return (
        <Badge
            variant="outline"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide ${meta.className}`}
        >
            <Icon className="h-3 w-3" aria-hidden="true" />
            {meta.label}
        </Badge>
    );
}

export function SectionLabel({
                                 children,
                                 trailing,
                             }: {
    children: React.ReactNode;
    trailing?: React.ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-sm font-bold tracking-tight text-foreground">
                <span className="h-4 w-1 rounded-full bg-coral" aria-hidden="true" />
                {children}
            </h2>
            {trailing}
        </div>
    );
}

export function HeroBackdrop() {
    return (
        <>
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
                    backgroundSize: "22px 22px",
                }}
                aria-hidden="true"
            />
            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-9 h-36 w-36 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-24 left-1/4 h-52 w-52 rounded-full bg-coral/15 blur-3xl" />
        </>
    );
}

export function PaymentBar({
                               percent,
                               className = "",
                           }: {
    percent: number;
    className?: string;
}) {
    return (
        <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="Amount paid"
            className={`h-2 w-full overflow-hidden rounded-full bg-muted ${className}`}
        >
            <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-coral transition-[width] duration-700 motion-reduce:transition-none"
                style={{ width: `${percent}%` }}
            />
        </div>
    );
}

export function CountdownChip({ date }: { date?: string | null }) {
    const days = daysUntil(date);
    if (days === null) return null;

    const text =
        days > 1
            ? `${days} days to go`
            : days === 1
                ? "Tomorrow"
                : days === 0
                    ? "Today"
                    : null;

    if (!text) return null;

    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/85">
            <Clock3 className="h-3 w-3 text-coral" aria-hidden="true" />
            {text}
        </span>
    );
}