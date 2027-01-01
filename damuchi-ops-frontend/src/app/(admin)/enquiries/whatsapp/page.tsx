"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
    MessageCircle,
    RefreshCw,
    Search,
    ChevronLeft,
    ChevronRight,
    UserRound,
    CalendarDays,
    Users,
    FileText,
    Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppEnquiryForm } from "@/components/landing/enquiry/whatsapp-enquiry-form";
import { QuickQuote } from "@/components/landing/enquiry/quick-quote";
import { enquiryApi } from "@/lib/enquiry-api";
import { tourAdminApi } from "@/lib/tour-admin-api";
import type {
    EnquirySummaryResponse,
    PagedResponse,
} from "@/types/enquiry-types";

const PAGE_SIZE = 10;

function formatDate(value?: string) {
    if (!value) return "Date not specified";

    return new Intl.DateTimeFormat("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(new Date(value));
}

function statusStyle(status: string) {
    switch (status) {
        case "NEW":
            return "bg-blue-500/10 text-blue-600";
        case "CONTACTED":
            return "bg-amber-500/10 text-amber-600";
        case "QUOTED":
            return "bg-violet-500/10 text-violet-600";
        case "ACCEPTED":
            return "bg-emerald-500/10 text-emerald-600";
        case "CONVERTED":
        case "COMPLETED":
            return "bg-green-500/10 text-green-600";
        case "LOST":
        case "ARCHIVED":
            return "bg-muted text-muted-foreground";
        default:
            return "bg-muted text-muted-foreground";
    }
}

export default function WhatsAppDeskPage() {
    const [tours, setTours] = useState<{ id: string; name: string }[]>([]);
    const [enquiries, setEnquiries] = useState<EnquirySummaryResponse[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [showForm, setShowForm] = useState(true);
    const [reloadKey, setReloadKey] = useState(0);

    const loadEnquiries = useCallback(async () => {
        try {
            setLoading(true);

            const result: PagedResponse<EnquirySummaryResponse> =
                await enquiryApi.adminSearch({
                    page,
                    size: PAGE_SIZE,
                    search: search || undefined,
                });

            setEnquiries(result.content ?? []);
            setTotalPages(result.totalPages ?? 0);
            setTotalElements(result.totalElements ?? 0);
        } catch (error) {
            console.error("Failed to load WhatsApp enquiries:", error);
            toast.error("Couldn't load enquiries.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [page, search]);

    useEffect(() => {
        tourAdminApi
            .listTours({ size: 100 })
            .then((data) => setTours(data.content ?? []))
            .catch(() => toast.error("Couldn't load tours."));
    }, []);

    // Load the saved enquiry ID from the URL when the page is reopened.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const enquiryId = params.get("enquiry");

        if (enquiryId) setSelectedId(enquiryId);
    }, []);

    useEffect(() => {
        void loadEnquiries();
    }, [loadEnquiries, reloadKey]);

    function selectEnquiry(id: string) {
        setSelectedId(id);

        const url = new URL(window.location.href);
        url.searchParams.set("enquiry", id);
        window.history.replaceState({}, "", url.toString());
    }

    function clearSelection() {
        setSelectedId(null);

        const url = new URL(window.location.href);
        url.searchParams.delete("enquiry");
        window.history.replaceState({}, "", url.toString());
    }

    async function handleSave(data: Parameters<typeof enquiryApi.adminCreateWhatsApp>[0]) {
        const saved = await enquiryApi.adminCreateWhatsApp(data);

        setShowForm(false);
        setPage(0);
        setSearch("");
        setSearchInput("");
        setSelectedId(saved.id);

        const url = new URL(window.location.href);
        url.searchParams.set("enquiry", saved.id);
        window.history.replaceState({}, "", url.toString());

        setReloadKey((value) => value + 1);
        toast.success("WhatsApp enquiry saved successfully.");
    }

    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPage(0);
        setSearch(searchInput.trim());
    }

    return (
        <main className="mx-auto max-w-7xl space-y-8 p-4 pb-16 sm:p-6 lg:p-8">
            {/* Header */}
            <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
                            <MessageCircle className="h-4 w-4" />
                            CUSTOMER RELATIONS
                        </div>

                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                            WhatsApp enquiry desk
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                            Capture customer conversations, manage enquiries,
                            prepare professional safari quotations and follow
                            each customer through booking.
                        </p>
                    </div>

                    <Button
                        onClick={() => {
                            clearSelection();
                            setShowForm((value) => !value);
                        }}
                        className="shrink-0"
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        New enquiry
                    </Button>
                </div>

                <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-border bg-background/70 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Saved enquiries
                        </p>
                        <p className="mt-2 text-3xl font-semibold tabular-nums">
                            {totalElements}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-background/70 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Current page
                        </p>
                        <p className="mt-2 text-3xl font-semibold tabular-nums">
                            {totalPages ? page + 1 : 0}
                            <span className="ml-1 text-base text-muted-foreground">
                                / {totalPages}
                            </span>
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-background/70 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Workspace
                        </p>
                        <p className="mt-2 text-lg font-semibold">
                            Enquiries & quotes
                        </p>
                    </div>
                </div>
            </section>

            {/* New enquiry form */}
            {showForm && (
                <section className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Capture WhatsApp enquiry
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Record the customer's details and travel requirements.
                        </p>
                    </div>

                    <WhatsAppEnquiryForm
                        tours={tours}
                        onSave={handleSave}
                    />
                </section>
            )}

            {/* Enquiry list */}
            <section className="space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="text-2xl font-semibold">
                            Saved enquiries
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Select an enquiry to review customer details and manage its quote.
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        disabled={loading}
                        onClick={() => {
                            setRefreshing(true);
                            setReloadKey((value) => value + 1);
                        }}
                    >
                        <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
                        Refresh
                    </Button>
                </div>

                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            value={searchInput}
                            onChange={(event) => setSearchInput(event.target.value)}
                            placeholder="Search customer name, email or phone..."
                            className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                        />
                    </div>

                    <Button type="submit" className="h-11">
                        Search
                    </Button>
                </form>

                <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                    <div className="space-y-3">
                        {loading ? (
                            <div className="rounded-2xl border border-border p-8 text-center text-sm text-muted-foreground">
                                Loading enquiries...
                            </div>
                        ) : enquiries.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                                <FileText className="mx-auto h-8 w-8 text-muted-foreground" />
                                <p className="mt-3 font-medium">No enquiries found</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Save a new WhatsApp enquiry or change your search.
                                </p>
                            </div>
                        ) : (
                            enquiries.map((enquiry) => {
                                const selected = selectedId === enquiry.id;

                                return (
                                    <button
                                        key={enquiry.id}
                                        type="button"
                                        onClick={() => selectEnquiry(enquiry.id)}
                                        className={`w-full rounded-2xl border p-4 text-left transition-all ${
                                            selected
                                                ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                                                : "border-border bg-card hover:border-primary/40 hover:bg-muted/30"
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="truncate font-semibold">
                                                    {enquiry.fullName}
                                                </p>
                                                <p className="mt-1 truncate text-sm text-muted-foreground">
                                                    {enquiry.tourName}
                                                </p>
                                            </div>

                                            <span
                                                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${statusStyle(enquiry.status)}`}
                                            >
                                                {enquiry.status}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <CalendarDays className="h-3.5 w-3.5" />
                                                {formatDate(enquiry.createdDate)}
                                            </span>

                                            {enquiry.assignedTo && (
                                                <span className="flex items-center gap-1">
                                                    <UserRound className="h-3.5 w-3.5" />
                                                    Assigned
                                                </span>
                                            )}
                                        </div>

                                        {selected && (
                                            <p className="mt-3 text-xs font-semibold text-primary">
                                                SELECTED · OPENING WORKSPACE
                                            </p>
                                        )}
                                    </button>
                                );
                            })
                        )}

                        {/* Pagination */}
                        <div className="flex items-center justify-between border-t border-border pt-4">
                            <p className="text-xs text-muted-foreground">
                                Page {totalPages ? page + 1 : 0} of {totalPages}
                            </p>

                            <div className="flex gap-2">
                                <Button
                                    size="icon"
                                    variant="outline"
                                    disabled={page <= 0 || loading}
                                    onClick={() => setPage((value) => value - 1)}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>

                                <Button
                                    size="icon"
                                    variant="outline"
                                    disabled={page + 1 >= totalPages || loading}
                                    onClick={() => setPage((value) => value + 1)}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Selected enquiry workspace */}
                    <div className="min-w-0">
                        {selectedId ? (
                            <QuickQuote
                                key={selectedId}
                                enquiryId={selectedId}
                                onUpdated={() => setReloadKey((value) => value + 1)}
                            />
                        ) : (
                            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                                <Users className="h-10 w-10 text-muted-foreground" />
                                <h3 className="mt-4 font-semibold">
                                    Select an enquiry
                                </h3>
                                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                                    Choose a customer from the list to open their
                                    enquiry details, generate a quotation and
                                    continue the booking process.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}