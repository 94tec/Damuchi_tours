// app/(admin)/revenue/page.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowUpRight,
    CalendarDays,
    Clock,
    Compass,
    Inbox,
    RefreshCw,
    ShieldCheck,
    TrendingDown,
    TrendingUp,
    Wallet,
} from "lucide-react";
import { toast } from "sonner";

import {
    tourAdminApi,
    type RevenueDashboardResponse,
} from "@/lib/tour-admin-api";
import { enquiryApi } from "@/lib/enquiry-api";
import {
    cashSummaryApi,
    type CashSummaryResponse,
    type CurrencyAmount,
} from "@/lib/cash-summary-api";
import type { EnquiryDashboardSummary } from "@/types/enquiry-types";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { formatCurrency } from "@/lib/utils";

/* ============================================================
   CONSTANTS
============================================================ */

type Period = "today" | "thisWeek" | "thisMonth";

const PERIODS: { value: Period; label: string }[] = [
    { value: "today", label: "Today" },
    { value: "thisWeek", label: "This week" },
    { value: "thisMonth", label: "This month" },
];

const PERIOD_TITLE: Record<Period, string> = {
    today: "Today's performance",
    thisWeek: "This week's performance",
    thisMonth: "This month's performance",
};

/* ============================================================
   SMALL PIECES
============================================================ */

/** One line per currency. Amounts in different currencies are never added together. */
function MoneyLines({
                        items,
                        empty,
                    }: {
    items: CurrencyAmount[];
    empty: string;
}) {
    if (items.length === 0) {
        return (
            <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-muted-foreground/60 sm:text-3xl">
                {empty}
            </p>
        );
    }

    return (
        <div className="mt-2 space-y-0.5">
            {items.map((item) => (
                <p
                    key={item.currency}
                    className="truncate font-display text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl"
                >
                    {formatCurrency(item.amount, item.currency)}
                </p>
            ))}
        </div>
    );
}

function MetricShell({
                         label,
                         icon: Icon,
                         accent = false,
                         warn = false,
                         children,
                         sub,
                         trend,
                     }: {
    label: string;
    icon: React.ElementType;
    accent?: boolean;
    warn?: boolean;
    children: React.ReactNode;
    sub?: string;
    trend?: number;
}) {
    const hasTrend = trend !== undefined;
    const positive = trend !== undefined && trend >= 0;

    return (
        <Card className="group relative overflow-hidden border-border/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            {(accent || warn) && (
                <div
                    className={`absolute inset-x-0 top-0 h-0.5 ${
                        warn ? "bg-amber-500" : "bg-primary"
                    }`}
                />
            )}

            <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            {label}
                        </p>

                        {children}

                        {sub && (
                            <p className="mt-1.5 truncate text-xs text-muted-foreground">
                                {sub}
                            </p>
                        )}

                        {hasTrend && (
                            <div
                                className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                    positive
                                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                        : "bg-red-500/10 text-red-600 dark:text-red-400"
                                }`}
                            >
                                {positive ? (
                                    <TrendingUp className="h-3 w-3" />
                                ) : (
                                    <TrendingDown className="h-3 w-3" />
                                )}
                                <span>{Math.abs(trend).toFixed(1)}%</span>
                                <span className="font-normal opacity-80">vs last month</span>
                            </div>
                        )}
                    </div>

                    <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
                            warn
                                ? "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                : accent
                                    ? "border-primary/10 bg-primary/10 text-primary"
                                    : "border-border/70 bg-muted/60 text-muted-foreground"
                        }`}
                    >
                        <Icon className="h-[18px] w-[18px]" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function CountValue({ value }: { value: number }) {
    return (
        <p className="mt-2 truncate font-display text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
            {value.toLocaleString()}
        </p>
    );
}

function MetricCardSkeleton() {
    return (
        <Card className="border-border/70">
            <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-8 w-32" />
                        <Skeleton className="h-3 w-28" />
                    </div>
                    <Skeleton className="h-10 w-10 rounded-xl" />
                </div>
            </CardContent>
        </Card>
    );
}

function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="space-y-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-9 w-56" />
                <Skeleton className="h-4 w-80 max-w-full" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <MetricCardSkeleton key={i} />
                ))}
            </div>
            <Skeleton className="h-32 rounded-xl" />
        </div>
    );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <Card className="border-destructive/20">
            <CardContent className="flex flex-col items-center justify-center px-6 py-12 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <RefreshCw className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">
                    Couldn&apos;t load dashboard
                </h3>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">{message}</p>
                <Button variant="outline" size="sm" className="mt-5" onClick={onRetry}>
                    <RefreshCw className="mr-2 h-3.5 w-3.5" />
                    Try again
                </Button>
            </CardContent>
        </Card>
    );
}

function messageOf(reason: unknown, fallback: string) {
    return (reason as { message?: string } | undefined)?.message || fallback;
}

/* ============================================================
   PAGE
============================================================ */

export default function RevenueDashboardPage() {
    const router = useRouter();

    const [revenue, setRevenue] = useState<RevenueDashboardResponse | null>(null);
    const [enquiries, setEnquiries] = useState<EnquiryDashboardSummary | null>(null);
    const [cash, setCash] = useState<CashSummaryResponse | null>(null);
    const [cashError, setCashError] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [period, setPeriod] = useState<Period>("thisMonth");

    const loadDashboard = useCallback(async (showRefreshState = false) => {
        setError(null);
        if (showRefreshState) setRefreshing(true);
        else setLoading(true);

        // Independent calls: one failing must not blank the whole page.
        const [revenueResult, enquiryResult, cashResult] = await Promise.allSettled([
            tourAdminApi.revenue(),
            enquiryApi.adminDashboardSummary(),
            cashSummaryApi.get(),
        ]);

        if (revenueResult.status === "fulfilled") setRevenue(revenueResult.value);
        if (enquiryResult.status === "fulfilled") setEnquiries(enquiryResult.value);

        if (cashResult.status === "fulfilled") {
            setCash(cashResult.value);
            setCashError(null);
        } else {
            setCashError(messageOf(cashResult.reason, "Couldn't load cash figures."));
        }

        const allFailed =
            revenueResult.status === "rejected" &&
            enquiryResult.status === "rejected" &&
            cashResult.status === "rejected";

        if (allFailed) {
            const message = messageOf(revenueResult.reason, "Couldn't load dashboard stats.");
            setError(message);
            toast.error(message);
        }

        setLoading(false);
        setRefreshing(false);
    }, []);

    useEffect(() => {
        void loadDashboard();
    }, [loadDashboard]);

    if (loading) return <DashboardSkeleton />;

    if (error || (!revenue && !cash)) {
        return (
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Revenue"
                    title="Revenue dashboard"
                    subtitle="Track bookings, revenue and customer enquiries."
                />
                <ErrorState
                    message={error ?? "No dashboard data is available."}
                    onRetry={() => void loadDashboard()}
                />
            </div>
        );
    }

    const active = revenue?.[period];
    const collected = cash?.[period].collected ?? [];
    const enquiryCount = active?.enquiryCount ?? 0;
    const newEnquiries = enquiries?.newCount ?? 0;

    const awaitingVerification = cash?.awaitingVerification ?? 0;
    const awaitingPayment = cash?.awaitingPaymentEnquiries ?? 0;
    const outstanding = cash?.outstandingBalances ?? [];

    return (
        <div className="space-y-6">
            <PageHeader
                eyebrow="Overview"
                title="Revenue dashboard"
                subtitle="Cash received, what is still owed, and customer demand."
                action={
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void loadDashboard(true)}
                        disabled={refreshing}
                        className="gap-2"
                    >
                        <RefreshCw
                            className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                        />
                        <span className="hidden sm:inline">Refresh</span>
                    </Button>
                }
            />

            {/* Period selector */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>Performance period (Nairobi time)</span>
                </div>

                <div
                    className="inline-flex w-fit items-center rounded-full border border-border bg-muted/40 p-1"
                    role="tablist"
                    aria-label="Revenue period"
                >
                    {PERIODS.map(({ value, label }) => {
                        const isActive = period === value;
                        return (
                            <button
                                key={value}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setPeriod(value)}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                                    isActive
                                        ? "bg-background text-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Cash position */}
            {cashError && (
                <div
                    role="status"
                    className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-300"
                >
                    <span>{cashError} Cash figures below may be missing.</span>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 shrink-0"
                        onClick={() => void loadDashboard(true)}
                    >
                        Retry
                    </Button>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricShell
                    label="Cash collected"
                    icon={Wallet}
                    accent
                    sub="Verified against the statement"
                >
                    <MoneyLines items={collected} empty="None yet" />
                </MetricShell>

                <MetricShell
                    label="Balances outstanding"
                    icon={Clock}
                    sub="Active bookings, all dates"
                >
                    <MoneyLines items={outstanding} empty="Nothing owed" />
                </MetricShell>

                <MetricShell
                    label="Awaiting verification"
                    icon={ShieldCheck}
                    warn={awaitingVerification > 0}
                    sub={
                        awaitingVerification > 0
                            ? "Payment claims for staff to check"
                            : "All payment claims checked"
                    }
                >
                    <CountValue value={awaitingVerification} />
                </MetricShell>

                <MetricShell
                    label="Awaiting payment"
                    icon={Inbox}
                    sub="Quote accepted, not yet paid"
                >
                    <CountValue value={awaitingPayment} />
                </MetricShell>
            </div>

            {/* Sales */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricShell label="Safaris sold" icon={Compass} sub="Completed bookings">
                    <CountValue value={active?.toursSold ?? 0} />
                </MetricShell>

                <MetricShell
                    label="Enquiries"
                    icon={Inbox}
                    sub={newEnquiries > 0 ? `${newEnquiries} new` : "No new enquiries"}
                >
                    <CountValue value={enquiryCount} />
                </MetricShell>

                <MetricShell
                    label="Completed bookings value"
                    icon={TrendingUp}
                    sub="All currencies combined"
                    trend={
                        period === "thisMonth"
                            ? revenue?.monthOverMonthChangePercent
                            : undefined
                    }
                >
                    <CountValue value={Math.round(active?.actualRevenue ?? 0)} />
                </MetricShell>

                <MetricShell
                    label="Open quote value"
                    icon={TrendingUp}
                    sub="All currencies combined"
                >
                    <CountValue value={Math.round(active?.expectedRevenue ?? 0)} />
                </MetricShell>
            </div>

            {/* Summary */}
            <Card className="overflow-hidden border-border/70">
                <CardContent className="p-0">
                    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold">{PERIOD_TITLE[period]}</p>
                                <Badge variant="secondary" className="rounded-full text-[10px]">
                                    Live data
                                </Badge>
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Cash figures count only payments staff have verified. Booking
                                and quote values are totals and combine currencies, so read
                                them as a guide.
                            </p>
                        </div>

                        <Button
                            variant="ghost"
                            size="sm"
                            className="w-fit gap-1.5"
                            onClick={() => router.push("/bookings")}
                        >
                            View bookings
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                    </div>

                    <div className="border-t border-border bg-muted/20 px-5 py-4">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                            <span>
                                <strong className="font-semibold text-foreground">
                                    {active?.toursSold ?? 0}
                                </strong>{" "}
                                safaris sold
                            </span>
                            <span>
                                <strong className="font-semibold text-foreground">
                                    {enquiryCount}
                                </strong>{" "}
                                enquiries
                            </span>
                            {collected.map((item) => (
                                <span key={item.currency}>
                                    <strong className="font-semibold text-foreground">
                                        {formatCurrency(item.amount, item.currency)}
                                    </strong>{" "}
                                    collected ({item.count}{" "}
                                    {item.count === 1 ? "payment" : "payments"})
                                </span>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}