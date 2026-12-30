
import type { Metadata } from "next";
import Link from "next/link";

import {
    LegalDocument,
    type Clause,
} from "@/components/legal/legal-document";
import { Bullets } from "@/components/travel/guide-layout";
import { CONTACT} from "@/lib/contact/contact";
import { LEGAL } from "@/lib/legal/legal";
import { PAYMENT_TERMS } from "@/lib/payment-details";

export const metadata: Metadata = {
    title: "Terms of Service | Kivana Trails & Safaris",
    description:
        "Read the terms governing enquiries, quotations, reservations, payments, cancellations and bookings with Kivana Trails & Safaris.",
    robots: LEGAL.reviewed ? undefined : { index: false },
};

// Add the actual approved cancellation and refund schedule here.
// Do not publish invented percentages or time periods.
const CANCELLATION_RULES: string[] = [];

const link =
    "font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent";

const CLAUSES: Clause[] = [
    {
        id: "agreement",
        title: "Agreement and acceptance",
        summary:
            "These terms govern your use of our website and the travel services you book with us.",
        body: (
            <>
                <p>
                    These Terms of Service form an agreement between you and{" "}
                    {LEGAL.entityName} ("we", "us" or "our"). They apply when
                    you access our website, submit an enquiry, request a
                    quotation or make a booking through our services.
                </p>

                <p>
                    By accepting a quotation or proceeding with a booking,
                    you confirm that you have read and accepted these terms.
                    Your accepted quotation, booking details and any
                    separately agreed written conditions form part of your
                    booking agreement.
                </p>

                <p>
                    Where a specific written booking condition conflicts
                    with these general terms, the specific condition will
                    apply to the extent of that conflict, subject to
                    applicable law.
                </p>
            </>
        ),
    },
    {
        id: "accounts",
        title: "Customer accounts",
        summary:
            "You must be at least 18, provide accurate information and keep your account secure.",
        body: (
            <>
                <p>
                    You must be at least 18 years old to create a customer
                    account or enter into a booking agreement. A parent or
                    legal guardian must arrange bookings involving minors.
                </p>

                <Bullets
                    items={[
                        "Provide accurate, complete and up-to-date registration and contact information.",
                        "Keep your password and authentication credentials confidential.",
                        "Do not share account access or allow another person to use your account without authorisation.",
                        "Notify us promptly if you suspect unauthorised access or suspicious account activity.",
                        "Do not use our website or booking services for fraudulent, unlawful or misleading purposes.",
                    ]}
                />

                <p>
                    We may restrict or suspend an account where there are
                    reasonable grounds to suspect fraud, security abuse,
                    unlawful activity or a material breach of these terms.
                </p>
            </>
        ),
    },
    {
        id: "quotes",
        title: "Enquiries and quotations",
        summary:
            "An enquiry is not a booking. A reservation becomes subject to the agreed booking and payment conditions.",
        body: (
            <>
                <p>
                    Submitting a tour enquiry does not create a confirmed
                    reservation or guarantee availability. It allows us to
                    understand your travel requirements and prepare a
                    quotation.
                </p>

                <p>
                    A quotation may include:
                </p>

                <Bullets
                    items={[
                        "The proposed itinerary, destinations and travel dates.",
                        "The number of travellers and accommodation arrangements.",
                        "The quoted price and applicable currency.",
                        "Included services, exclusions and optional activities.",
                        "Payment requirements and the quotation validity date.",
                        "Applicable cancellation, amendment and refund conditions.",
                    ]}
                />

                <p>
                    Quotations remain subject to the validity period shown
                    on the quotation. Availability, supplier prices, park
                    fees, permits, accommodation and other third-party
                    charges may change before confirmation.
                </p>

                <p>
                    We will communicate material changes to the quotation
                    before you proceed with payment.
                </p>
            </>
        ),
    },
    {
        id: "payment",
        title: "Payments and booking confirmation",
        summary:
            "Payment requirements are shown on your quotation. A payment request or submission alone does not guarantee confirmation.",
        body: (
            <>
                <h3 className="font-semibold text-foreground">
                    Accepted payment methods
                </h3>

                <p>
                    We currently support the payment methods specified in
                    your quotation and payment instructions, including
                    M-Pesa and bank transfer where available.
                </p>

                <Bullets items={PAYMENT_TERMS} />

                <h3 className="mt-6 font-semibold text-foreground">
                    Currency and M-Pesa payments
                </h3>

                <p>
                    M-Pesa payments are charged in Kenyan shillings (KES).
                    Where your booking quotation is denominated in another
                    currency, the applicable converted KES amount is
                    displayed before you authorise payment.
                </p>

                <p>
                    Conversion rates, quote validity and the amount due
                    are determined by the payment information displayed
                    during the payment process. M-Pesa transaction limits
                    may apply. Your bank, mobile network or payment
                    provider may also impose additional charges.
                </p>

                <h3 className="mt-6 font-semibold text-foreground">
                    Booking confirmation
                </h3>

                <p>
                    Your booking is confirmed only after the required
                    payment has been successfully received and verified,
                    and the booking confirmation has been issued through
                    our booking process.
                </p>

                <p>
                    A payment initiation message, pending transaction,
                    screenshot or unverified bank transfer is not by
                    itself proof of successful payment.
                </p>

                <p>
                    Please retain your payment reference and booking
                    confirmation for future communication.
                </p>
            </>
        ),
    },
    {
        id: "cancellation",
        title: "Changes, cancellations and refunds",
        summary:
            "Submit cancellation and amendment requests in writing. The applicable charges depend on the booking conditions and supplier policies.",
        body: (
            <>
                <p>
                    If you need to change or cancel a booking, contact us
                    in writing using the email address or contact details
                    published on our website. Include your booking
                    reference and the details of your request.
                </p>

                <p>
                    We will review the request and communicate any
                    applicable charges, supplier restrictions, alternative
                    arrangements and refund eligibility.
                </p>

                <h3 className="font-semibold text-foreground">
                    Changes to bookings
                </h3>

                <p>
                    Changes to travel dates, destinations, accommodation,
                    traveller details or activities are subject to
                    availability and supplier approval. An amendment may
                    result in additional charges or a revised quotation.
                </p>

                <h3 className="mt-5 font-semibold text-foreground">
                    Cancellations and refunds
                </h3>

                <p>
                    Certain travel components, including park permits,
                    gorilla permits, flights, accommodation deposits and
                    other third-party reservations, may be subject to
                    non-refundable or restricted cancellation conditions.
                </p>

                {CANCELLATION_RULES.length > 0 ? (
                    <>
                        <p>
                            The following cancellation conditions apply
                            where specified in your booking:
                        </p>

                        <Bullets items={CANCELLATION_RULES} />
                    </>
                ) : (
                    <p>
                        Cancellation charges, refund eligibility and
                        applicable timelines are determined by the
                        cancellation conditions supplied with your
                        quotation and confirmed booking. Request the
                        applicable terms in writing before making payment.
                    </p>
                )}

                <p>
                    Any approved refund will be handled in accordance
                    with the applicable booking terms, supplier
                    restrictions and mandatory consumer protection
                    requirements.
                </p>
            </>
        ),
    },
    {
        id: "our-changes",
        title: "Changes, disruptions and cancellation by us",
        summary:
            "If circumstances affect your trip, we will communicate the available arrangements and reasonable alternatives.",
        body: (
            <>
                <p>
                    Travel arrangements may be affected by circumstances
                    outside our reasonable control, including severe
                    weather, road conditions, flight disruptions, park
                    closures, government restrictions, security incidents,
                    health emergencies and supplier operational changes.
                </p>

                <p>
                    Where a material change becomes necessary, we will
                    make reasonable efforts to notify you and explain
                    the available alternatives.
                </p>

                <p>
                    If we cannot provide the agreed trip or a suitable
                    alternative, we will discuss the available refund
                    or rescheduling arrangements, taking account of
                    recoverable supplier payments and your rights under
                    applicable law.
                </p>
            </>
        ),
    },
    {
        id: "your-duties",
        title: "Your travel responsibilities",
        summary:
            "You are responsible for your travel documents, entry requirements, insurance and compliance with safety instructions.",
        body: (
            <>
                <p>
                    Before departure, you must ensure that you and
                    everyone travelling with you meet the applicable
                    travel, health and documentation requirements.
                </p>

                <Bullets
                    items={[
                        "Hold valid passports, visas, electronic travel authorisations and other required permits.",
                        "Check entry, transit and health requirements for every country on your itinerary.",
                        "Arrange suitable travel insurance, including required inbound insurance where applicable.",
                        "Provide traveller names and identification details accurately and as shown on official documents.",
                        "Inform us of relevant medical, dietary, accessibility or mobility requirements that may affect your trip.",
                        "Ensure that all travellers meet the age, health and fitness requirements for their chosen activities.",
                        "Follow local laws, park regulations, conservation rules and the reasonable safety instructions of your guides.",
                        "Arrive at agreed departure points and meeting locations on time.",
                    ]}
                />

                <p>
                    Our{" "}
                    <Link
                        href="/visa-information"
                        className={link}
                    >
                        visa and entry information
                    </Link>{" "}
                    and{" "}
                    <Link
                        href="/travel-insurance"
                        className={link}
                    >
                        travel insurance guidance
                    </Link>{" "}
                    are provided for general information. Government
                    authorities and your insurance provider determine
                    the applicable requirements and policy conditions.
                </p>
            </>
        ),
    },
    {
        id: "suppliers",
        title: "Third-party suppliers",
        summary:
            "Some parts of your journey are delivered by independent service providers with their own conditions.",
        body: (
            <>
                <p>
                    Travel services may involve independent hotels,
                    airlines, transport operators, activity providers,
                    park authorities, local guides and other suppliers.
                </p>

                <p>
                    We exercise reasonable care when selecting and
                    arranging third-party services. However, the
                    services themselves may be subject to the supplier's
                    operating conditions, availability, safety rules
                    and cancellation policies.
                </p>

                <p>
                    We will communicate material supplier conditions
                    that apply to your booking where they are available
                    to us.
                </p>
            </>
        ),
    },
    {
        id: "liability",
        title: "Travel risks and liability",
        summary:
            "Travel involves inherent risks, but nothing in these terms removes rights or liabilities that cannot legally be excluded.",
        body: (
            <>
                <p>
                    Safari travel, wildlife encounters, remote locations,
                    mountains, water-based activities and outdoor
                    excursions involve inherent risks.
                </p>

                <p>
                    You agree to follow reasonable safety instructions
                    and acknowledge that certain activities may involve
                    risks that cannot be completely eliminated.
                </p>

                <p>
                    To the extent permitted by applicable law, we are
                    not responsible for loss directly caused by events
                    outside our reasonable control or by your failure
                    to comply with your responsibilities.
                </p>

                <p>
                    Nothing in these terms excludes or limits liability
                    where such exclusion or limitation is prohibited
                    by law, including applicable rights relating to
                    negligence, fraud, death or personal injury, or
                    mandatory consumer protection rights.
                </p>
            </>
        ),
    },
    {
        id: "website",
        title: "Website use and intellectual property",
        summary:
            "Our website content is protected. Use our services lawfully and do not interfere with their operation.",
        body: (
            <>
                <p>
                    Website text, photographs, branding, graphics,
                    designs and other content belong to us or our
                    respective licensors unless otherwise stated.
                </p>

                <p>
                    You may not reproduce, commercially distribute,
                    modify or republish protected content without
                    appropriate permission.
                </p>

                <p>
                    You must not attempt unauthorised access, interfere
                    with website security, introduce malicious code
                    or misuse our booking and communication services.
                </p>

                <p>
                    Tour descriptions and photographs are provided
                    to illustrate the experiences available. Wildlife
                    sightings, weather conditions and other natural
                    events cannot be guaranteed.
                </p>

                <p>
                    Our{" "}
                    <Link
                        href="/privacy"
                        className={link}
                    >
                        Privacy Policy
                    </Link>{" "}
                    explains how we collect, use and protect personal
                    information.
                </p>
            </>
        ),
    },
    {
        id: "complaints",
        title: "Complaints and dispute resolution",
        summary:
            "Contact us promptly if something goes wrong so that we have an opportunity to address the issue.",
        body: (
            <>
                <p>
                    If you experience a problem before or during your
                    trip, notify us as soon as reasonably possible.
                    Provide your booking reference, relevant details
                    and supporting information.
                </p>

                <p>
                    We will make reasonable efforts to investigate
                    your complaint and work towards an appropriate
                    resolution.
                </p>

                <p>
                    Where a dispute cannot be resolved directly,
                    you may pursue any remedies available under
                    applicable law.
                </p>
            </>
        ),
    },
    {
        id: "governing-law",
        title: "Governing law and updates",
        summary:
            "These terms are governed by Kenyan law, subject to mandatory legal protections that apply to you.",
        body: (
            <>
                <p>
                    These terms are governed by the laws of Kenya.
                    Subject to mandatory jurisdiction and consumer
                    protection requirements, disputes relating to
                    these terms may be brought before the competent
                    courts of Kenya.
                </p>

                <p>
                    We may update these terms from time to time to
                    reflect changes in our services, operational
                    requirements or applicable law.
                </p>

                <p>
                    The version applicable to a particular booking
                    will be determined by the terms accepted when
                    that booking was confirmed, subject to any
                    subsequently agreed changes and mandatory
                    legal requirements.
                </p>

                <p>
                    For questions about these terms, contact us at{" "}
                    <a
                        href={`mailto:${CONTACT.email}`}
                        className={link}
                    >
                        {CONTACT.email}
                    </a>.
                </p>
            </>
        ),
    },
];

export default function TermsPage() {
    return (
        <LegalDocument
            title="Terms of Service"
            description="Clear booking conditions, payment responsibilities and travel arrangements for every Kivana Trails & Safaris customer."
            path="/terms"
            clauses={CLAUSES}
        />
    );
}
