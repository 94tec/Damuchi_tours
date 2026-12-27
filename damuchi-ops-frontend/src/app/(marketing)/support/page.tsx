import type { Metadata } from "next";
import Link from "next/link";

import { ContactChannels } from "@/components/contact/contact-channels";
import { DISPLAY, MarketingPage, SHELL } from "@/components/marketing/marketing-page";

export const metadata: Metadata = {
    title: "Customer Support | Kivana Trails & Safaris",
    description: "Help with quotes, payments and existing bookings.",
};

const TASKS = [
    { href: "/me/bookings", title: "See a booking or pay a balance", text: "Sign in and open My bookings." },
    { href: "/me/enquiries", title: "Review or accept a quote", text: "Your enquiries and quotes are kept together." },
    { href: "/faq", title: "Find a quick answer", text: "Payments, permits, entry rules and more." },
];

export default function SupportPage() {
    return (
        <MarketingPage title="Customer Support" description="Need help with an existing booking?" wide>
            <div className={`${SHELL} pt-12 sm:pt-16`}>
                <div className="mx-auto max-w-4xl space-y-14">
                    <section aria-labelledby="self-heading">
                        <h2 id="self-heading" className={`${DISPLAY} text-3xl tracking-tight`}>Do it yourself</h2>
                        <ul className="mt-6 border-t border-foreground/15">
                            {TASKS.map((task) => (
                                <li key={task.href} className="border-b border-foreground/15">
                                    <Link href={task.href} className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                        <span className="text-lg font-semibold group-hover:text-accent">{task.title}</span>
                                        <span className="mt-1 block text-muted-foreground">{task.text}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section aria-labelledby="talk-heading">
                        <h2 id="talk-heading" className={`${DISPLAY} text-3xl tracking-tight`}>Talk to us</h2>
                        <p className="mb-6 mt-3 leading-7 text-muted-foreground">
                            Have your booking or quote reference ready. Never send your M-Pesa PIN or card details.
                        </p>
                        <ContactChannels />
                    </section>
                </div>
            </div>
        </MarketingPage>
    );
}