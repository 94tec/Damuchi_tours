
import type { Metadata } from "next";
import Link from "next/link";

import {
    Bullets,
    ExternalLink,
    GuideLayout,
    type GuideSection,
} from "@/components/travel/guide-layout";
import { ENTRY_RULES_CHECKED } from "@/lib/faq/faq";

export const metadata: Metadata = {
    title: "Travel Insurance | Kivana Trails & Safaris",
    description:
        "Understand mandatory inbound insurance in East Africa and choose suitable protection for safaris, trekking and multi-country holidays.",
};

const SECTIONS: GuideSection[] = [
    {
        id: "two-kinds",
        title: "You may need two kinds of insurance",
        body: (
            <>
                <p>
                    Travel insurance is an important part of preparing for an
                    East African holiday. However, government-required inbound
                    insurance and comprehensive personal travel insurance serve
                    different purposes.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border bg-card p-5">
                        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                            01 · Entry requirement
                        </p>
                        <h3 className="mt-3 text-lg font-semibold text-foreground">
                            Government inbound insurance
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            A designated policy required for eligible visitors
                            entering certain destinations. Its coverage,
                            eligibility and validity are determined by the
                            relevant government scheme.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5">
                        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                            02 · Personal protection
                        </p>
                        <h3 className="mt-3 text-lg font-semibold text-foreground">
                            Comprehensive travel insurance
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            A broader policy that can protect your holiday
                            investment and help with medical emergencies,
                            evacuation, cancellation, baggage and other
                            unexpected events.
                        </p>
                    </div>
                </div>

                <p>
                    Do not assume that a compulsory inbound policy replaces
                    comprehensive travel insurance. Check the benefits,
                    exclusions and limits of each policy before travelling.
                </p>
            </>
        ),
    },
    {
        id: "compulsory",
        title: "Government-required inbound insurance",
        body: (
            <>
                <p>
                    Requirements differ by country, and exemptions may apply.
                    Check the official scheme for your nationality, first point
                    of entry and length of stay.
                </p>

                <div className="space-y-4">
                    <div className="rounded-2xl border border-border bg-card p-5">
                        <h3 className="text-lg font-semibold text-foreground">
                            Kenya
                        </h3>
                        <p className="mt-2">
                            From 5 October 2026, eligible non-Kenyan visitors
                            entering Kenya for stays of less than twelve months
                            must hold the required inbound travel health
                            insurance. Each eligible traveller, including
                            children, needs individual cover.
                        </p>
                        <p className="mt-3">
                            Exemptions include Kenyan citizens, holders of
                            valid Kenyan residence status, EAC Partner State
                            citizens, certain diplomatic travellers and
                            qualifying transit passengers.
                        </p>
                        <p className="mt-3">
                            Obtain cover through the official{" "}
                            <ExternalLink href="https://insurance.ecitizen.go.ke/dashboard/travel">
                                Kenya eCitizen insurance portal
                            </ExternalLink>
                            . The published scheme provides 90-day cover.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5">
                        <h3 className="text-lg font-semibold text-foreground">
                            Mainland Tanzania
                        </h3>
                        <p className="mt-2">
                            The inbound travel insurance requirement for
                            foreign visitors entering mainland Tanzania began
                            on 1 October 2026. The designated provider is the
                            National Insurance Corporation (NIC), subject to
                            applicable exemptions and the current regulations.
                        </p>
                        <p className="mt-3">
                            Visitors can arrange cover through the{" "}
                            <ExternalLink href="https://inbound.nicinsurance.co.tz/">
                                NIC inbound insurance portal
                            </ExternalLink>
                            .
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5">
                        <h3 className="text-lg font-semibold text-foreground">
                            Zanzibar
                        </h3>
                        <p className="mt-2">
                            Zanzibar has its own designated inbound insurance
                            arrangements through the Zanzibar Insurance
                            Corporation (ZIC). Visitors whose first point of
                            entry is Zanzibar should check the applicable
                            policy and obtain it through the official channel.
                        </p>
                        <p className="mt-3">
                            Visit the{" "}
                            <ExternalLink href="https://inbound.visitzanzibar.go.tz/">
                                Zanzibar inbound insurance portal
                            </ExternalLink>
                            .
                        </p>
                        <p className="mt-3">
                            A valid policy may also apply when travelling
                            between Zanzibar and mainland Tanzania. Confirm
                            the policy's validity and conditions rather than
                            purchasing duplicate cover automatically.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5">
                        <h3 className="text-lg font-semibold text-foreground">
                            Uganda and Rwanda
                        </h3>
                        <p className="mt-2">
                            Do not assume that Kenya's or Tanzania's inbound
                            insurance schemes apply to Uganda or Rwanda.
                            Check the entry and health requirements for your
                            nationality and itinerary before departure.
                        </p>
                        <p className="mt-3">
                            For official information, visit{" "}
                            <ExternalLink href="https://www.migration.gov.rw">
                                Rwanda Immigration
                            </ExternalLink>{" "}
                            and{" "}
                            <ExternalLink href="https://www.immigration.go.ug">
                                Uganda Immigration
                            </ExternalLink>
                            .
                        </p>
                    </div>
                </div>
            </>
        ),
    },
    {
        id: "your-policy",
        title: "What comprehensive travel insurance should cover",
        body: (
            <>
                <p>
                    For a safari or multi-country holiday, look beyond the
                    basic medical benefit. Choose a policy that reflects the
                    destinations, activities and practical risks of your trip.
                </p>

                <Bullets
                    items={[
                        <>
                            <strong className="text-foreground">Emergency medical expenses.</strong>{" "}
                            Hospital treatment, emergency consultations,
                            prescribed medication and emergency surgery.
                        </>,
                        <>
                            <strong className="text-foreground">Medical evacuation and repatriation.</strong>{" "}
                            Emergency transport from remote safari locations
                            to an appropriate medical facility, and
                            repatriation where covered.
                        </>,
                        <>
                            <strong className="text-foreground">Trip cancellation and interruption.</strong>{" "}
                            Eligible prepaid expenses if an insured event
                            forces you to cancel or shorten your holiday.
                        </>,
                        <>
                            <strong className="text-foreground">Baggage and personal belongings.</strong>{" "}
                            Cover for specified loss, theft, damage or delay
                            involving luggage and essential belongings.
                        </>,
                        <>
                            <strong className="text-foreground">Travel delays and missed connections.</strong>{" "}
                            Reasonable additional expenses where the policy
                            covers qualifying delays or missed onward travel.
                        </>,
                        <>
                            <strong className="text-foreground">Personal liability.</strong>{" "}
                            Protection against certain covered claims for
                            accidental injury to another person or damage
                            to their property.
                        </>,
                        <>
                            <strong className="text-foreground">Adventure activities.</strong>{" "}
                            Explicit cover for the activities you intend to
                            undertake, including trekking, diving or balloon
                            safaris where applicable.
                        </>,
                    ]}
                />
            </>
        ),
    },
    {
        id: "safari-cover",
        title: "Insurance for safari and adventure activities",
        body: (
            <>
                <p>
                    Not every standard travel policy automatically covers
                    specialist outdoor activities. Tell your insurer exactly
                    what you plan to do before buying cover.
                </p>

                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-foreground">
                            Wildlife safaris
                        </h3>
                        <p className="mt-1">
                            Check emergency medical treatment, evacuation from
                            remote parks, trip interruption and any exclusions
                            relating to safari activities or transport.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-foreground">
                            Gorilla trekking
                        </h3>
                        <p className="mt-1">
                            Confirm that trekking is covered and understand
                            the policy's medical and evacuation limits.
                            Gorilla permits and other specialist bookings may
                            be non-refundable or subject to strict cancellation
                            terms, so check what your cancellation policy
                            actually reimburses.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-foreground">
                            Mount Kilimanjaro and Mount Kenya
                        </h3>
                        <p className="mt-1">
                            Check maximum altitude limits, trekking grade,
                            emergency rescue, helicopter evacuation and
                            whether high-altitude activities require an
                            additional premium or specialist policy.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-foreground">
                            Hot-air balloon safaris and diving
                        </h3>
                        <p className="mt-1">
                            Confirm that the activity is specifically covered.
                            Some policies exclude particular aviation,
                            water-sport or specialist activities unless
                            additional cover is purchased.
                        </p>
                    </div>
                </div>
            </>
        ),
    },
    {
        id: "small-print",
        title: "Read the policy before you buy",
        body: (
            <>
                <p>
                    A policy is only useful when its terms match your journey.
                    Review the exclusions, conditions and claim limits rather
                    than choosing based on the headline price alone.
                </p>

                <Bullets
                    items={[
                        "Medical expense limits and whether emergency treatment is paid directly or reimbursed.",
                        "Medical evacuation limits, rescue arrangements and repatriation conditions.",
                        "Maximum altitude and any restrictions on trekking, climbing or other adventure activities.",
                        "Exclusions or additional conditions for pre-existing medical conditions.",
                        "Cancellation conditions, including whether permits, deposits and prepaid tours qualify.",
                        "Rules relating to epidemics, pandemics, government travel advisories and border closures.",
                        "Excesses, deductibles, claim limits and required supporting documents.",
                        "The insurer's 24-hour emergency assistance number and approved procedures before arranging evacuation.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "before-you-travel",
        title: "Before you leave home",
        body: (
            <>
                <p>
                    Keep your insurance details accessible throughout your
                    trip. If you need emergency assistance, knowing what to
                    do can save valuable time.
                </p>

                <Bullets
                    items={[
                        "Save your policy certificate and emergency assistance number on your phone.",
                        "Keep an offline and printed copy of your policy.",
                        "Share the insurer's emergency contact details with someone travelling with you.",
                        "Declare pre-existing conditions accurately when applying.",
                        "Keep receipts, medical reports and relevant travel documents if you need to make a claim.",
                        "Contact your insurer's assistance team as soon as possible during a serious incident, where safe and practical.",
                        "Check that your policy covers every country and activity on your itinerary.",
                    ]}
                />
            </>
        ),
    },
];

export default function TravelInsurancePage() {
    return (
        <GuideLayout
            title="Travel Insurance"
            description="Travel with greater confidence. Understand East Africa's inbound insurance requirements and the protection worth arranging before your safari."
            sections={SECTIONS}
            note={
                <div className="space-y-3">
                    <p>
                        <strong className="text-foreground">
                            Important:
                        </strong>{" "}
                        This page provides general travel information, not
                        insurance, medical or legal advice. Insurance benefits,
                        eligibility and exclusions depend on the actual policy
                        wording and applicable government regulations.
                    </p>

                    <p>
                        Entry rules reviewed: {ENTRY_RULES_CHECKED}. Always
                        verify current requirements with the relevant
                        authorities and insurance provider before departure.
                    </p>

                    <p>
                        Planning a safari?{" "}
                        <Link
                            href="/tours"
                            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                        >
                            Explore our tours
                        </Link>{" "}
                        or{" "}
                        <Link
                            href="/contact"
                            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                        >
                            contact our team
                        </Link>{" "}
                        for itinerary assistance.
                    </p>
                </div>
            }
        />
    );
}
