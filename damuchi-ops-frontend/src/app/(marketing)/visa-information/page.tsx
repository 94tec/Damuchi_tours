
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
    title: "Visa & Entry Requirements | Kivana Trails & Safaris",
    description:
        "Practical visa, travel insurance and health-entry guidance for Kenya, Tanzania, Uganda and Rwanda.",
};

const SECTIONS: GuideSection[] = [
    {
        id: "before-you-apply",
        title: "Before you apply",
        body: (
            <>
                <p>
                    Entry requirements depend on your nationality, passport type,
                    travel history and the countries on your itinerary. Check the
                    official immigration website for every country you plan to visit.
                </p>

                <Bullets
                    items={[
                        "Check that your passport has at least six months of validity remaining and an available blank page.",
                        "Apply through official government immigration portals. Avoid unofficial visa agents and copycat websites.",
                        "Keep digital and printed copies of your passport, visa or travel authorisation, insurance and flight details.",
                        "Check entry requirements for every stop on your route, including countries where you only transit.",
                        "Do not assume that a visa or travel authorisation for one East African country covers another.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "kenya",
        title: "Kenya",
        body: (
            <>
                <p>
                    Most international visitors, including children, need an approved
                    Electronic Travel Authorisation (eTA) before travelling to Kenya.
                    Check your nationality and eligibility before booking or departing.
                </p>

                <p>
                    Apply through the official{" "}
                    <ExternalLink href="https://www.etakenya.go.ke">
                        Kenya eTA portal
                    </ExternalLink>.
                </p>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground">
                        Mandatory inbound travel health insurance
                    </h3>
                    <p className="mt-2">
                        From 5 October 2026, eligible non-Kenyan visitors entering
                        Kenya for a stay of less than twelve months must hold the
                        government-required inbound travel health insurance. Each
                        eligible traveller, including a child, needs individual cover.
                    </p>
                    <p className="mt-3">
                        Exemptions include Kenyan citizens, valid Kenyan residents,
                        citizens of East African Community Partner States, certain
                        diplomatic travellers and qualifying transit passengers who
                        do not clear immigration.
                    </p>
                    <p className="mt-3">
                        The official policy is available through the{" "}
                        <ExternalLink href="https://insurance.ecitizen.go.ke/dashboard/travel">
                            eCitizen travel insurance portal
                        </ExternalLink>.
                        Existing travel insurance from your home country does not
                        replace this statutory cover where it applies.
                    </p>
                </div>
            </>
        ),
    },
    {
        id: "tanzania",
        title: "Tanzania and Zanzibar",
        body: (
            <>
                <p>
                    Tanzania offers online visa applications and, for eligible
                    nationalities, visa on arrival. Some nationalities must obtain
                    approval before travelling, so check the official guidelines
                    before departure.
                </p>

                <p>
                    Apply through{" "}
                    <ExternalLink href="https://visa.immigration.go.tz">
                        Tanzania Immigration
                    </ExternalLink>.
                </p>

                <p>
                    A valid Tanzania visa generally covers visits to both mainland
                    Tanzania and Zanzibar. You do not normally need a separate
                    immigration visa for Zanzibar.
                </p>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground">
                        Inbound travel insurance
                    </h3>
                    <p className="mt-2">
                        Foreign visitors entering mainland Tanzania have been
                        required to obtain designated inbound travel insurance
                        since 1 October 2026. Visitors entering through Zanzibar
                        must obtain the Zanzibar-designated cover.
                    </p>
                    <p className="mt-3">
                        The designated providers are the National Insurance
                        Corporation (NIC) for mainland entry and Zanzibar Insurance
                        Corporation (ZIC) for Zanzibar entry. Check the relevant
                        official instructions before travelling.
                    </p>
                    <p className="mt-3">
                        See the{" "}
                        <ExternalLink href="https://www.it.tzembassy.go.tz/resources/view/implementation-of-inbound-travel-insurance-for-foreign-visitors-entering-mainland-tanzania">
                            Tanzania government insurance notice
                        </ExternalLink>.
                    </p>
                </div>
            </>
        ),
    },
    {
        id: "uganda",
        title: "Uganda",
        body: (
            <>
                <p>
                    Most visitors should apply for an e-visa before travelling.
                    Requirements and eligibility depend on nationality and the
                    purpose of the visit.
                </p>

                <p>
                    Apply through the official{" "}
                    <ExternalLink href="https://visas.immigration.go.ug">
                        Uganda e-visa portal
                    </ExternalLink>.
                </p>

                <p>
                    Uganda's immigration authority announced in October 2026 that
                    a yellow fever vaccination certificate is no longer mandatory
                    solely for entry into Uganda. However, another country on your
                    itinerary may still require proof of vaccination if you arrive
                    from Uganda.
                </p>

                <p>
                    Check the latest{" "}
                    <ExternalLink href="https://immigration.go.ug/index.php/node/254">
                        Uganda Immigration yellow fever notice
                    </ExternalLink>{" "}
                    before departure.
                </p>
            </>
        ),
    },
    {
        id: "rwanda",
        title: "Rwanda",
        body: (
            <>
                <p>
                    Rwanda provides visa-on-arrival arrangements for visitors, and
                    travellers can also apply online before departure. The visa
                    category, fees and supporting documents depend on nationality
                    and travel purpose.
                </p>

                <p>
                    For applications and immigration information, visit{" "}
                    <ExternalLink href="https://irembo.gov.rw">
                        Irembo
                    </ExternalLink>{" "}
                    or the{" "}
                    <ExternalLink href="https://www.migration.gov.rw">
                        Rwanda Directorate General of Immigration and Emigration
                    </ExternalLink>.
                </p>

                <p>
                    If your journey includes the Democratic Republic of the Congo
                    or another country with active health alerts, check Rwanda's
                    current border and health notices before travelling.
                </p>
            </>
        ),
    },
    {
        id: "east-africa-visa",
        title: "One visa, three countries",
        body: (
            <>
                <p>
                    The East Africa Tourist Visa allows eligible foreign visitors
                    to travel for tourism in Kenya, Uganda and Rwanda under one
                    shared visa.
                </p>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <p className="text-sm font-medium text-muted-foreground">
                        EAST AFRICA TOURIST VISA
                    </p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                        US$100
                    </p>

                    <Bullets
                        items={[
                            "Valid for up to 90 days.",
                            "Allows multiple entries within Kenya, Uganda and Rwanda while the visa remains valid.",
                            "The country that issues the visa must be your first point of entry.",
                            "Leaving the three-country arrangement can invalidate the visa.",
                            "It does not cover Tanzania or replace any country's separate insurance requirements.",
                        ]}
                    />
                </div>

                <p>
                    Check the{" "}
                    <ExternalLink href="https://www.immigration.go.ug/services/east-african-tourist-visa">
                        Uganda Immigration East Africa Tourist Visa guidance
                    </ExternalLink>{" "}
                    for application requirements and current conditions.
                </p>
            </>
        ),
    },
    {
        id: "health",
        title: "Health requirements at the border",
        body: (
            <>
                <h3 className="font-semibold text-foreground">
                    Yellow fever vaccination
                </h3>

                <p>
                    Yellow fever entry requirements depend on the countries you
                    have visited and the route you take. Kenya and Tanzania may
                    require proof of vaccination from travellers arriving from
                    countries with yellow fever transmission risk. Tanzania also
                    applies a transit rule for certain airport connections exceeding
                    twelve hours.
                </p>

                <p>
                    Rwanda also applies yellow fever requirements to travellers
                    arriving from countries with yellow fever risk or active
                    transmission. Uganda removed its general certificate
                    requirement for entry in October 2026, but other countries
                    may still require proof when you arrive from Uganda.
                </p>

                <p>
                    For multi-country safaris, carry your International Certificate
                    of Vaccination or Prophylaxis if you have been vaccinated.
                    Confirm the exact requirements for your route with an official
                    health authority or travel clinic.
                </p>

                <p>
                    Reference:{" "}
                    <ExternalLink href="https://www.who.int/health-topics/yellow-fever">
                        World Health Organization — Yellow Fever
                    </ExternalLink>.
                </p>

                <div className="my-5 border-t border-border" />

                <h3 className="font-semibold text-foreground">
                    Vaccinations and malaria prevention
                </h3>

                <p>
                    Speak to a qualified travel-health professional at least six
                    weeks before departure. Ask about recommended vaccinations,
                    malaria prevention and any health precautions relevant to your
                    destinations and activities.
                </p>

                <p>
                    Keep checking official travel-health advice close to your
                    departure date, especially if there are disease alerts or
                    temporary border measures in the region.
                </p>
            </>
        ),
    },
    {
        id: "travel-checklist",
        title: "Your pre-departure checklist",
        body: (
            <>
                <p>
                    Before leaving home, take a few minutes to confirm the
                    essentials for a smooth arrival.
                </p>

                <Bullets
                    items={[
                        "Passport validity and blank pages checked.",
                        "Visa or eTA approved for each destination where required.",
                        "Government-required inbound travel insurance arranged where applicable.",
                        "Yellow fever certificate checked against your full route.",
                        "Return or onward travel documents available where required.",
                        "Copies of important documents saved securely offline.",
                        "Travel clinic advice and personal medication arranged.",
                    ]}
                />
            </>
        ),
    },
];

export default function VisaInformationPage() {
    return (
        <GuideLayout
            title="Visa & Entry Requirements"
            description="Plan your East African journey with practical guidance on visas, travel insurance and health requirements."
            sections={SECTIONS}
            note={
                <div className="space-y-3">
                    <p>
                        <strong className="text-foreground">
                            Important travel notice.
                        </strong>{" "}
                        Entry requirements can change without notice and may vary
                        according to nationality, passport type and travel history.
                        Always confirm the latest rules with the relevant government
                        authority before departure.
                    </p>

                    <p>
                        Last reviewed: {ENTRY_RULES_CHECKED}.
                    </p>

                    <p>
                        Need help planning your route?{" "}
                        <Link
                            href="/contact"
                            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                        >
                            Contact our team
                        </Link>{" "}
                        and we will help you prepare for your trip.
                    </p>
                </div>
            }
        />
    );
}
