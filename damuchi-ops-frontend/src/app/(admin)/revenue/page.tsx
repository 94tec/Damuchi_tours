// app/(admin)/revenue/page.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ChevronRight, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import { toast } from "sonner";

import { tourAdminApi, type RevenueDashboardResponse } from "@/lib/tour-admin-api";
import { enquiryApi } from "@/lib/enquiry-api";
import { cashSummaryApi, type CashSummaryResponse, type CurrencyAmount } from "@/lib/cash-summary-api";
import type { EnquiryDashboardSummary } from "@/types/enquiry-types";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { cn, formatCurrency } from "@/lib/utils";

/* ============================================================
   CONSTANTS
============================================================ */

type Period = "today" | "thisWeek" | "thisMonth";

const PERIODS: { value: Period; label: string; phrase: string }[] = [
    { value: "today", label: "Today", phrase: "today" },
    { value: "thisWeek", label: "This week", phrase: "this week" },
    { value: "thisMonth", label: "This month", phrase: "this month" },
];

/** Shown when a figure couldn't be loaded, so a failure never reads as zero. */
const UNKNOWN = "—";

/* ============================================================
   CASH LEDGER
   The one bold element on the page: money actually received,
   with the three periods side by side as the selector.
============================================================ */

function Amounts({ items, className }: { items: CurrencyAmount[]; className?: string }) {
    return (
        <>
            {items.map((item) => (
                // One line per currency. Different currencies are never added together.
                <span key={item.currency} className={cn("block break-words tabular-nums", className)}>
                    {formatCurrency(item.amount, item.currency)}
                </span>
            ))}
        </>
    );
}

function CashLedger({
                        cash,
                        period,
                        onPeriod,
                    }: {
    cash: CashSummaryResponse | null;
    period: Period;
    onPeriod: (p: Period) => void;
}) {
    const selected = PERIODS.find((p) => p.value === period)!;
    const collected = cash?.[period].collected ?? [];
    const payments = collected.reduce((n, item) => n + item.count, 0);
    const lastMonth = cash?.lastMonth?.collected ?? [];

    return (
        <section aria-label="Cash collected" className="dark overflow-hidden rounded-2xl bg-card text-foreground shadow-lg">
            <div className="p-5 sm:p-7">
                <h2 className="font-sans text-sm font-medium text-muted-foreground">
                    Cash collected {selected.phrase}
                </h2>

                <p className="mt-2 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                    {!cash ? (
                        <span className="text-muted-foreground">{UNKNOWN}</span>
                    ) : collected.length === 0 ? (
                        <span className="text-muted-foreground">Nothing yet</span>
                    ) : (
                        <Amounts items={collected} />
                    )}
                </p>

                <p className="mt-3 text-xs text-muted-foreground">
                    {!cash
                        ? "Cash figures are unavailable right now."
                        : `${payments} verified ${payments === 1 ? "payment" : "payments"}`}
                </p>

                {period === "thisMonth" && lastMonth.length > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                        Last month:{" "}
                        {lastMonth.map((i) => formatCurrency(i.amount, i.currency)).join(" and ")}
                    </p>
                )}
            </div>

            <div role="group" aria-label="Choose period" className="grid grid-cols-3 border-t border-border">
                {PERIODS.map(({ value, label }) => {
                    const active = value === period;
                    const items = cash?.[value].collected ?? [];
                    return (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onPeriod(value)}
                            className={cn(
                                "relative min-h-16 min-w-0 border-l border-border px-3 py-3 text-left transition-colors first:border-l-0 sm:px-7",
                                active ? "bg-muted" : "hover:bg-muted/50"
                            )}
                        >
                            {active && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-accent" />}
                            <span className={cn("block text-xs", active ? "text-accent" : "text-muted-foreground")}>
                                {label}
                            </span>
                            <span className="mt-1 block text-[13px] font-semibold sm:text-sm">
                                {!cash ? UNKNOWN : items.length === 0 ? "0" : <Amounts items={items} />}
                            </span>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

/* ============================================================
   FOLLOW-UP LIST
============================================================ */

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
            <Link href={href} className="flex min-h-16 items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60 active:bg-muted sm:px-5">
                <span
                    aria-hidden
                    className={cn("h-2 w-2 shrink-0 rounded-full", urgent ? "bg-accent" : "bg-border")}
                />
                <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-tight">{title}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span>
                </span>
                <span className="max-w-[45%] text-right font-display text-lg font-medium tabular-nums">{value}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
        </li>
    );
}

/* ============================================================
   FIGURES
============================================================ */

function Figure({ label, value, children }: { label: string; value: string; children?: React.ReactNode }) {
    return (
        <div className="min-w-0 bg-card p-4 sm:p-5">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-1">
                <span className="block break-words font-display text-2xl font-medium tabular-nums tracking-tight">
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
        <span className={cn("mt-1 flex items-center gap-1 text-xs font-medium", up ? "text-success" : "text-destructive")}>
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {up ? "Up" : "Down"} {Math.abs(percent).toFixed(1)}% on last month
        </span>
    );
}

/* ============================================================
   PAGE
============================================================ */

function messageOf(reason: unknown, fallback: string) {
    return (reason as { message?: string } | undefined)?.message || fallback;
}

export default function RevenueDashboardPage() {
    const [revenue, setRevenue] = useState<RevenueDashboardResponse | null>(null);
    const [enquiries, setEnquiries] = useState<EnquiryDashboardSummary | null>(null);
    const [cash, setCash] = useState<CashSummaryResponse | null>(null);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [problems, setProblems] = useState<string[]>([]);
    const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
    const [period, setPeriod] = useState<Period>("thisMonth");

    const load = useCallback(async (isRefresh = false) => {
        if (isRefresh) setRefreshing(true);

        // Independent calls: one failing must not blank the whole page.
        const [r, e, c] = await Promise.allSettled([
            tourAdminApi.revenue(),
            enquiryApi.adminDashboardSummary(),
            cashSummaryApi.get(),
        ]);

        if (r.status === "fulfilled") setRevenue(r.value);
        if (e.status === "fulfilled") setEnquiries(e.value);
        if (c.status === "fulfilled") setCash(c.value);

        const failed: string[] = [];
        if (c.status === "rejected") failed.push(messageOf(c.reason, "Couldn't load cash figures."));
        if (r.status === "rejected") failed.push(messageOf(r.reason, "Couldn't load sales figures."));
        if (e.status === "rejected") failed.push(messageOf(e.reason, "Couldn't load enquiry figures."));
        setProblems(failed);

        if (failed.length === 3) toast.error(failed[0]);
        else setUpdatedAt(new Date());

        setLoading(false);
        setRefreshing(false);
    }, []);

    useEffect(() => {
        void load();
    }, [load]);

    const header = (
        <PageHeader
            eyebrow="Revenue"
            title="Money in and money owed"
            subtitle="Payments your team has verified, what still needs chasing, and demand. Periods follow Nairobi time."
            action={
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => void load(true)} disabled={loading || refreshing} className="gap-2">
                        <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
                        Refresh
                    </Button>
                    {updatedAt && (
                        <span className="text-xs text-muted-foreground sm:hidden">
                            Updated {updatedAt.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                    )}
                </div>
            }
        />
    );

    if (loading) {
        return (
            <div className="space-y-5 sm:space-y-6">
                {header}
                <Skeleton className="h-64 rounded-2xl" />
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                    <Skeleton className="h-72 rounded-xl" />
                    <Skeleton className="h-72 rounded-xl" />
                </div>
            </div>
        );
    }

    const sales = revenue?.[period];
    const phrase = PERIODS.find((p) => p.value === period)!.phrase;
    const toVerify = cash?.awaitingVerification;
    const toPay = cash?.awaitingPaymentEnquiries;
    const outstanding = cash?.outstandingBalances;
    const fresh = enquiries?.newCount;
    const whole = (n: number | undefined) => (n === undefined ? UNKNOWN : Math.round(n).toLocaleString("en-KE"));

    return (
        <div className="space-y-5 sm:space-y-6 lg:pb-10">
            {header}

            {problems.length > 0 && (
                <div role="alert" className="flex items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                    <div className="min-w-0 text-xs">
                        <p className="font-semibold">Some figures couldn&apos;t be updated. Tap Refresh to try again.</p>
                        {problems.map((m, i) => (
                            <p key={i} className="mt-0.5 break-words text-muted-foreground">{m}</p>
                        ))}
                    </div>
                </div>
            )}

            <CashLedger cash={cash} period={period} onPeriod={setPeriod} />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <Card className="overflow-hidden">
                    <h2 className="px-4 pb-2 pt-4 text-base font-medium sm:px-5 sm:pt-5">To follow up</h2>
                    <ul className="divide-y divide-border">
                        <FollowUp
                            href="/payments"
                            title="Payment claims to verify"
                            detail={toVerify === 0 ? "All checked" : "Check each against the statement"}
                            value={whole(toVerify)}
                            urgent={!!toVerify}
                        />
                        <FollowUp
                            href="/enquiries"
                            title="Accepted quotes not yet paid"
                            detail="Remind the customer to pay"
                            value={whole(toPay)}
                            urgent={!!toPay}
                        />
                        <FollowUp
                            href="/bookings"
                            title="Balances outstanding"
                            detail="Active bookings, all dates"
                            value={
                                !outstanding ? UNKNOWN : outstanding.length === 0 ? "None" : <Amounts items={outstanding} className="text-base" />
                            }
                            urgent={!!outstanding?.length}
                        />
                        <FollowUp
                            href="/enquiries"
                            title="New enquiries"
                            detail={fresh === 0 ? "None waiting" : "Waiting for a first reply"}
                            value={whole(fresh)}
                            urgent={!!fresh}
                        />
                    </ul>
                </Card>

                <Card className="flex flex-col overflow-hidden">
                    <h2 className="px-4 pb-3 pt-4 text-base font-medium sm:px-5 sm:pt-5">Sales and demand {phrase}</h2>
                    <dl className="grid flex-1 grid-cols-2 gap-px border-y border-border bg-border">
                        <Figure label="Safaris sold" value={whole(sales?.toursSold)} />
                        <Figure label="Enquiries" value={whole(sales?.enquiryCount)} />
                        <Figure label="Completed bookings value" value={whole(sales?.actualRevenue)}>
                            {period === "thisMonth" && revenue?.monthOverMonthChangePercent !== undefined && (
                                <Trend percent={revenue.monthOverMonthChangePercent} />
                            )}
                        </Figure>
                        <Figure label="Open quote value" value={whole(sales?.expectedRevenue)} />
                    </dl>
                    <CardContent className="p-4 text-xs text-muted-foreground sm:px-5">
                        The two values add different currencies together, so use them as a guide only.
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
