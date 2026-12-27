import type { Metadata } from "next";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { EnquiryBand } from "@/components/landing/enquiry/enquiry-band";
import { ArchWindow } from "@/components/contact/arch-window";
import { ContactChannels } from "@/components/contact/contact-channels";
import { CONTACT, whatsappUrl } from "@/lib/contact/contact";

export const metadata: Metadata = {
    title: "Contact us",
    description:
        "Reach Kivana Trails & Safaris by WhatsApp, phone or email, or send an enquiry for a tailored East African safari.",
    alternates: { canonical: "/contact" },
};

// The loaded display face. (Tailwind's font-display points at a variable layout.tsx doesn't set.)
const DISPLAY = "font-[family-name:var(--font-playfair)]";

const STEPS = [
    {
        title: "You send an enquiry",
        text: "Pick a journey and tell us your dates, group size and what matters to you.",
    },
    {
        title: "We reply",
        text: "Usually within 2 hours, with questions or a quote built around your answers.",
    },
    {
        title: "You accept the quote",
        text: "Change anything first. Nothing is booked or charged until you accept.",
    },
    {
        title: "You confirm with a deposit",
        text: "30% by M-Pesa or bank transfer, with the balance due 14 days before travel. Trips within 14 days are paid in full.",
    },
];

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <Navbar />

            <main className="flex-1">
                <section className="bg-forest-950 text-[#F5F1E8]">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20 lg:py-24">
                        <div>
                            <h1 className={`${DISPLAY} text-balance text-5xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl`}>
                                Talk to the people who plan your safari
                            </h1>

                            <p className="mt-7 max-w-xl text-base leading-8 text-[#F5F1E8]/75 sm:text-lg">
                                Savannah, coast or gorilla forest: tell us what you have in mind and
                                we will shape the journey with you. We are based in {CONTACT.email}.
                            </p>

                            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="#enquiry"
                                    className="inline-flex h-12 items-center justify-center rounded-full bg-[#F5F1E8] px-8 text-sm font-semibold text-forest-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950"
                                >
                                    Send an enquiry
                                </a>
                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-12 items-center justify-center rounded-full border border-[#F5F1E8]/30 px-8 text-sm font-semibold transition-colors hover:border-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>

                        <ArchWindow />
                    </div>
                </section>

                <section aria-labelledby="reach-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
                    <h2 id="reach-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        Reach us directly
                    </h2>
                    <p className="mt-3 max-w-xl text-muted-foreground">
                        For general questions, or if you have not chosen a journey yet.
                    </p>
                    <div className="mt-10">
                        <ContactChannels />
                    </div>
                </section>

                <EnquiryBand />

                <section aria-labelledby="next-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
                    <h2 id="next-heading" className={`${DISPLAY} text-3xl tracking-tight sm:text-4xl`}>
                        What happens after you write
                    </h2>
                    <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map((step, i) => (
                            <li key={step.title} className="border-l border-foreground/15 pl-6 pr-8">
                                <span className={`${DISPLAY} text-2xl text-accent`} aria-hidden="true">
                                    {i + 1}
                                </span>
                                <h3 className="mt-6 font-semibold">{step.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            </main>
        </div>
    );
}
