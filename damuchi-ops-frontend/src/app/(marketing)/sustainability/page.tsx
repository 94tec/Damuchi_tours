
import type { Metadata } from "next";

import {
    Bullets,
    GuideLayout,
    type GuideSection,
} from "@/components/travel/guide-layout";

export const metadata: Metadata = {
    title: "Responsible Travel & Sustainability | Kivana Trails & Safaris",
    description:
        "Discover practical ways to protect East Africa's wildlife, respect local cultures, support communities and travel more responsibly.",
};

const SECTIONS: GuideSection[] = [
    {
        id: "our-approach",
        title: "Travel with purpose",
        body: (
            <>
                <p>
                    East Africa is home to extraordinary wildlife,
                    remarkable landscapes and communities with
                    rich cultural traditions. These places are
                    worth experiencing — and worth protecting.
                </p>
                <p>
                    Responsible travel begins with thoughtful
                    choices. From respecting wildlife and
                    supporting local businesses to reducing waste
                    and understanding local customs, small
                    decisions can contribute to a more positive
                    travel experience.
                </p>
                <p>
                    At Kivana Trails & Safaris, we encourage
                    travellers to approach every destination
                    with curiosity, consideration and respect.
                </p>
            </>
        ),
    },
    {
        id: "wildlife",
        title: "Respect wildlife and natural habitats",
        body: (
            <>
                <p>
                    Wildlife encounters are among the most
                    memorable experiences in East Africa. They
                    should always take place with the wellbeing
                    of animals and the protection of their
                    habitats in mind.
                </p>
                <Bullets
                    items={[
                        "Observe animals from a respectful distance and follow your guide's instructions.",
                        "Never pressure a driver to approach, chase, surround or block an animal for a photograph.",
                        "Keep noise to a minimum, avoid sudden movements and never feed wild animals.",
                        "Do not touch, tease or attempt to attract wildlife.",
                        "Respect park regulations, designated routes and speed limits.",
                        "Never purchase ivory, rhino horn, turtle shell, coral or products made from protected wildlife.",
                        "When visiting primates, follow ranger instructions on distancing, hygiene, masks and visitor health requirements.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "communities",
        title: "Support local communities",
        body: (
            <>
                <p>
                    Travel is also an opportunity to connect
                    with the people, traditions and creativity
                    that make each destination unique.
                </p>
                <Bullets
                    items={[
                        "Purchase locally made crafts, artwork and products directly from their makers where possible.",
                        "Choose locally owned accommodation, restaurants, guides and experiences when they meet your needs.",
                        "Pay agreed prices fairly and avoid treating local crafts or services as having little value.",
                        "Ask permission before photographing people, homes, ceremonies or community activities.",
                        "Respect cultural traditions, religious practices and local dress expectations.",
                        "Support community initiatives through established organisations with transparent activities.",
                        "Avoid giving money, sweets or gifts directly to children in ways that may encourage dependency or disrupt education.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "environment",
        title: "Protect the environment",
        body: (
            <>
                <p>
                    East Africa's ecosystems range from
                    savannah and forests to mountains, lakes
                    and coral reefs. Responsible habits help
                    reduce the pressure tourism can place
                    on these environments.
                </p>
                <Bullets
                    items={[
                        "Carry a reusable water bottle and refill it where safe drinking water is available.",
                        "Avoid unnecessary single-use plastics, disposable packaging and litter.",
                        "Use designated waste and recycling facilities where available.",
                        "Conserve water, particularly in dry regions and destinations where water is limited.",
                        "Switch off lights, air conditioning and electrical equipment when not needed.",
                        "Stay on established walking routes and avoid damaging vegetation.",
                        "At the coast, avoid standing on, touching or collecting coral and marine life.",
                        "Use reef-conscious sun protection and follow local marine conservation guidance.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "coastal-travel",
        title: "Travel responsibly along the coast",
        body: (
            <>
                <p>
                    Kenya and Tanzania's coastlines are home
                    to sensitive marine habitats, coral reefs
                    and important coastal communities.
                </p>
                <Bullets
                    items={[
                        "Never stand on coral reefs or remove coral, shells or marine organisms from protected areas.",
                        "Avoid touching, chasing or feeding sea turtles and other marine wildlife.",
                        "Choose responsible snorkelling, diving and marine excursion operators.",
                        "Follow local guidance when visiting marine parks and protected coastal areas.",
                        "Dispose of rubbish responsibly and never leave plastic on beaches.",
                        "Respect fishing communities and local coastal traditions.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "responsible-accommodation",
        title: "Choose accommodation thoughtfully",
        body: (
            <>
                <p>
                    Accommodation choices can influence
                    the environmental and social impact
                    of a journey.
                </p>
                <Bullets
                    items={[
                        "Look for accommodation that explains its environmental and community practices.",
                        "Where practical, consider locally owned lodges, camps and guesthouses.",
                        "Avoid unnecessary daily replacement of towels and bed linen.",
                        "Use water and electricity thoughtfully.",
                        "Respect waste-management instructions at camps and lodges.",
                        "Ask accommodation providers about their conservation and community initiatives rather than relying on unverified sustainability labels.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "responsible-photography",
        title: "Photograph with respect",
        body: (
            <>
                <p>
                    Photography helps preserve memories,
                    but a photograph should never come at
                    the expense of another person's dignity
                    or an animal's wellbeing.
                </p>
                <Bullets
                    items={[
                        "Ask permission before photographing individuals and communities.",
                        "Respect requests not to be photographed.",
                        "Avoid staging wildlife encounters or asking guides to disturb animals for better photographs.",
                        "Do not use drones in parks or protected areas without the required authorisation.",
                        "Respect restrictions around sacred places, ceremonies and sensitive locations.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "responsible-adventure",
        title: "Enjoy activities responsibly",
        body: (
            <>
                <p>
                    Whether trekking through mountain
                    landscapes, exploring forests or enjoying
                    marine activities, responsible preparation
                    protects both travellers and the
                    environments they visit.
                </p>
                <Bullets
                    items={[
                        "Use qualified guides and follow official safety instructions.",
                        "Respect trekking limits, trail restrictions and protected-area regulations.",
                        "Carry out all waste, including food wrappers and personal items.",
                        "Do not remove plants, rocks, animal remains or other natural materials from protected areas.",
                        "Follow wildlife-viewing and visitor-health requirements during gorilla and chimpanzee trekking.",
                        "Choose adventure providers that explain their safety practices and environmental responsibilities.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "traveller-checklist",
        title: "Your responsible travel checklist",
        body: (
            <>
                <p>
                    A few thoughtful preparations can make
                    your journey more considerate from the
                    moment you leave home.
                </p>
                <Bullets
                    items={[
                        "Pack a reusable water bottle and reusable shopping bag.",
                        "Bring only what you need and avoid excessive packaging.",
                        "Research local customs, traditions and appropriate dress.",
                        "Carry suitable reusable or responsibly packaged toiletries.",
                        "Choose ethical wildlife encounters and responsible local experiences.",
                        "Respect photography restrictions and ask before taking portraits.",
                        "Support local businesses and fairly priced handmade products.",
                        "Leave natural places as you found them, or better.",
                    ]}
                />
            </>
        ),
    },
    {
        id: "our-commitment",
        title: "A shared responsibility",
        body: (
            <>
                <p>
                    Responsible tourism is not the work
                    of one traveller, one guide or one
                    organisation. It is a shared
                    responsibility involving visitors,
                    tourism operators, local communities,
                    conservation organisations and
                    destination authorities.
                </p>
                <p>
                    We encourage our travellers to make
                    informed choices, respect the places
                    they visit and contribute positively
                    to the communities and environments
                    that make East Africa special.
                </p>
                <p>
                    The most meaningful journeys are
                    those that leave lasting memories
                    while treating destinations and
                    their people with care.
                </p>
            </>
        ),
    },
];

export default function SustainabilityPage() {
    return (
        <GuideLayout
            title="Travel beautifully. Leave a lighter footprint."
            description="Discover East Africa with care. Explore practical ways to respect wildlife, support local communities and protect the remarkable landscapes that make every journey special."
            sections={SECTIONS}
        />
    );
}
