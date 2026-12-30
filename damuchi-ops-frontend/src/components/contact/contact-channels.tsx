
"use client";

import { useState } from "react";
import {
    Check,
    Copy,
    Mail,
    MessageCircle,
    Phone,
    ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";

import {
    CONTACT,
    whatsappUrl,
} from "@/lib/contact/contact";

const CHANNELS = [
    {
        name: "WhatsApp",
        note: "Quick questions and travel assistance",
        value: CONTACT.phoneDisplay,
        copy: CONTACT.phone,
        href: whatsappUrl("Hi Kivana Trails, I'd like assistance with a trip."),
        action: "Start a conversation",
        icon: MessageCircle,
        external: true,
    },
    {
        name: "Phone",
        note: "Speak directly with our team",
        value: CONTACT.phoneDisplay,
        copy: CONTACT.phone,
        href: `tel:${CONTACT.phone}`,
        action: "Call our team",
        icon: Phone,
        external: false,
    },
    {
        name: "Email",
        note: "Quotations, documents and detailed enquiries",
        value: CONTACT.infoEmail,
        copy: CONTACT.infoEmail,
        href: `mailto:${CONTACT.infoEmail}`,
        action: "Send an email",
        icon: Mail,
        external: false,
    },
] as const;

export function ContactChannels() {
    const [copied, setCopied] = useState<string | null>(null);

    async function copy(name: string, text: string) {
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard unavailable");
            }

            await navigator.clipboard.writeText(text);

            setCopied(name);
            toast.success(`${name} details copied to clipboard.`);
            window.setTimeout(() => {
                setCopied((current) => current === name ? null : current);
            }, 2200);
        } catch {
            toast.error(
                "Unable to copy automatically. Please select and copy the contact details.",
            );
        }
    }

    return (
        <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
            {CHANNELS.map(
                ({
                     name,
                     note,
                     value,
                     copy: copyValue,
                     href,
                     action,
                     icon: Icon,
                     external,
                 }) => {
                    const isCopied = copied === name;

                    return (
                        <li
                            key={name}
                            className="group relative py-7 sm:py-8"
                        >
                            <div
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 group-focus-within:scale-x-100"
                            />

                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex min-w-0 items-center gap-3.5">
                                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/5 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                                            <Icon
                                                className="h-5 w-5"
                                                aria-hidden="true"
                                            />
                                        </span>

                                        <div className="min-w-0">
                                            <h3 className="text-base font-semibold text-foreground">
                                                {name}
                                            </h3>

                                            <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                                                {note}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => copy(name, copyValue)}
                                        aria-label={
                                            isCopied
                                                ? `${name} details copied`
                                                : `Copy ${name} details`
                                        }
                                        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-foreground/15 px-3 text-xs font-medium text-muted-foreground transition-all hover:border-accent/50 hover:bg-accent/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                    >
                                        {isCopied ? (
                                            <Check
                                                className="h-4 w-4 text-accent"
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <Copy
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        )}

                                        <span>
                                            {isCopied ? "Copied" : "Copy"}
                                        </span>
                                    </button>
                                </div>

                                <div className="flex flex-col gap-4 pl-0 sm:flex-row sm:items-center sm:justify-between sm:pl-[3.875rem]">
                                    <p className="break-all font-display text-xl tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                                        {value}
                                    </p>

                                    <a
                                        href={href}
                                        {...(
                                            external
                                                ? {
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                }
                                                : {}
                                        )}
                                        className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-foreground/25 px-5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:self-center"
                                    >
                                        {action}

                                        <ArrowUpRight
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>
                        </li>
                    );
                },
            )}
        </ul>
    );
}
