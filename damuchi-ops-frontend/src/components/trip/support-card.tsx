import { Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { mailtoUrl, whatsappUrl } from "@/lib/contact/contact";

export interface SupportCardProps {
    title: string;
    text: string;
    /** inline: text left, buttons right on wide screens. stacked: buttons under the text. */
    layout?: "inline" | "stacked";
    className?: string;
}

/** Contact card used by the enquiry and booking pages. Details live in lib/contact.ts. */
export function SupportCard({
                                title,
                                text,
                                layout = "inline",
                                className = "",
                            }: SupportCardProps) {
    const inline = layout === "inline";

    return (
        <section
            className={`rounded-2xl border border-border/70 bg-gradient-to-br from-muted/40 to-background p-5 sm:p-6 ${className}`}
        >
            <div
                className={
                    inline
                        ? "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                        : ""
                }
            >
                <div>
                    <p className="font-semibold text-foreground">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>

                <div className={`grid grid-cols-2 gap-2 ${inline ? "sm:flex" : "mt-4"}`}>
                    <Button variant="outline" size="sm" className="h-10 rounded-xl bg-background" asChild>
                        <a href={mailtoUrl()}>
                            <Mail className="h-3.5 w-3.5" />
                            Email us
                        </a>
                    </Button>

                    <Button variant="outline" size="sm" className="h-10 rounded-xl bg-background" asChild>
                        <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                        </a>
                    </Button>
                </div>
            </div>
        </section>
    );
}