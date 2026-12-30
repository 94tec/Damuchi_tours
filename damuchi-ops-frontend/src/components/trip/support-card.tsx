import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { mailtoUrl, whatsappUrl } from "@/lib/contact/contact";

export interface SupportCardProps {
    title: string;
    text: string;
    /** inline: text left, buttons right on wide screens. stacked: buttons under the text. */
    layout?: "inline" | "stacked";
    className?: string;
}

/** Contact card used by the enquiry and booking pages. Details live in lib/contact/contact.ts. */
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
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 gap-2 rounded-xl bg-background hover:border-[#FF6B35]/50 hover:bg-[#FF6B35]/10"
                        asChild
                    >
                        <a href={mailtoUrl()}>
                            <Mail className="h-4 w-4 text-[#FF6B35]" aria-hidden="true" />
                            Email us
                        </a>
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        className="h-10 gap-2 rounded-xl bg-background hover:border-[#25D366]/50 hover:bg-[#25D366]/10"
                        asChild
                    >
                        <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                            <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                            WhatsApp
                        </a>
                    </Button>
                </div>
            </div>
        </section>
    );
}