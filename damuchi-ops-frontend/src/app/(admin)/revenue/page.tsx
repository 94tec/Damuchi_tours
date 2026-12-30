
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Activity,
    AlertCircle,
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Compass,
    CreditCard,
    RefreshCw,
    Send,
    TrendingDown,
    TrendingUp,
    Users,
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
import { PageHeader } from "@/components/layout/page-header";
import { cn, formatCurrency } from "@/lib/utils";

/* ============================================================
   TYPES
============================================================ */

type CashPeriod = "today" | "thisWeek" | "thisMonth";

type AnalyticsRow = {
    utmSource: string | null;
    referrer: string | null;
    tour: string;
    status: string;
    total: number;
};

type BreakdownItem = {
    name: string;
    count: number;
    percentage: number;
};

type PeriodOption = {
    value: CashPeriod;
    label: string;
    phrase: string;
};

const CASH_PERIODS: PeriodOption[] = [
    { value: "today", label: "Today", phrase: "today" },
    { value: "thisWeek", label: "This week", phrase: "this week" },
    { value: "thisMonth", label: "This month", phrase: "this month" },
];

const ANALYTICS_PERIODS = [
    { value: 7, label: "7 days" },
    { value: 30, label: "30 days" },
    { value: 90, label: "90 days" },
] as const;

const UNKNOWN = "—";

const numberFormatter = new Intl.NumberFormat("en-KE");

function formatNumber(value: number) {
    return numberFormatter.format(value);
}

function whole(value: number | undefined) {
    return value === undefined ? UNKNOWN : formatNumber(Math.round(value));
}

function messageOf(reason: unknown, fallback: string) {
    return reason instanceof Error ? reason.message : fallback;
}

function normalize(
    value: string | null | undefined,
    fallback: string,
) {
    return value?.trim() || fallback;
}

/* ============================================================
   DATA
============================================================ */

async function getAnalytics(
    days: number,
    signal?: AbortSignal,
): Promise<AnalyticsRow[]> {
    const base = process.env.NEXT_PUBLIC_API_URL ?? "";

    const response = await fetch(
        `${base}/api/admin/analytics/enquiries?days=${days}`,
        {
            credentials: "include",
            signal,
            headers: { Accept: "application/json" },
            cache: "no-store",
        },
    );

    if (!response.ok) {
        throw new Error(
            `Unable to load enquiry analytics (${response.status}).`,
        );
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
        throw new Error("Unexpected enquiry analytics response.");
    }

    return data as AnalyticsRow[];
}

/* ============================================================
   ANALYTICS HELPERS
============================================================ */

function tally(
    rows: AnalyticsRow[],
    getLabel: (row: AnalyticsRow) => string,
): BreakdownItem[] {
    const totals = new Map<string, number>();

    rows.forEach((row) => {
        const label = getLabel(row);
        totals.set(label, (totals.get(label) ?? 0) + row.total);
    });

    let total = 0;

    totals.forEach((count) => {
        total += count;
    });

    const items: BreakdownItem[] = [];

    totals.forEach((count, name) => {
        items.push({
            name,
            count,
            percentage: total > 0 ? (count / total) * 100 : 0,
        });
    });

    return items.sort((a, b) => b.count - a.count);
}

function getSource(row: AnalyticsRow) {
    if (row.utmSource?.trim()) return row.utmSource.trim();

    if (!row.referrer?.trim()) return "Direct / Unknown";

    try {
        return new URL(row.referrer).hostname.replace(/^www\./, "");
    } catch {
        return row.referrer;
    }
}
function isConverted(status: string) {
    return ["CONVERTED", "COMPLETED"].includes(status.toUpperCase());
}

function isPending(status: string) {
    return ["NEW", "CONTACTED", "QUOTED"].includes(status.toUpperCase());
}

function getStatusTone(status: string) {
    const value = status.toUpperCase();

    if (isConverted(value)) return "bg-emerald-500";

    if (isPending(value)) return "bg-amber-500";

    if (["LOST"].includes(value)) {
        return "bg-rose-500";
    }

    return "bg-primary";
}

function getStatusIcon(status: string) {
    if (isConverted(status)) {
        return <CheckCircle2 className="h-4 w-4" />;
    }

    if (isPending(status)) {
        return <Clock3 className="h-4 w-4" />;
    }

    return <Activity className="h-4 w-4" />;
}

/* ============================================================
   REUSABLE COMPONENTS
============================================================ */

function Amounts({
                     items,
                     className,
                 }: {
    items: CurrencyAmount[];
    className?: string;
}) {
    if (!items.length) {
        return <span className="text-muted-foreground">0</span>;
    }

    return (
        <>
            {items.map((item) => (
                <span
                    key={item.currency}
                    className={cn(
                        "block break-words tabular-nums",
                        className,
                    )}
                >
          {formatCurrency(item.amount, item.currency)}
        </span>
            ))}
        </>
    );
}

function MetricCard({
                        title,
                        value,
                        description,
                        icon: Icon,
                        accent,
                    }: {
    title: string;
    value: string;
    description: string;
    icon: React.ElementType;
    accent: string;
}) {
    return (
        <Card className="group p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                        {title}
                    </p>

                    <p className="mt-2 break-words font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                        {value}
                    </p>
                </div>

                <div className={cn("shrink-0 rounded-xl p-3", accent)}>
                    <Icon className="h-5 w-5" />
                </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-muted-foreground">
                {description}
            </p>
        </Card>
    );
}

function SectionHeading({
                            eyebrow,
                            title,
                            description,
                            icon: Icon,
                        }: {
    eyebrow: string;
    title: string;
    description: string;
    icon: React.ElementType;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="rounded-xl bg-muted p-2.5">
                <Icon className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {eyebrow}
                </p>
                <h2 className="mt-1 text-base font-semibold tracking-tight">
                    {title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {description}
                </p>
            </div>
        </div>
    );
}

function Breakdown({
                       title,
                       subtitle,
                       items,
                       icon: Icon,
                       variant = "default",
                   }: {
    title: string;
    subtitle: string;
    items: BreakdownItem[];
    icon: React.ElementType;
    variant?: "default" | "status";
}) {
    return (
        <Card className="min-w-0 p-4 sm:p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <h3 className="text-sm font-semibold tracking-tight">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {subtitle}
                    </p>
                </div>

                <div className="shrink-0 rounded-xl bg-muted p-2.5">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
            </div>

            {items.length === 0 ? (
                <div className="flex min-h-28 flex-col items-center justify-center text-center">
                    <BarChart3 className="mb-2 h-6 w-6 text-muted-foreground/40" />
                    <p className="text-xs text-muted-foreground">
                        No data available
                    </p>
                </div>
            ) : (
                <ul className="space-y-5">
                    {items.slice(0, 8).map((item) => (
                        <li key={item.name}>
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2">
                                    {variant === "status" && (
                                        <span className="shrink-0 text-muted-foreground">
                      {getStatusIcon(item.name)}
                    </span>
                                    )}

                                    <span className="truncate text-sm font-medium">
                    {item.name.replaceAll("_", " ")}
                  </span>
                                </div>

                                <div className="shrink-0 text-right">
                  <span className="text-sm font-semibold tabular-nums">
                    {formatNumber(item.count)}
                  </span>
                                    <span className="ml-2 text-xs text-muted-foreground">
                    {item.percentage.toFixed(1)}%
                  </span>
                                </div>
                            </div>

                            <div
                                className="h-1.5 overflow-hidden rounded-full bg-muted"
                                role="progressbar"
                                aria-label={`${item.name}: ${item.percentage.toFixed(1)}%`}
                                aria-valuenow={Math.round(item.percentage)}
                                aria-valuemin={0}
                                aria-valuemax={100}
                            >
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all duration-500",
                                        variant === "status"
                                            ? getStatusTone(item.name)
                                            : "bg-primary",
                                    )}
                                    style={{
                                        width: `${Math.min(item.percentage, 100)}%`,
                                    }}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </Card>
    );
}

const STAGES = [
    { label: "Quoted or further", statuses: ["QUOTED", "ACCEPTED", "CONVERTED", "COMPLETED"] },
    { label: "Accepted or further", statuses: ["ACCEPTED", "CONVERTED", "COMPLETED"] },
    { label: "Booked", statuses: ["CONVERTED", "COMPLETED"] },
];

function Conversion({ rows, total }: { rows: AnalyticsRow[]; total: number }) {
    return (
        <dl className="grid gap-4 sm:grid-cols-3">
            {STAGES.map(({ label, statuses }) => {
                const count = rows
                    .filter((r) => statuses.includes(r.status))
                    .reduce((sum, r) => sum + r.total, 0);
                return (
                    <div key={label} className="rounded-xl border border-border bg-card p-4">
                        <dt className="text-sm text-muted-foreground">{label}</dt>
                        <dd className="text-2xl font-semibold tabular-nums">
                            {Math.round((count / total) * 100)}%
                        </dd>
                        <dd className="text-sm">{count} of {total} enquiries</dd>
                    </div>
                );
            })}
        </dl>
    );
}

function FollowUp({
                      href,
                      title,
                      detail,
                      value,
                      urgent = false,
                  }: {
    href: string;
    title: string;
    detail: string;
    value: React.ReactNode;
    urgent?: boolean;
}) {
    return (
        <li>
            <Link
                href={href}
                className="flex min-h-16 items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60 active:bg-muted sm:px-5"
            >
        <span
            aria-hidden
            className={cn(
                "h-2 w-2 shrink-0 rounded-full",
                urgent ? "bg-amber-500" : "bg-border",
            )}
        />

                <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium leading-tight">
            {title}
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            {detail}
          </span>
        </span>

                <span className="max-w-[45%] text-right font-display text-base font-semibold tabular-nums sm:text-lg">
          {value}
        </span>

                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
        </li>
    );
}

function Figure({
                    label,
                    value,
                    children,
                }: {
    label: string;
    value: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="min-w-0 bg-card p-4 sm:p-5">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-1">
        <span className="block break-words font-display text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
          {value}
        </span>
                {children}
            </dd>
        </div>
    );
}

function Trend({ percent }: { percent: number }) {
    const up = percent >= 0;
    const Icon = up ? TrendingUp : TrendingDown;

    return (
        <span
            className={cn(
                "mt-1 flex items-center gap-1 text-xs font-medium",
                up ? "text-emerald-600" : "text-destructive",
            )}
        >
      <Icon className="h-3.5 w-3.5 shrink-0" />
            {up ? "Up" : "Down"} {Math.abs(percent).toFixed(1)}% vs last month
    </span>
    );
}

function CashLedger({
                        cash,
                        period,
                        onPeriod,
                    }: {
    cash: CashSummaryResponse | null;
    period: CashPeriod;
    onPeriod: (value: CashPeriod) => void;
}) {
    const selected = CASH_PERIODS.find((item) => item.value === period)!;
    const collected = cash?.[period].collected ?? [];
    const payments = collected.reduce((sum, item) => sum + item.count, 0);
    const lastMonth = cash?.lastMonth?.collected ?? [];

    return (
        <section
            aria-label="Verified cash collected"
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        >
            <div className="p-5 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                            <Wallet className="h-4 w-4" />
                            Verified collections
                        </div>

                        <h2 className="mt-3 text-sm font-medium text-muted-foreground">
                            Cash collected {selected.phrase}
                        </h2>

                        <div className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                            {!cash ? (
                                <span className="text-muted-foreground">{UNKNOWN}</span>
                            ) : collected.length === 0 ? (
                                <span className="text-muted-foreground">Nothing yet</span>
                            ) : (
                                <Amounts items={collected} />
                            )}
                        </div>

                        <p className="mt-3 text-xs text-muted-foreground">
                            {!cash
                                ? "Cash figures are unavailable."
                                : `${payments} verified ${payments === 1 ? "payment" : "payments"}`}
                        </p>

                        {period === "thisMonth" && lastMonth.length > 0 && (
                            <p className="mt-2 text-xs text-muted-foreground">
                                Last month:{" "}
                                {lastMonth
                                    .map((item) =>
                                        formatCurrency(item.amount, item.currency),
                                    )
                                    .join(" · ")}
                            </p>
                        )}
                    </div>

                    <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
                        <CreditCard className="h-6 w-6" />
                    </div>
                </div>
            </div>

            <div
                role="group"
                aria-label="Cash collection period"
                className="grid grid-cols-3 border-t border-border"
            >
                {CASH_PERIODS.map(({ value, label }) => {
                    const active = value === period;
                    const items = cash?.[value].collected ?? [];

                    return (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onPeriod(value)}
                            className={cn(
                                "relative min-h-16 min-w-0 border-l border-border px-3 py-3 text-left transition-colors first:border-l-0 sm:px-6",
                                active ? "bg-muted/70" : "hover:bg-muted/40",
                            )}
                        >
                            {active && (
                                <span
                                    aria-hidden
                                    className="absolute inset-x-0 top-0 h-0.5 bg-primary"
                                />
                            )}

                            <span
                                className={cn(
                                    "block text-xs",
                                    active ? "font-semibold text-primary" : "text-muted-foreground",
                                )}
                            >
                {label}
              </span>

                            <span className="mt-1 block text-sm font-semibold tabular-nums">
                {!cash ? UNKNOWN : items.length === 0 ? "0" : <Amounts items={items} />}
              </span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

function LoadingDashboard() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-20 w-full rounded-2xl" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-36 rounded-2xl" />
                ))}
            </div>
            <Skeleton className="h-56 rounded-2xl" />
            <div className="grid gap-4 xl:grid-cols-2">
                <Skeleton className="h-64 rounded-2xl" />
                <Skeleton className="h-64 rounded-2xl" />
            </div>
        </div>
    );
}

/* ============================================================
   PAGE
============================================================ */

export default function AnalyticsPage() {
    const [revenue, setRevenue] =
        useState<RevenueDashboardResponse | null>(null);

    const [enquiries, setEnquiries] =
        useState<EnquiryDashboardSummary | null>(null);

    const [cash, setCash] =
        useState<CashSummaryResponse | null>(null);

    const [analyticsRows, setAnalyticsRows] =
        useState<AnalyticsRow[] | null>(null);

    const [cashPeriod, setCashPeriod] =
        useState<CashPeriod>("thisMonth");

    const [analyticsDays, setAnalyticsDays] = useState(30);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [problems, setProblems] = useState<string[]>([]);
    const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

    const load = useCallback(
        async (isRefresh = false, signal?: AbortSignal) => {
            if (isRefresh) setRefreshing(true);

            const results = await Promise.allSettled([
                tourAdminApi.revenue(),
                enquiryApi.adminDashboardSummary(),
                cashSummaryApi.get(),
                getAnalytics(analyticsDays, signal),
            ]);

            if (signal?.aborted) return;

            const [r, e, c, a] = results;

            if (r.status === "fulfilled") setRevenue(r.value);
            if (e.status === "fulfilled") setEnquiries(e.value);
            if (c.status === "fulfilled") setCash(c.value);
            //if (a.status === "fulfilled") setAnalyticsRows(a.value);
            setAnalyticsRows(a.status === "fulfilled" ? a.value : null);

            const failed: string[] = [];

            if (r.status === "rejected") {
                failed.push(messageOf(r.reason, "Couldn't load sales figures."));
            }

            if (e.status === "rejected") {
                failed.push(messageOf(e.reason, "Couldn't load enquiry figures."));
            }

            if (c.status === "rejected") {
                failed.push(messageOf(c.reason, "Couldn't load cash figures."));
            }

            if (a.status === "rejected") {
                failed.push(messageOf(a.reason, "Couldn't load analytics."));
            }

            setProblems(failed);

            if (failed.length === 4) {
                toast.error("The analytics dashboard could not be updated.");
            } else {
                setUpdatedAt(new Date());
            }

            setLoading(false);
            setRefreshing(false);
        },
        [analyticsDays],
    );

    useEffect(() => {
        const controller = new AbortController();

        void load(false, controller.signal);

        return () => controller.abort();
    }, [load]);

    const analytics = useMemo(() => {
        if (!analyticsRows) return null;

        const total = analyticsRows.reduce(
            (sum, row) => sum + row.total,
            0,
        );

        const converted = analyticsRows
            .filter((row) => isConverted(row.status))
            .reduce((sum, row) => sum + row.total, 0);

        const pending = analyticsRows
            .filter((row) => isPending(row.status))
            .reduce((sum, row) => sum + row.total, 0);

        return {
            total,
            converted,
            pending,
            conversionRate: total > 0 ? (converted / total) * 100 : 0,
            sources: tally(analyticsRows, getSource),
            statuses: tally(analyticsRows, (row) =>
                normalize(row.status, "Unknown"),
            ),
            tours: tally(analyticsRows, (row) =>
                normalize(row.tour, "Unspecified tour"),
            ),
        };
    }, [analyticsRows]);

    const sales = revenue?.[cashPeriod];
    const phrase =
        CASH_PERIODS.find((item) => item.value === cashPeriod)?.phrase ??
        "this month";

    const toVerify = cash?.awaitingVerification;
    const toPay = cash?.awaitingPaymentEnquiries;
    const outstanding = cash?.outstandingBalances;
    const fresh = enquiries?.newCount;

    const periodLabel =
        ANALYTICS_PERIODS.find((item) => item.value === analyticsDays)?.label ??
        "30 days";

    if (loading) {
        return (
            <main className="space-y-6 pb-10">
                <PageHeader
                    eyebrow="Business intelligence"
                    title="Analytics"
                    subtitle="A unified view of customer demand, sales performance and verified revenue."
                />
                <LoadingDashboard />
            </main>
        );
    }

    return (
        <main className="mx-auto w-full max-w-7xl space-y-7 pb-10">
            {/* HEADER */}

            <PageHeader
                eyebrow="Business intelligence"
                title="Analytics"
                subtitle="Understand customer demand, track your sales pipeline and monitor the money your business actually collects."
                action={
                    <div className="flex items-center gap-3">
                        {updatedAt && (
                            <span className="hidden text-xs text-muted-foreground sm:block">
                Updated{" "}
                                {updatedAt.toLocaleTimeString("en-KE", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
              </span>
                        )}

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => void load(true)}
                            disabled={refreshing}
                            className="gap-2"
                        >
                            <RefreshCw
                                className={cn(
                                    "h-3.5 w-3.5",
                                    refreshing && "animate-spin",
                                )}
                            />
                            Refresh
                        </Button>
                    </div>
                }
            />

            {/* REPORTING CONTROLS */}

            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
                <div>
                    <p className="text-sm font-semibold">Reporting overview</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        Select the period used for enquiry acquisition analytics.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />

                    <div
                        role="group"
                        aria-label="Enquiry analytics reporting period"
                        className="flex rounded-lg border border-border bg-muted/40 p-1"
                    >
                        {ANALYTICS_PERIODS.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                aria-pressed={analyticsDays === item.value}
                                onClick={() => setAnalyticsDays(item.value)}
                                className={cn(
                                    "rounded-md px-3 py-1.5 text-xs font-medium transition",
                                    analyticsDays === item.value
                                        ? "bg-background text-foreground shadow-sm"
                                        : "text-muted-foreground hover:text-foreground",
                                )}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* PARTIAL LOAD ERRORS */}

            {problems.length > 0 && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4"
                >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">
                            Some dashboard figures could not be updated.
                        </p>

                        <div className="mt-1 space-y-1">
                            {problems.map((problem, index) => (
                                <p
                                    key={index}
                                    className="break-words text-xs text-muted-foreground"
                                >
                                    {problem}
                                </p>
                            ))}
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void load(true)}
                        disabled={refreshing}
                    >
                        Retry
                    </Button>
                </div>
            )}

            {/* EXECUTIVE OVERVIEW */}

            <section className="space-y-4">
                <SectionHeading
                    eyebrow="Executive overview"
                    title="Customer acquisition"
                    description={`Enquiry performance over the last ${periodLabel}.`}
                    icon={Activity}
                />

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <MetricCard
                        title="Total enquiries"
                        value={
                            analytics ? formatNumber(analytics.total) : UNKNOWN
                        }
                        description="Recorded customer enquiries in this period."
                        icon={Users}
                        accent="bg-primary/10 text-primary"
                    />

                    <MetricCard
                        title="Accepted / converted"
                        value={
                            analytics ? formatNumber(analytics.converted) : UNKNOWN
                        }
                        description="Enquiries currently classified as converted."
                        icon={CheckCircle2}
                        accent="bg-emerald-500/10 text-emerald-600"
                    />

                    <MetricCard
                        title="Pending enquiries"
                        value={
                            analytics ? formatNumber(analytics.pending) : UNKNOWN
                        }
                        description="Leads that may need a response or follow-up."
                        icon={Clock3}
                        accent="bg-amber-500/10 text-amber-600"
                    />

                    <MetricCard
                        title="Conversion rate"
                        value={
                            analytics
                                ? `${analytics.conversionRate.toFixed(1)}%`
                                : UNKNOWN
                        }
                        description="Converted enquiries divided by total enquiries."
                        icon={BarChart3}
                        accent="bg-sky-500/10 text-sky-600"
                    />
                </div>
            </section>

            {/* VERIFIED CASH */}

            <section className="space-y-4">
                <SectionHeading
                    eyebrow="Financial performance"
                    title="Cash collected"
                    description="Money received and verified by your team. Amounts remain separated by currency."
                    icon={Wallet}
                />

                <CashLedger
                    cash={cash}
                    period={cashPeriod}
                    onPeriod={setCashPeriod}
                />
            </section>

            {/* SALES AND FOLLOW-UP */}

            <section className="space-y-4">
                <SectionHeading
                    eyebrow="Sales operations"
                    title="Revenue and pipeline"
                    description={`Sales performance and operational follow-ups for ${phrase}.`}
                    icon={TrendingUp}
                />

                <div className="grid gap-4 xl:grid-cols-2">
                    <Card className="overflow-hidden">
                        <div className="border-b border-border p-4 sm:p-5">
                            <h3 className="text-sm font-semibold">
                                Sales performance
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Booking and quotation activity.
                            </p>
                        </div>

                        <dl className="grid grid-cols-2 gap-px bg-border">
                            <Figure
                                label="Safaris sold"
                                value={whole(sales?.toursSold)}
                            />

                            <Figure
                                label="Enquiries"
                                value={whole(sales?.enquiryCount)}
                            />

                            <Figure
                                label="Completed booking value"
                                value={whole(sales?.actualRevenue)}
                            >
                                {cashPeriod === "thisMonth" &&
                                    revenue?.monthOverMonthChangePercent !== undefined && (
                                        <Trend
                                            percent={revenue.monthOverMonthChangePercent}
                                        />
                                    )}
                            </Figure>

                            <Figure
                                label="Open quote value"
                                value={whole(sales?.expectedRevenue)}
                            />
                        </dl>

                        <CardContent className="p-4 sm:px-5">
                            <p className="text-xs leading-5 text-muted-foreground">
                                Sales values are displayed as supplied by the revenue
                                API. If they combine currencies, treat them as indicative
                                totals rather than a single-currency financial figure.
                                Open quote value is potential sales, not collected revenue.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="overflow-hidden">
                        <div className="border-b border-border p-4 sm:p-5">
                            <h3 className="text-sm font-semibold">
                                Action required
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Items your team should review or follow up.
                            </p>
                        </div>

                        <ul className="divide-y divide-border">
                            <FollowUp
                                href="/payments"
                                title="Payment claims to verify"
                                detail={
                                    toVerify === 0
                                        ? "All submitted claims checked"
                                        : "Review against payment statements"
                                }
                                value={whole(toVerify)}
                                urgent={!!toVerify}
                            />

                            <FollowUp
                                href="/enquiries"
                                title="Accepted quotes awaiting payment"
                                detail="Follow up with customers"
                                value={whole(toPay)}
                                urgent={!!toPay}
                            />

                            <FollowUp
                                href="/bookings"
                                title="Outstanding booking balances"
                                detail="Active bookings, all dates"
                                value={
                                    outstanding === undefined
                                        ? UNKNOWN
                                        : outstanding.length === 0
                                            ? "None"
                                            : <Amounts items={outstanding} className="text-sm" />
                                }
                                urgent={!!outstanding?.length}
                            />

                            <FollowUp
                                href="/enquiries"
                                title="New enquiries"
                                detail={
                                    fresh === 0
                                        ? "No new enquiries waiting"
                                        : "Waiting for an initial response"
                                }
                                value={whole(fresh)}
                                urgent={!!fresh}
                            />
                        </ul>
                    </Card>
                </div>
            </section>

            {/* ACQUISITION AND DEMAND */}

            <section className="space-y-4">
                <SectionHeading
                    eyebrow="Customer intelligence"
                    title="Acquisition and demand"
                    description="See where enquiries originate, how they progress and which tours attract interest."
                    icon={Compass}
                />
                {analyticsRows && analytics && analytics.total > 0 && (
                    <Conversion rows={analyticsRows} total={analytics.total} />
                )}

                {analytics && analytics.total === 0 ? (
                    <Card className="border-dashed px-6 py-12 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                            <Compass className="h-6 w-6 text-primary" />
                        </div>

                        <h3 className="mt-4 text-base font-semibold">
                            Your next customer starts here
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                            No enquiries have been recorded during this period.
                            Share your tour pages and tagged campaign links to start
                            measuring customer interest.
                        </p>
                    </Card>
                ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                        <Breakdown
                            title="Traffic sources"
                            subtitle="Where your enquiries originate"
                            items={analytics?.sources ?? []}
                            icon={Send}
                        />

                        <Breakdown
                            title="Enquiry status"
                            subtitle="How leads progress through the pipeline"
                            items={analytics?.statuses ?? []}
                            icon={Activity}
                            variant="status"
                        />

                        <div className="lg:col-span-2">
                            <Breakdown
                                title="Popular tours"
                                subtitle="Tours generating the most enquiries"
                                items={analytics?.tours ?? []}
                                icon={Compass}
                            />
                        </div>
                    </div>
                )}
            </section>

            {/* INSIGHT */}

            {analytics && analytics.total > 0 && (
                <Card className="bg-muted/30 p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                            {analytics.pending > 0 ? (
                                <ArrowUpRight className="h-5 w-5" />
                            ) : (
                                <ArrowDownRight className="h-5 w-5" />
                            )}
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm font-semibold">
                                Sales pipeline insight
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                {analytics.pending > 0
                                    ? `${formatNumber(analytics.pending)} enquiries are currently in pending or open statuses. Prioritise first responses, quotation preparation and customer follow-ups.`
                                    : "Review converted enquiries and ensure quotations, bookings and payment completion are being followed through."}
                            </p>
                        </div>
                    </div>
                </Card>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <span>Kivana Trails & Safaris" · Business intelligence</span>
                <span>
          Enquiry reporting: last {periodLabel} · Cash reporting: {phrase}
        </span>
            </div>
        </main>
    );
}
