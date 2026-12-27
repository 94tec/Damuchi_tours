import type { Metadata } from "next";
import Link from "next/link";

import { Bullets, ExternalLink, GuideLayout, type GuideSection } from "@/components/travel/guide-layout";
import { ENTRY_RULES_CHECKED } from "@/lib/faq/faq";

export const metadata: Metadata = {
    title: "Visa Information | Kivana Trails & Safaris",
    description: "Entry permits, insurance and health rules for Kenya, Tanzania, Uganda and Rwanda.",
};

const SECTIONS: GuideSection[] = [
    {
        id: "before-you-apply",
        title: "Before you apply",
        body: (
            <>
                <p>Rules depend on your passport. Check the official site for each country on your route.</p>
                <Bullets
                    items={[
                        "Carry a passport with at least six months left on it and spare pages.",
                        "Apply through official government sites. Copycat sites charge extra.",
                        "Keep a printed and a phone copy of every approval and insurance certificate.",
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
                    Most visitors need an Electronic Travel Authorisation (eTA) before they travel, including children.
                    Apply at <ExternalLink href="https://www.etakenya.go.ke">etakenya.go.ke</ExternalLink>.
                </p>
                <p>
                    Since October 2026 most foreign visitors must also buy Kenya's inbound travel health insurance, even
                    with a policy from home. The eTA application includes this step. Some travellers who need no eTA still
                    need the insurance.
                </p>
            </>
        ),
    },
    {
        id: "tanzania",
        title: "Tanzania and Zanzibar",
        body: (
            <>
                <p>
                    Many nationalities can use an e-visa or a visa on arrival, though some must get approval in advance.
                    Apply at <ExternalLink href="https://visa.immigration.go.tz">visa.immigration.go.tz</ExternalLink>.
                </p>
                <p>
                    Foreign visitors also need government inbound travel insurance: mainland Tanzania since October 2026,
                    and Zanzibar under its own earlier rule. A policy from home does not replace it.
                </p>
            </>
        ),
    },
    {
        id: "uganda",
        title: "Uganda",
        body: (
            <>
                <p>
                    Most visitors need an e-visa before travel. Apply at{" "}
                    <ExternalLink href="https://visas.immigration.go.ug">visas.immigration.go.ug</ExternalLink>.
                </p>
                <p>
                    Uganda announced in October 2026 that a{" "}
                    <ExternalLink href="https://www.immigration.go.ug/node/254">yellow fever certificate is no longer mandatory</ExternalLink>{" "}
                    for entry. Its neighbours may still ask for one when you arrive from Uganda.
                </p>
                <p>Travellers arriving or departing must complete an online passenger locator form.</p>
            </>
        ),
    },
    {
        id: "rwanda",
        title: "Rwanda",
        body: (
            <p>
                You can get a visa on arrival or apply in advance at{" "}
                <ExternalLink href="https://irembo.gov.rw">irembo.gov.rw</ExternalLink>. Rwanda also restricts entry for
                people who have recently been in the Democratic Republic of the Congo.
            </p>
        ),
    },
    {
        id: "east-africa-visa",
        title: "One visa, three countries",
        body: (
            <p>
                The East Africa Tourist Visa covers Kenya, Uganda and Rwanda for up to 90 days and costs US$100. Apply to
                the country you will enter first. It does not cover Tanzania, and it does not replace any country's
                insurance rule.
            </p>
        ),
    },
    {
        id: "health",
        title: "Health at the border",
        body: (
            <>
                <p>
                    <strong className="text-foreground">Yellow fever.</strong> Kenya, Tanzania and Rwanda ask for a
                    certificate if you arrive from a country with yellow fever risk, which includes Uganda and Kenya. For
                    Kenya and Tanzania a long connection in such a country, about 12 hours or more, can count too.
                </p>
                <p>
                    <strong className="text-foreground">Ebola screening.</strong> An outbreak in the Democratic Republic of
                    the Congo has led to checks at East African entry points, and some countries have travel
                    restrictions. Check your government's advice close to departure, including rules for your return.
                </p>
                <p>Ask a travel clinic about vaccines and malaria prevention at least six weeks before you go.</p>
            </>
        ),
    },
];

export default function VisaInformationPage() {
    return (
        <GuideLayout
            title="Visa Information"
            description="Entry requirements for Kenya, Tanzania, Uganda and Rwanda."
            sections={SECTIONS}
            note={
                <p>
                    Checked {ENTRY_RULES_CHECKED}. Entry rules change at short notice, and the official sites have the
                    final word. Questions about your route?{" "}
                    <Link href="/contact" className="font-medium text-foreground underline underline-offset-4">Ask our team</Link>.
                </p>
            }
        />
    );
}