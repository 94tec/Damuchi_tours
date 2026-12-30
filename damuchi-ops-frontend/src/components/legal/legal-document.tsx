
import type { ReactNode } from "react";
import Link from "next/link";

import { PrintButton } from "@/components/legal/print-button";
import {
    DISPLAY,
    MarketingPage,
    SHELL,
} from "@/components/marketing/marketing-page";
import { CONTACT } from "@/lib/contact/contact";
import { LEGAL } from "@/lib/legal/legal";

export interface Clause {
    id: string;
    title: string;
    summary: string;
    body: ReactNode;
}

interface LegalDocumentProps {
    title: string;
    description: string;
    path: "/privacy" | "/terms";
    clauses: Clause[];
}

const DOCUMENTS = [
    { href: "/terms", label: "Terms of service" },
    { href: "/privacy", label: "Privacy policy" },
] as const;

const PRINT_CSS = `
@media print {
    @page {
        size: A4;
        margin: 18mm 16mm;
    }

    html, body {
        background: white !important;
        color: #171717 !important;
        font-size: 10pt !important;
    }

    body header,
    body footer,
    body nav,
    .print-hidden,
    .legal-marketing-header {
        display: none !important;
    }

    .legal-print-root {
        width: 100% !important;
        max-width: none !important;
        padding: 0 !important;
        margin: 0 !important;
    }

    .legal-title {
        display: block !important;
        font-size: 24pt !important;
        margin-bottom: 10mm !important;
    }

    .legal-content {
        display: block !important;
        max-width: none !important;
    }

    .legal-content section {
        display: block !important;
        break-inside: auto;
        page-break-inside: auto;
        padding-top: 7mm !important;
        padding-bottom: 7mm !important;
    }

    .legal-content h2,
    .legal-content h3 {
        break-after: avoid;
        page-break-after: avoid;
        color: #171717 !important;
    }

    .legal-content p,
    .legal-content li {
        color: #333 !important;
        orphans: 3;
        widows: 3;
    }

    .legal-content a {
        color: #171717 !important;
        text-decoration: underline !important;
    }

    .legal-content .legal-summary {
        border-color: #999 !important;
        color: #333 !important;
    }

    .legal-content .legal-identity {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    a {
        overflow-wrap: anywhere;
    }
}
`;

export function LegalDocument({
                                  title,
                                  description,
                                  path,
                                  clauses,
                              }: LegalDocumentProps) {
    const identity = [
        LEGAL.entityName,
        LEGAL.registrationNumber &&
        `Registration number: ${LEGAL.registrationNumber}`,
        LEGAL.address,
        LEGAL.odpcNumber &&
        `Data controller certificate: ${LEGAL.odpcNumber}`,
    ].filter(Boolean);

    return (
        <MarketingPage
            title={title}
            description={description}
            wide
            closingBand={false}
        >
            <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

            <div className={`${SHELL} legal-print-root pb-20 pt-8 sm:pb-28 sm:pt-12`}>
                {/* Print-only document heading */}
                <div className="legal-title hidden">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        {LEGAL.entityName}
                    </p>

                    <h1 className={`${DISPLAY} text-3xl tracking-tight`}>
                        {title}
                    </h1>

                    <p className="mt-3 text-sm text-neutral-600">
                        Last updated: {LEGAL.lastUpdated}
                    </p>
                </div>

                {/* Document navigation */}
                <div className="print-hidden flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                            Legal information
                        </p>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Your information and booking conditions.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <nav
                            aria-label="Legal documents"
                            className="flex flex-wrap gap-2"
                        >
                            {DOCUMENTS.map((doc) => {
                                const active = doc.href === path;

                                return (
                                    <Link
                                        key={doc.href}
                                        href={doc.href}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={[
                                            "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                            active
                                                ? "border-accent bg-accent text-accent-foreground shadow-sm"
                                                : "border-border bg-card text-muted-foreground hover:border-accent/60 hover:text-foreground",
                                        ].join(" ")}
                                    >
                                        {doc.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="hidden h-6 w-px bg-border sm:block" />

                        <PrintButton />
                    </div>
                </div>

                {/* Document status */}
                {!LEGAL.reviewed && (
                    <div
                        role="status"
                        className="print-hidden mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5"
                    >
                        <p className="text-sm font-semibold text-foreground">
                            Document awaiting legal review
                        </p>

                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            This document is currently a draft. Please contact
                            our team if you need clarification before relying
                            on these terms.
                        </p>
                    </div>
                )}

                {/* Document introduction */}
                <div className="print-hidden relative mt-10 overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-9">
                    <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-accent/15" />

                    <div className="relative max-w-2xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            {LEGAL.entityName}
                        </p>

                        <h2 className={`${DISPLAY} mt-4 text-3xl tracking-tight sm:text-4xl`}>
                            {title}
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                            {description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                            <span>
                                {clauses.length} document sections
                            </span>

                            <span className="h-1 w-1 rounded-full bg-accent" />

                            <span>
                                Updated {LEGAL.lastUpdated}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Document content */}
                <div className="mt-10 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
                    {/* Contents */}
                    <aside className="print-hidden lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
                        <div className="rounded-2xl border border-border bg-card/60 p-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                In this document
                            </p>

                            <ol className="mt-4 space-y-1">
                                {clauses.map((clause, index) => (
                                    <li key={clause.id}>
                                        <a
                                            href={`#${clause.id}`}
                                            className="group flex items-start gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                        >
                                            <span className="mt-0.5 w-5 shrink-0 text-xs tabular-nums text-accent">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <span className="leading-5">
                                                {clause.title}
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ol>

                            <div className="mt-5 border-t border-border pt-4">
                                <p className="text-xs leading-5 text-muted-foreground">
                                    Questions about this document?
                                </p>

                                <Link
                                    href="/contact"
                                    className="mt-2 inline-flex text-sm font-semibold text-foreground underline decoration-accent underline-offset-4 hover:text-accent"
                                >
                                    Contact our team
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* Main legal clauses */}
                    <div className="legal-content min-w-0 max-w-3xl">
                        {clauses.map((clause, index) => (
                            <section
                                key={clause.id}
                                id={clause.id}
                                aria-labelledby={`${clause.id}-heading`}
                                className="scroll-mt-28 border-t border-border py-9 first:border-t-0 first:pt-0 sm:py-11"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-sm font-semibold tabular-nums text-accent">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div className="min-w-0">
                                        <h2
                                            id={`${clause.id}-heading`}
                                            className={`${DISPLAY} text-2xl tracking-tight sm:text-3xl`}
                                        >
                                            {clause.title}
                                        </h2>
                                    </div>
                                </div>

                                <p className="legal-summary mt-5 rounded-r-xl border-l-2 border-accent bg-accent/5 px-5 py-4 text-base leading-7 text-foreground/85">
                                    {clause.summary}
                                </p>

                                <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
                                    {clause.body}
                                </div>
                            </section>
                        ))}

                        {/* Company identity */}
                        <div className="legal-identity border-t border-border pt-8">
                            <p className={`${DISPLAY} text-xl text-foreground`}>
                                {LEGAL.entityName}
                            </p>

                            <div className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                                {identity.slice(1).map((item) => (
                                    <p key={item}>{item}</p>
                                ))}

                                <p>
                                    <a
                                        href={`mailto:${CONTACT.email}`}
                                        className="underline underline-offset-4 hover:text-foreground"
                                    >
                                        {CONTACT.email}
                                    </a>

                                    <span className="px-2">·</span>

                                    <a
                                        href={`tel:${CONTACT.phone}`}
                                        className="underline underline-offset-4 hover:text-foreground"
                                    >
                                        {CONTACT.phoneDisplay}
                                    </a>
                                </p>
                            </div>

                            <p className="print-hidden mt-6 text-xs text-muted-foreground">
                                Thank you for choosing {LEGAL.entityName}.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </MarketingPage>
    );
}
