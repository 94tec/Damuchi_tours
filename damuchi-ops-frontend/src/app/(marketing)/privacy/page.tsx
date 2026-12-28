import type { Metadata } from "next";

import { LegalDocument, type Clause } from "@/components/legal/legal-document";
import { Bullets, ExternalLink } from "@/components/travel/guide-layout";
import { CONTACT } from "@/lib/contact/contact";
import { LEGAL } from "@/lib/legal/legal";

export const metadata: Metadata = {
    title: "Privacy Policy | Kivana Trails & Safaris",
    description: "What personal data Kivana Trails & Safaris collects, why, and the rights you have over it.",
    robots: LEGAL.reviewed ? undefined : { index: false },
};

const STORAGE = [
    ["authsys-session", "Keeps you signed in within a browser tab", "Until the tab is closed"],
    ["authsys-has-session", "A cookie that records that you are signed in", "Up to 24 hours"],
    ["damuchi-intended-path", "Returns you to your page after sign-in", "Until the tab is closed"],
    ["kivana-packing", "Remembers ticks on your packing list", "Until you clear it"],
];

const CLAUSES: Clause[] = [
    {
        id: "who-we-are",
        title: "Who we are",
        summary: "We decide how your data is used, and you can contact us about it.",
        body: (
            <p>
                {LEGAL.entityName} (“we”) plans and sells travel in East Africa and is the data controller for this
                website and our bookings. We handle personal data under Kenya's Data Protection Act, 2019. Write to us at{" "}
                {CONTACT.email}.
            </p>
        ),
    },
    {
        id: "what-we-collect",
        title: "What we collect",
        summary: "What you give us to plan, book and pay for a trip, plus basic security records.",
        body: (
            <>
                <Bullets
                    items={[
                        "Account: name, username, email address, phone number and password. Sign-in is handled by Google Firebase.",
                        "Enquiries: travel dates, group size, preferences, how to contact you and anything you write to us.",
                        "Profile and travellers: date of birth, nationality, country, photo, saved tours and travel document details such as passport numbers.",
                        "Health-related details you choose to share, such as dietary or accessibility needs.",
                        "Payments: amounts, dates, references, M-Pesa phone number and receipt numbers. We never ask for your M-Pesa PIN.",
                        "Security records: IP address, device and browser details, and sign-in activity.",
                    ]}
                />
                <p>
                    Fields marked optional are your choice. Without the others we may be unable to quote, book or take
                    payment.
                </p>
            </>
        ),
    },
    {
        id: "why",
        title: "Why we use it",
        summary: "To run your booking, meet legal duties, keep accounts safe and, with consent, send offers.",
        body: (
            <Bullets
                items={[
                    "To answer enquiries, prepare quotes, make bookings and take payments, which is needed for our contract with you.",
                    "To keep tax, accounting and other records the law requires.",
                    "To protect accounts and prevent fraud and misuse, which is in our legitimate interest.",
                    "To use health-related details for arranging your trip, with your consent.",
                    "To send marketing by email or SMS only if you opt in. You can opt out at any time.",
                ]}
            />
        ),
    },
    {
        id: "sharing",
        title: "Who receives it",
        summary: "Only those who need it to deliver your trip or run this service. We do not sell your data.",
        body: (
            <Bullets
                items={[
                    "Hotels, camps, guides, transport operators, airlines and park or permit authorities involved in your trip.",
                    "Safaricom and our bank, to process and confirm payments.",
                    "Technology providers: Google Firebase (sign-in), Brevo (email), and the companies that host our website, database and network services, including Render, Vercel and Cloudflare.",
                    "Professional advisers, regulators, courts or law enforcement where the law requires or allows it.",
                ]}
            />
        ),
    },
    {
        id: "transfers",
        title: "Transfers outside Kenya",
        summary: "Some providers and trip partners are in other countries.",
        body: (
            <p>
                Our technology providers may store or process data outside Kenya, and trips that cross borders mean
                sharing details with suppliers in Tanzania, Uganda, Rwanda or elsewhere. We transfer only what is needed
                and rely on the safeguards or grounds the Act permits.
            </p>
        ),
    },
    {
        id: "storage",
        title: "Cookies and browser storage",
        summary: "We use only what sign-in and site features need. No advertising or analytics trackers.",
        body: (
            <dl className="border-t border-accent/50">
                {STORAGE.map(([name, purpose, kept]) => (
                    <div key={name} className="grid gap-1 border-b border-border py-3 text-sm sm:grid-cols-[11rem_minmax(0,1fr)_9rem] sm:gap-4">
                        <dt className="font-medium text-foreground">{name}</dt>
                        <dd>{purpose}</dd>
                        <dd>
                            <span className="sm:sr-only">Kept: </span>
                            {kept}
                        </dd>
                    </div>
                ))}
            </dl>
        ),
    },
    {
        id: "retention",
        title: "How long we keep it",
        summary: "As long as there is a reason to, then we delete or anonymise it.",
        body: (
            <p>
                We keep data while your account is open or your booking is active, and afterwards only as long as needed
                for legal, tax, dispute or security reasons. Some records, such as payment records, cannot be deleted on
                request while the law requires us to keep them.
            </p>
        ),
    },
    {
        id: "security",
        title: "Security",
        summary: "We restrict access and protect data, though no online service is risk free.",
        body: (
            <p>
                We use encrypted connections, account protections and role-based access for staff. If a breach puts you
                at real risk, we will notify you and the Data Commissioner as the law requires. Keep your password
                private and tell us if you suspect misuse.
            </p>
        ),
    },
    {
        id: "rights",
        title: "Your rights",
        summary: "You can see, correct, object to or ask us to delete your data.",
        body: (
            <>
                <p>Subject to the limits in the Act, you may ask us to:</p>
                <Bullets
                    items={[
                        "tell you how your data is used and give you a copy;",
                        "correct data that is wrong or out of date;",
                        "delete data we no longer have a reason to keep;",
                        "stop or restrict a use you object to;",
                        "give you your data in a portable form;",
                        "stop relying on consent you have withdrawn.",
                    ]}
                />
                <p>
                    Email {CONTACT.email}. We may need to confirm your identity, and we will reply within the time the law
                    sets.
                </p>
            </>
        ),
    },
    {
        id: "children",
        title: "Children",
        summary: "A parent or guardian provides and consents to a child's details.",
        body: (
            <p>
                Accounts are for adults. Where a booking includes children, the adult booking confirms they are the
                child's parent or guardian, or have that person's permission, to share the details needed for the trip.
            </p>
        ),
    },
    {
        id: "complaints",
        title: "Questions and complaints",
        summary: "Tell us first if you can. You may also go to the regulator.",
        body: (
            <p>
                Contact us and we will look into it. You also have the right to complain to the{" "}
                <ExternalLink href="https://www.odpc.go.ke">Office of the Data Protection Commissioner</ExternalLink>. We
                will update this page when our practices change and revise the date above.
            </p>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <LegalDocument
            title="Privacy Policy"
            description="What we collect, why we collect it and the control you have."
            path="/privacy"
            clauses={CLAUSES}
        />
    );
}