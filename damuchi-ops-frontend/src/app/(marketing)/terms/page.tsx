import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument, type Clause } from "@/components/legal/legal-document";
import { Bullets } from "@/components/travel/guide-layout";
import { LEGAL } from "@/lib/legal/legal";
import { PAYMENT_TERMS } from "@/lib/payment-details";

export const metadata: Metadata = {
    title: "Terms of Service | Kivana Trails & Safaris",
    description: "The terms for enquiries, quotes, bookings and payments with Kivana Trails & Safaris.",
    robots: LEGAL.reviewed ? undefined : { index: false },
};

// Put your cancellation charges and refund rules here, one rule per line.
const CANCELLATION_RULES: string[] = [];

const link = "font-medium text-foreground underline underline-offset-4";

const CLAUSES: Clause[] = [
    {
        id: "agreement",
        title: "These terms",
        summary: "They apply when you use this website or book with us.",
        body: (
            <p>
                These terms are an agreement between you and {LEGAL.entityName} (“we”). Your accepted quote forms part of
                it. If the quote and these terms differ, the quote applies.
            </p>
        ),
    },
    {
        id: "accounts",
        title: "Your account",
        summary: "Be 18 or over, give accurate details and keep your sign-in private.",
        body: (
            <p>
                You must be at least 18 to hold an account or make a booking. You are responsible for activity under your
                account. Tell us promptly if you think someone else is using it. We may suspend an account used for fraud
                or in breach of these terms.
            </p>
        ),
    },
    {
        id: "quotes",
        title: "Enquiries and quotes",
        summary: "An enquiry costs nothing and books nothing. A quote is valid until the date on it.",
        body: (
            <p>
                Sending an enquiry does not reserve anything. We reply with a quote describing the trip, its price,
                currency and validity date. Availability and third-party fees can change until your booking is confirmed,
                and we will tell you before you pay if they do.
            </p>
        ),
    },
    {
        id: "payment",
        title: "Payment and confirmation",
        summary: "A deposit secures the booking, and it is confirmed only once payment is confirmed.",
        body: (
            <>
                <Bullets items={PAYMENT_TERMS} />
                <p>
                    You can pay by M-Pesa or bank transfer. M-Pesa charges are made in Kenyan shillings; if your quote is
                    in another currency, the converted amount is shown before you pay. M-Pesa limits apply to each
                    payment. Your bank or provider may add its own charges.
                </p>
            </>
        ),
    },
    {
        id: "cancellation",
        title: "Changes, cancellations and refunds",
        summary: "Ask for changes or cancel in writing, and check the charges before you pay.",
        body: (
            <>
                <p>
                    Send change or cancellation requests in writing. Changes depend on availability and may change the
                    price. Permits, flights and some accommodation are often non-refundable once bought.
                </p>
                {CANCELLATION_RULES.length > 0 ? (
                    <Bullets items={CANCELLATION_RULES} />
                ) : (
                    <p>
                        Cancellation charges and refunds depend on your trip and our suppliers' rules. Ask us to confirm
                        them in writing before you pay.
                    </p>
                )}
            </>
        ),
    },
    {
        id: "our-changes",
        title: "If we change or cancel",
        summary: "We tell you quickly and offer the choices available.",
        body: (
            <p>
                Weather, road or flight disruption, park closures, health measures or other events outside our control may
                force changes. We will tell you as soon as we can and offer a suitable alternative where possible. If we
                cancel your trip, we will discuss a refund or another date with you, taking into account what can be
                recovered and your rights under the law.
            </p>
        ),
    },
    {
        id: "your-duties",
        title: "Your travel responsibilities",
        summary: "Passports, permits, insurance and fitness to travel are yours to check.",
        body: (
            <>
                <Bullets
                    items={[
                        "Hold a valid passport, visa or travel authorisation and any required health certificate and insurance.",
                        "Give names exactly as in your passport, and share medical or mobility needs that affect the trip.",
                        "Check that everyone is fit for the activities. Age and health rules apply, for example to gorilla trekking.",
                        "Follow the law, park rules and your guide's safety instructions.",
                    ]}
                />
                <p>
                    Our <Link href="/visa-information" className={link}>visa information</Link> is general guidance; the
                    official authorities have the final word.
                </p>
            </>
        ),
    },
    {
        id: "suppliers",
        title: "Third-party services",
        summary: "Parts of your trip are delivered by others under their own conditions.",
        body: (
            <p>
                Hotels, airlines, transport operators, guides and park authorities may apply their own conditions. We
                choose and arrange services with reasonable care.
            </p>
        ),
    },
    {
        id: "liability",
        title: "Liability",
        summary: "Travel carries risks. Nothing here removes rights the law gives you.",
        body: (
            <>
                <p>
                    Wildlife, remote areas, mountains and water carry inherent risks. So far as the law allows, we are not
                    liable for loss caused by events outside our reasonable control, by your own acts, or by a failure to
                    meet your responsibilities above.
                </p>
                <p>
                    Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud,
                    or your rights under Kenyan law, including the Consumer Protection Act, 2012.
                </p>
            </>
        ),
    },
    {
        id: "website",
        title: "Using this website",
        summary: "Use it lawfully and do not copy or disrupt it.",
        body: (
            <p>
                Site content belongs to us or our licensors. Do not copy it commercially, attempt unauthorised access or
                interfere with the service. Descriptions and photographs are illustrative, and wildlife sightings cannot
                be guaranteed. Our <Link href="/privacy" className={link}>privacy policy</Link> explains how we use your
                data.
            </p>
        ),
    },
    {
        id: "disputes",
        title: "Complaints and governing law",
        summary: "Raise problems early. Kenyan law applies.",
        body: (
            <p>
                Tell us about a problem as soon as it happens, including during your trip, so we can try to fix it. These
                terms are governed by the laws of Kenya and disputes go to the courts of Kenya, without removing any
                mandatory protection you have where you live. We may update these terms; the version in force when you
                accept a quote applies to that booking.
            </p>
        ),
    },
];

export default function TermsPage() {
    return (
        <LegalDocument
            title="Terms of Service"
            description="How enquiries, quotes, bookings and payments work."
            path="/terms"
            clauses={CLAUSES}
        />
    );
}