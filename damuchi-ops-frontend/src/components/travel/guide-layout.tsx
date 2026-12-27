import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";

export interface GuideSection {
    id: string;
    title: string;
    body: React.ReactNode;
}

interface GuideLayoutProps {
    title: string;
    description: string;
    sections: GuideSection[];
    /** Shown under the last section, e.g. when the rules were checked. */
    note?: React.ReactNode;
}

/** Long-form reference page: a section index that stays put beside the reading column. */
export function GuideLayout({ title, description, sections, note }: GuideLayoutProps) {
    return (
        <MarketingPage title={title} description={description} wide>
            <div className={`${SHELL} grid gap-10 pt-12 sm:pt-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16`}>
                <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
                    <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-l lg:border-accent/30">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    className="block rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:rounded-none lg:border-0 lg:py-2.5"
                                >
                                    {section.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="min-w-0 max-w-3xl">
                    {sections.map((section) => (
                        <section
                            key={section.id}
                            id={section.id}
                            aria-labelledby={`${section.id}-heading`}
                            className="scroll-mt-28 border-t border-border py-10 first:border-t-0 first:pt-0"
                        >
                            <h2 id={`${section.id}-heading`} className={`${DISPLAY} text-3xl tracking-tight`}>
                                {section.title}
                            </h2>
                            <div className="mt-5 space-y-4 leading-7 text-muted-foreground">{section.body}</div>
                        </section>
                    ))}
                    {note && <div className="border-t border-border pt-6 text-sm leading-6 text-muted-foreground">{note}</div>}
                </div>
            </div>
        </MarketingPage>
    );
}

export function Bullets({ items }: { items: React.ReactNode[] }) {
    return (
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline decoration-accent underline-offset-4 hover:text-accent"
        >
            {children}
        </a>
    );
}