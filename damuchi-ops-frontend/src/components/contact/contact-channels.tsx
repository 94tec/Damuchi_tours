"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

import { CONTACT, whatsappUrl } from "@/lib/contact/contact";

const CHANNELS = [
    {
        name: "WhatsApp",
        note: "Quick questions and photos, available daily",
        value: CONTACT.phoneDisplay,
        copy: CONTACT.phone,
        href: whatsappUrl("Hi Kivana Trails, I'd like to plan a trip."),
        action: "Open chat",
        icon: MessageCircle,
        external: true,
    },
    {
        name: "Phone",
        note: "Talk it through with our team",
        value: CONTACT.phoneDisplay,
        copy: CONTACT.phone,
        href: `tel:${CONTACT.phone}`,
        action: "Call",
        icon: Phone,
        external: false,
    },
    {
        name: "Email",
        note: "Itineraries, documents and group bookings",
        value: CONTACT.infoEmail,
        copy: CONTACT.infoEmail,
        href: `mailto:${CONTACT.infoEmail}`,
        action: "Write",
        icon: Mail,
        external: false,
    },
];

export function ContactChannels() {
    const [copied, setCopied] = useState<string | null>(null);

    async function copy(name: string, text: string) {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(name);
            toast.success(`${name} details copied.`);
            window.setTimeout(() => setCopied(null), 2000);
        } catch {
            toast.error("Couldn't copy. Select the text and copy it instead.");
        }
    }

    return (
        <ul className="border-t border-foreground/15">
            {CHANNELS.map(({ name, note, value, copy: text, href, action, icon: Icon, external }) => (
                <li
                    key={name}
                    className="group relative grid gap-x-8 gap-y-3 border-b border-foreground/15 py-7 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-center md:py-9"
                >
                    {/* Clay rule that draws across on hover or focus */}
                    <span
                        aria-hidden="true"
                        className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent group-focus-within:scale-x-100 group-hover:scale-x-100 motion-safe:transition-transform motion-safe:duration-700"
                    />
                    <div>
                        <h3 className="flex items-center gap-2.5 text-base font-semibold">
                            <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                            {name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{note}</p>
                    </div>

                    <p className="break-all font-display text-2xl tabular-nums lining-nums sm:text-3xl lg:text-4xl">
                        {value}
                    </p>

                    <div className="flex items-center gap-2">
                        <a
                            href={href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="inline-flex h-11 min-w-[7.5rem] items-center justify-center rounded-full border border-foreground/25 px-5 text-sm font-semibold transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            {action}
                        </a>
                        <button
                            type="button"
                            onClick={() => copy(name, text)}
                            aria-label={`Copy ${name} details`}
                            className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                            {copied === name ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
