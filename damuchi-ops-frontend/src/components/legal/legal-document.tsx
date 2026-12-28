import Link from "next/link";

import { PrintButton } from "@/components/legal/print-button";
import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";
import { CONTACT } from "@/lib/contact/contact";
import { LEGAL } from "@/lib/legal/legal";

export interface Clause {
    id: string;
    title: string;
    /** The clause in one plain sentence. The full text below is what applies. */
    summary: string;
    body: React.ReactNode;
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

// A printed copy should be the document alone.
const PRINT_CSS = `@media print {
  body header, body footer, body nav, main > section:first-of-type { display: none !important; }
  .legal-title { display: block !important; }
}`;

export function LegalDocument({ title, description, path, clauses }: LegalDocumentProps) {
    const identity = [
        LEGAL.entityName,
        LEGAL.registrationNumber && `Registration ${LEGAL.registrationNumber}`,
        LEGAL.address,
        LEGAL.odpcNumber && `Data controller certificate ${LEGAL.odpcNumber}`,
    ].filter(Boolean);

    return (
        <MarketingPage title={title} description={description} wide closingBand={false} >
            <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />

            <div className={`${SHELL} pb-20 pt-10 sm:pb-28`}>
                <h1 className={`${DISPLAY} legal-title hidden text-3xl`}>
                    {title}, {LEGAL.entityName}
                </h1>

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
                    <nav aria-label="Legal documents" className="flex gap-2">
                        {DOCUMENTS.map((doc) => (
                            <Link
                                key={doc.href}
                                href={doc.href}
                                aria-current={doc.href === path ? "page" : undefined}
                                className="rounded-full border border-accent/40 px-5 py-2 text-sm font-medium hover:border-accent aria-[current=page]:border-accent aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                {doc.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="flex flex-wrap items-center gap-4 print:hidden">
                        <p className="text-sm text-muted-foreground">Last updated {LEGAL.lastUpdated}</p>
                        <PrintButton />
                    </div>
                </div>

                {!LEGAL.reviewed && (
                    <p className="mt-6 rounded-xl border border-accent/50 bg-accent/10 px-5 py-4 text-sm leading-6">
                        This is a draft awaiting legal review. Contact us before relying on it.
                    </p>
                )}

                <div className="mt-10 grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
                    <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
                        <ol className="columns-1 border-l border-accent/30 sm:columns-2 lg:columns-1">
                            {clauses.map((clause, index) => (
                                <li key={clause.id}>
                                    <a
                                        href={`#${clause.id}`}
                                        className="flex gap-3 py-2 pl-4 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                    >
                                        <span className="w-5 shrink-0 tabular-nums">{index + 1}.</span>
                                        {clause.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>

                    <div className="min-w-0 max-w-3xl">
                        {clauses.map((clause, index) => (
                            <section
                                key={clause.id}
                                id={clause.id}
                                aria-labelledby={`${clause.id}-heading`}
                                className="scroll-mt-28 border-t border-border py-10 first:border-t-0 first:pt-0"
                            >
                                <h2 id={`${clause.id}-heading`} className={`${DISPLAY} text-3xl tracking-tight`}>
                                    <span className="text-accent">{index + 1}.</span> {clause.title}
                                </h2>
                                <p className={`${DISPLAY} mt-4 border-l-2 border-accent pl-4 text-lg italic leading-8`}>
                                    {clause.summary}
                                </p>
                                <div className="mt-5 space-y-4 leading-7 text-muted-foreground">{clause.body}</div>
                            </section>
                        ))}

                        <div className="border-t border-border pt-8 leading-7">
                            <p className="font-semibold">{identity.join(". ")}</p>
                            <p className="text-muted-foreground">
                                <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-4">{CONTACT.email}</a>
                                {" or "}
                                <a href={`tel:${CONTACT.phone}`} className="underline underline-offset-4">{CONTACT.phoneDisplay}</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </MarketingPage>
    );
}