"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    AlertTriangle,
    ArrowRight,
    CalendarDays,
    ChevronRight,
    MapPin,
    RefreshCw,
    Users,
    Wallet,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import {
    StatusFilter,
    type StatusFilterOption,
} from "@/components/landing/enquiry/status-filter";

import {
    BookingStatusBadge,
    CountdownChip,
    ENTER,
    HERO_BG,
    HeroBackdrop,
    PaymentBar,
    formatDate,
    formatDateTime,
    isCancelled,
    isInactive,
    isExpired,
    money,
    paymentPosition,
} from "@/components/trip/trip-ui";
import { tripApi } from "@/lib/trip-api";

import type { ApiError } from "@/types/index-types";
import type { TripBooking } from "@/types/trip-types";

type Filter = "ALL" | "ACTIVE" | "COMPLETED" | "CANCELLED";

const FILTERS: StatusFilterOption<Filter>[] = [
    { value: "ALL", label: "All trips" },
    { value: "ACTIVE", label: "Upcoming", dotClassName: "bg-emerald-500" },
    { value: "COMPLETED", label: "Completed", dotClassName: "bg-teal-500" },
    { value: "CANCELLED", label: "Cancelled", dotClassName: "bg-red-500" },
];

function matches(booking: TripBooking, filter: Filter) {
    const status = String(booking.status).toUpperCase();
    switch (filter) {
        case "ACTIVE":
            return !isInactive(status);
        case "COMPLETED":
            return status === "COMPLETED";
        case "CANCELLED":
            return isCancelled(status);
        default:
            return true;
    }
}

/** Upcoming trips first, soonest date on top; finished ones after, newest first. */
function sortTrips(a: TripBooking, b: TripBooking) {
    const aDone = isInactive(a.status);
    const bDone = isInactive(b.status);
    if (aDone !== bDone) return aDone ? 1 : -1;

    const ad = new Date(a.tourDate ?? 0).getTime();
    const bd = new Date(b.tourDate ?? 0).getTime();
    return aDone ? bd - ad : ad - bd;
}

function TripCard({ booking, index }: { booking: TripBooking; index: number }) {
    const { total, paid, balance, percent } = paymentPosition(booking);
    const inactive = isInactive(booking.status);
    const owing = !inactive && balance > 0;

    return (
        <Link
            href={`/me/bookings/${booking.id}`}
            style={{ animationDelay: `${Math.min(index * 50, 250)}ms` }}
            className={`group relative block overflow-hidden rounded-2xl border bg-card shadow-sm outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-foreground/[0.05] focus-visible:ring-2 focus-visible:ring-coral ${ENTER} ${
                owing
                    ? "border-amber-300/60 hover:border-amber-400/70"
                    : "border-border/70 hover:border-coral/25"
            }`}
        >
            {owing && (
                <span
                    className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-amber-500 to-amber-500/30"
                    aria-hidden="true"
                />
            )}

            <div className="p-4 sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900/[0.07] text-forest-900 transition-transform duration-300 group-hover:scale-105 dark:bg-emerald-400/10 dark:text-emerald-400 sm:h-12 sm:w-12">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0">
                                <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug transition-colors group-hover:text-coral sm:text-lg">
                                    {booking.tourName}
                                </h3>

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1.5">
                                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                                        {formatDate(booking.tourDate)}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                                        {booking.travelerCount}
                                    </span>
                                    {booking.bookingReference && (
                                        <span className="font-mono">{booking.bookingReference}</span>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 sm:justify-end">
                                <BookingStatusBadge status={booking.status} />
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-all group-hover:border-coral/30 group-hover:bg-coral/5 group-hover:text-coral">
                                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                </span>
                            </div>
                        </div>

                        {!isCancelled(booking.status) && !isExpired(booking.status) && (
                            <div className="mt-4">
                                <div className="flex items-center justify-between gap-3 text-xs">
                                    <span className="text-muted-foreground">
                                        {money(paid, booking.currency)} of{" "}
                                        {money(total, booking.currency)}
                                    </span>
                                    {owing ? (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                                            <Wallet className="h-2.5 w-2.5" aria-hidden="true" />
                                            {money(balance, booking.currency)} due
                                        </span>
                                    ) : (
                                        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                                            {inactive ? "Settled" : "Fully paid"}
                                        </span>
                                    )}
                                </div>
                                <PaymentBar percent={percent} className="mt-2 h-1.5" />
                                {String(booking.status).toUpperCase() === "PENDING_PAYMENT" && booking.holdExpiresAt && (
                                    <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-400">
                                        Dates held until {formatDateTime(booking.holdExpiresAt)}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default function MyBookingsPage() {
    const [bookings, setBookings] = useState<TripBooking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>("ALL");

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            setBookings(await tripApi.myBookings());
        } catch (err) {
            const message =
                (err as ApiError)?.message || "Couldn't load your bookings.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void load();
    }, [load]);

    const sorted = useMemo(() => [...bookings].sort(sortTrips), [bookings]);
    const visible = useMemo(
        () => sorted.filter((b) => matches(b, filter)),
        [sorted, filter],
    );

    const stats = useMemo(() => {
        const active = bookings.filter((b) => !isInactive(b.status));
        const owing = active.filter((b) => paymentPosition(b).balance > 0);
        const currencies = new Set(owing.map((b) => b.currency));
        const total = owing.reduce((s, b) => s + paymentPosition(b).balance, 0);

        return {
            upcoming: active.length,
            owingCount: owing.length,
            // Never add different currencies together.
            balance:
                owing.length === 0
                    ? "None"
                    : currencies.size === 1
                        ? money(total, owing[0].currency)
                        : `${owing.length} balances`,
            next: active
                .filter((b) => b.tourDate)
                .sort(
                    (a, b) =>
                        new Date(a.tourDate).getTime() - new Date(b.tourDate).getTime(),
                )[0],
        };
    }, [bookings]);

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6 pb-8 sm:space-y-8">
            {/* Hero */}
            <section
                className={`relative isolate overflow-hidden rounded-3xl ${HERO_BG} p-6 text-white shadow-xl shadow-emerald-950/10 sm:p-8`}
            >
                <HeroBackdrop />

                <div className="relative flex flex-col gap-6 sm:gap-7">
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <h1 className="text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                                My safari bookings
                            </h1>
                            <p className="mt-2 max-w-md text-sm leading-6 text-white/65">
                                Follow each trip, pay what&apos;s due and keep your
                                travel details in one place.
                            </p>
                            {stats.next && !loading && (
                                <div className="mt-4">
                                    <CountdownChip date={stats.next.tourDate} />
                                </div>
                            )}
                        </div>

                        <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            onClick={() => void load()}
                            disabled={loading}
                            aria-label="Refresh bookings"
                            title="Refresh bookings"
                            className="h-11 w-11 shrink-0 rounded-xl border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                        >
                            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-md sm:p-4">
                            <p className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">
                                {loading ? "–" : stats.upcoming}
                            </p>
                            <p className="mt-0.5 text-[11px] text-white/60 sm:text-xs">
                                Upcoming trips
                            </p>
                        </div>

                        <div
                            className={`rounded-2xl border p-3 backdrop-blur-md sm:p-4 ${
                                stats.owingCount > 0 && !loading
                                    ? "border-coral/40 bg-coral/15"
                                    : "border-white/10 bg-white/[0.07]"
                            }`}
                        >
                            <p className="truncate font-display text-2xl font-semibold tabular-nums sm:text-3xl">
                                {loading ? "–" : stats.balance}
                            </p>
                            <p className="mt-0.5 text-[11px] text-white/60 sm:text-xs">
                                Outstanding balance
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* List */}
            <section className="space-y-4">
                <StatusFilter options={FILTERS} value={filter} onChange={setFilter} />

                {loading ? (
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
                        ))}
                    </div>
                ) : error ? (
                    <Card className="rounded-3xl border-destructive/20 bg-destructive/[0.02]">
                        <CardContent className="flex flex-col items-center px-5 py-12 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                                <AlertTriangle className="h-6 w-6" />
                            </div>
                            <h3 className="mt-4 font-semibold">We couldn&apos;t load your bookings</h3>
                            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                                {error}
                            </p>
                            <Button
                                type="button"
                                variant="outline"
                                className="mt-5 h-10 rounded-xl"
                                onClick={() => void load()}
                            >
                                <RefreshCw className="h-4 w-4" />
                                Try again
                            </Button>
                        </CardContent>
                    </Card>
                ) : visible.length === 0 ? (
                    <Card className="rounded-3xl border-dashed border-border/80 bg-muted/10 shadow-none">
                        <CardContent className="px-4 py-10 sm:px-6 sm:py-14">
                            <EmptyState
                                icon={CalendarDays}
                                title={
                                    filter === "ALL"
                                        ? "No bookings yet"
                                        : "No trips in this view"
                                }
                                description={
                                    filter === "ALL"
                                        ? "Once a quote is accepted and your payment is verified, your trip appears here."
                                        : "Try another filter to see your other trips."
                                }
                            />
                            {filter === "ALL" && (
                                <div className="mt-6 flex justify-center">
                                    <Button asChild variant="outline" className="h-10 rounded-xl">
                                        <Link href="/me/enquiries">
                                            View my enquiries
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {visible.map((booking, index) => (
                            <TripCard key={booking.id} booking={booking} index={index} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}