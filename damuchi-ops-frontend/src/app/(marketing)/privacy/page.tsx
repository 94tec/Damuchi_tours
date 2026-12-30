
import type { Metadata } from "next";

import {
    LegalDocument,
    type Clause,
} from "@/components/legal/legal-document";
import {
    Bullets,
    ExternalLink,
} from "@/components/travel/guide-layout";
import { CONTACT } from "@/lib/contact/contact";
import { LEGAL } from "@/lib/legal/legal";

export const metadata: Metadata = {
    title: "Privacy Policy | Kivana Trails & Safaris",
    description:
        "Learn how Kivana Trails & Safaris collects, uses, protects and shares personal information, and understand your data protection rights.",
    robots: LEGAL.reviewed ? undefined : { index: false },
};

const STORAGE = [
    {
        name: "authsys-session",
        purpose: "Maintains your authenticated session within the current browser tab.",
        duration: "Until the tab is closed",
    },
    {
        name: "authsys-has-session",
        purpose: "Helps the application recognise that an authenticated session exists.",
        duration: "Up to 24 hours",
    },
    {
        name: "damuchi-intended-path",
        purpose: "Remembers the page you intended to visit before signing in.",
        duration: "Until the tab is closed",
    },
    {
        name: "kivana-packing",
        purpose: "Stores your packing-list selections so you can keep track of prepared items.",
        duration: "Until cleared",
    },
] as const;

const CLAUSES: Clause[] = [
    {
        id: "who-we-are",
        title: "Who we are",
        summary:
            "Understand who is responsible for your personal information and how to reach us.",
        body: (
            <>
                <p>
                    {LEGAL.entityName} ("Kivana Trails & Safaris", "we",
                    "us" or "our") provides travel planning, safari and
                    tourism-related services across East Africa.
                </p>
                <p>
                    We act as the data controller in relation to personal
                    information collected through this website, our
                    enquiries, customer accounts and booking services.
                    This means we determine why and how your personal
                    information is processed.
                </p>
                <p>
                    We are committed to handling personal information
                    responsibly and in accordance with the Kenya Data
                    Protection Act, 2019, its applicable regulations and
                    other relevant data protection requirements.
                </p>
                <p>
                    For privacy-related questions or requests, contact us
                    at{" "}
                    <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-medium text-foreground underline decoration-accent underline-offset-4"
                    >
                        {CONTACT.email}
                    </a>
                    .
                </p>
            </>
        ),
    },
    {
        id: "what-we-collect",
        title: "Personal information we collect",
        summary:
            "The information we collect depends on how you interact with our website and travel services.",
        body: (
            <>
                <p>
                    We may collect information directly from you, generate
                    information when you use our services, or receive
                    relevant information from service providers involved
                    in your booking.
                </p>
                <Bullets
                    items={[
                        "Identity and account information: your name, username, email address, telephone number and account details. Authentication may be handled through Google Firebase.",
                        "Enquiry and travel information: preferred destinations, travel dates, group size, accommodation preferences, activities, special requests and communications with our team.",
                        "Traveller and profile information: date of birth, nationality, country of residence, photographs and information about other travellers included in your booking.",
                        "Travel documentation: passport details, identification information, visa-related details and other documentation where required to arrange or deliver your trip.",
                        "Special-category information: health, dietary, accessibility or mobility information that you voluntarily provide where it is necessary to accommodate your travel requirements.",
                        "Payment information: payment amounts, transaction dates, payment references, M-Pesa telephone numbers and transaction receipt details.",
                        "Technical and security information: IP address, browser type, device information, access logs, authentication events and other information needed to maintain website security.",
                        "Communications: messages, feedback, reviews, support requests and correspondence you send to us.",
                        "Website preferences: saved tours, wishlist information and packing-list selections.",
                    ]}
                />
                <p>
                    We do not ask for your M-Pesa PIN, banking password
                    or other payment authentication credentials.
                    Payment authentication is handled through the
                    relevant payment provider.
                </p>
                <p>
                    Where information is necessary to respond to an
                    enquiry, prepare a quotation, arrange a booking or
                    provide a requested service, failure to provide it
                    may prevent us from completing that service.
                    We will identify optional information where
                    reasonably possible.
                </p>
            </>
        ),
    },
    {
        id: "how-we-collect",
        title: "How we collect information",
        summary:
            "Information may come directly from you, your use of our website or relevant travel partners.",
        body: (
            <Bullets
                items={[
                    "Directly from you when you register, complete a profile, submit an enquiry, request a quotation or make a booking.",
                    "When you communicate with us through email, telephone, messaging platforms or customer support channels.",
                    "Automatically through website functionality, browser storage, technical logs and security mechanisms.",
                    "From payment providers when a payment is initiated, processed or confirmed.",
                    "From travel partners and authorised representatives where information is required to fulfil your booking or comply with applicable requirements.",
                ]}
            />
        ),
    },
    {
        id: "why",
        title: "How and why we use your information",
        summary:
            "We use personal information for legitimate business purposes and to deliver the travel services you request.",
        body: (
            <>
                <p>
                    We process personal information only where we have
                    an appropriate lawful basis under applicable data
                    protection legislation.
                </p>
                <Bullets
                    items={[
                        "Enquiries and quotations: to understand your requirements, respond to questions and prepare suitable travel proposals.",
                        "Bookings and travel arrangements: to arrange accommodation, transport, guides, permits, activities and other requested services.",
                        "Payments: to initiate, process, reconcile and verify payments, including M-Pesa and bank transfers.",
                        "Account management: to create and maintain customer accounts, authenticate users and provide access to account features.",
                        "Customer support: to respond to requests, resolve complaints and communicate important booking information.",
                        "Legal and regulatory obligations: to maintain appropriate accounting, tax, transaction and other legally required records.",
                        "Security and fraud prevention: to protect our customers, systems and services and investigate suspected misuse.",
                        "Service improvement: to understand operational issues and improve website functionality and customer experience.",
                        "Marketing: to send promotional communications where we have the required consent or other lawful permission. You may opt out at any time.",
                    ]}
                />
                <p>
                    Depending on the purpose, our lawful basis may
                    include taking steps at your request before entering
                    into a contract, performing a contract, complying
                    with a legal obligation, pursuing legitimate
                    interests or obtaining your consent.
                </p>
                <p>
                    Where we process health-related or other
                    special-category information, we will do so only
                    where an applicable legal condition permits it,
                    including obtaining your consent where required.
                </p>
            </>
        ),
    },
    {
        id: "sharing",
        title: "When we share your information",
        summary:
            "We share information only where necessary to operate our services, fulfil bookings or meet legal obligations.",
        body: (
            <>
                <p>
                    We do not sell your personal information. However,
                    providing travel services sometimes requires us to
                    share relevant information with carefully selected
                    organisations.
                </p>
                <Bullets
                    items={[
                        "Travel and accommodation partners: hotels, lodges, camps, tour guides, transport operators, airlines and other suppliers involved in your itinerary.",
                        "Tourism and government authorities: national parks, conservation bodies, immigration authorities and permit-issuing organisations where required for your trip.",
                        "Payment providers: Safaricom and relevant banking or payment institutions to process and verify transactions.",
                        "Authentication and communication providers: Google Firebase for authentication-related services and Brevo for email communications.",
                        "Infrastructure providers: hosting, database, content delivery, network and security providers, which may include Render, Vercel and Cloudflare.",
                        "Professional advisers: legal, accounting, auditing and other professional advisers where reasonably necessary.",
                        "Public authorities: regulators, courts, law enforcement agencies or other authorities where disclosure is legally required or permitted.",
                    ]}
                />
                <p>
                    We share only the information reasonably necessary
                    for the relevant purpose. Where appropriate, our
                    service providers are required to protect the
                    information they process on our behalf and use it
                    only for authorised purposes.
                </p>
            </>
        ),
    },
    {
        id: "transfers",
        title: "International data transfers",
        summary:
            "Your information may be processed outside Kenya when technology providers or travel arrangements require it.",
        body: (
            <>
                <p>
                    Some of our technology providers may store or
                    process personal information in countries outside
                    Kenya. In addition, arranging travel across East
                    Africa may require us to share relevant traveller
                    information with suppliers or authorities in
                    Tanzania, Uganda, Rwanda and other destinations.
                </p>
                <p>
                    Where personal information is transferred outside
                    Kenya, we take reasonable steps to ensure that the
                    transfer is made in accordance with applicable
                    data protection requirements.
                </p>
                <p>
                    Depending on the circumstances, this may involve
                    assessing the destination's level of protection,
                    using appropriate contractual or other safeguards,
                    or relying on another lawful basis permitted by
                    applicable law.
                </p>
            </>
        ),
    },
    {
        id: "cookies",
        title: "Cookies and browser storage",
        summary:
            "We use browser storage and essential technologies to support authentication and website functionality.",
        body: (
            <>
                <p>
                    Our website may use cookies and browser storage
                    mechanisms, including session storage and local
                    storage, to maintain sign-in functionality,
                    remember preferences and support essential
                    website features.
                </p>
                <p>
                    The following entries describe the storage
                    mechanisms currently identified in our application:
                </p>

                <div className="overflow-x-auto rounded-xl border border-border">
                    <dl className="min-w-[34rem]">
                        {STORAGE.map((item) => (
                            <div
                                key={item.name}
                                className="grid gap-2 border-b border-border p-4 last:border-b-0 sm:grid-cols-[11rem_minmax(0,1fr)_9rem] sm:gap-4"
                            >
                                <dt className="break-all text-sm font-semibold text-foreground">
                                    {item.name}
                                </dt>
                                <dd className="text-sm leading-relaxed">
                                    {item.purpose}
                                </dd>
                                <dd className="text-sm text-muted-foreground">
                                    <span className="sm:sr-only">
                                        Retention:{" "}
                                    </span>
                                    {item.duration}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <p>
                    These technologies are intended to support
                    website functionality rather than serve
                    advertising purposes. We do not intend to use
                    advertising trackers or analytics trackers
                    through the storage mechanisms listed above.
                </p>
                <p>
                    You can manage or clear browser storage through
                    your browser settings. Clearing essential storage
                    may affect sign-in, saved preferences or other
                    website features.
                </p>
            </>
        ),
    },
    {
        id: "retention",
        title: "How long we retain information",
        summary:
            "We retain personal information only for as long as it is reasonably necessary for its intended purpose.",
        body: (
            <>
                <p>
                    We consider the nature of the information, the
                    purpose for which it was collected, our ongoing
                    relationship with you and applicable legal
                    requirements when determining retention periods.
                </p>
                <Bullets
                    items={[
                        "Account information may be retained while your account remains active and for a reasonable period afterwards where necessary.",
                        "Enquiry and booking records may be retained to manage your trip, provide support and address disputes.",
                        "Financial and transaction records may be retained for applicable accounting, tax and regulatory periods.",
                        "Security and technical logs may be retained for a limited period appropriate to security, fraud prevention and system maintenance.",
                        "Information processed on the basis of consent will be reviewed where that consent is withdrawn, subject to other applicable legal grounds for retention or processing.",
                    ]}
                />
                <p>
                    When information is no longer required, we will
                    take reasonable steps to securely delete it,
                    anonymise it or otherwise dispose of it in
                    accordance with applicable requirements.
                </p>
                <p>
                    A deletion request does not necessarily require
                    us to erase information that we must retain to
                    comply with the law, establish or defend legal
                    claims, or meet another permitted purpose.
                </p>
            </>
        ),
    },
    {
        id: "security",
        title: "How we protect your information",
        summary:
            "We apply reasonable technical and organisational measures to protect personal information.",
        body: (
            <>
                <p>
                    We take reasonable steps to protect information
                    against unauthorised access, disclosure,
                    alteration, loss or destruction.
                </p>
                <Bullets
                    items={[
                        "Encrypted connections when information is transmitted through supported secure connections.",
                        "Authentication and access controls designed to restrict access to authorised users.",
                        "Role-based permissions intended to limit staff access according to their responsibilities.",
                        "Security monitoring and technical controls to help identify suspicious activity.",
                        "Reasonable safeguards when working with service providers that process information on our behalf.",
                    ]}
                />
                <p>
                    No website, electronic transmission or storage
                    system can be guaranteed to be completely secure.
                    We therefore cannot promise absolute security.
                </p>
                <p>
                    If you believe your account or personal
                    information has been compromised, contact us
                    promptly. Where a personal data breach occurs,
                    we will take appropriate steps to investigate,
                    mitigate its effects and make notifications
                    where required by law.
                </p>
            </>
        ),
    },
    {
        id: "rights",
        title: "Your data protection rights",
        summary:
            "You have rights concerning how your personal information is collected and processed.",
        body: (
            <>
                <p>
                    Subject to applicable legal conditions and
                    limitations, you may have the right to:
                </p>
                <Bullets
                    items={[
                        "Be informed about how your personal information is collected and used.",
                        "Request access to personal information we hold about you.",
                        "Request correction of inaccurate, incomplete or outdated information.",
                        "Request deletion of personal information where there is no lawful reason for us to retain or continue processing it.",
                        "Object to certain processing activities, including processing based on legitimate interests where applicable.",
                        "Request restriction of processing in circumstances provided by law.",
                        "Request portability of personal information where the applicable requirements are met.",
                        "Withdraw consent where processing is based on your consent. Withdrawal does not affect processing that took place before withdrawal.",
                        "Make a complaint to the Office of the Data Protection Commissioner.",
                    ]}
                />
                <p>
                    To exercise your rights, email us at{" "}
                    <a
                        href={`mailto:${CONTACT.email}`}
                        className="font-medium text-foreground underline decoration-accent underline-offset-4"
                    >
                        {CONTACT.email}
                    </a>
                    .
                </p>
                <p>
                    We may request reasonable information to verify
                    your identity and protect your personal
                    information against unauthorised disclosure.
                    We will handle your request within the
                    applicable legal timeframe.
                </p>
                <p>
                    Some requests may be subject to lawful
                    restrictions, including where we must retain
                    certain records or protect the rights of others.
                </p>
            </>
        ),
    },
    {
        id: "children",
        title: "Children's information",
        summary:
            "We take particular care when collecting and handling information about children travelling with families.",
        body: (
            <>
                <p>
                    Our customer accounts and booking services are
                    intended for adults. We do not knowingly invite
                    children to independently create customer
                    accounts.
                </p>
                <p>
                    Where a booking includes a child, the parent,
                    legal guardian or appropriately authorised adult
                    should provide the information required to
                    arrange the child's travel.
                </p>
                <p>
                    We collect and use children's information only
                    where there is an appropriate lawful basis and
                    the required parental or guardian authorisation
                    or consent has been obtained, where applicable.
                    We limit the information shared with travel
                    partners to what is reasonably necessary.
                </p>
            </>
        ),
    },
    {
        id: "marketing",
        title: "Marketing communications",
        summary:
            "You remain in control of promotional emails and messages.",
        body: (
            <>
                <p>
                    We may send promotional emails or SMS messages
                    about travel experiences, offers and services
                    where we have the required consent or other
                    lawful permission.
                </p>
                <p>
                    You can opt out of marketing communications at
                    any time by using the unsubscribe instructions
                    provided in the message or contacting us
                    directly.
                </p>
                <p>
                    Opting out of marketing does not prevent us
                    from sending essential service communications,
                    such as booking confirmations, payment updates,
                    itinerary information or important account
                    notifications.
                </p>
            </>
        ),
    },
    {
        id: "third-party",
        title: "Third-party websites and services",
        summary:
            "External websites and services have their own privacy practices.",
        body: (
            <>
                <p>
                    Our website may contain links to third-party
                    websites, platforms or services. These may
                    include payment providers, travel partners,
                    government portals and external information
                    resources.
                </p>
                <p>
                    We do not control the privacy practices,
                    security or content of independent third-party
                    websites. When you visit or use those services,
                    their own privacy policies and terms may apply.
                </p>
                <p>
                    We encourage you to review the relevant
                    privacy information before providing personal
                    information directly to a third party.
                </p>
            </>
        ),
    },
    {
        id: "complaints",
        title: "Questions and complaints",
        summary:
            "Contact us about privacy concerns or raise a complaint with the relevant regulator.",
        body: (
            <>
                <p>
                    We welcome questions about this Privacy Policy
                    and how your personal information is handled.
                    If you have a concern, please contact us so
                    that we can investigate and respond.
                </p>
                <p>
                    You also have the right to lodge a complaint
                    with the{" "}
                    <ExternalLink href="https://www.odpc.go.ke">
                        Office of the Data Protection Commissioner
                    </ExternalLink>{" "}
                    in Kenya.
                </p>
            </>
        ),
    },
    {
        id: "changes",
        title: "Changes to this Privacy Policy",
        summary:
            "We may update this policy when our services, practices or legal obligations change.",
        body: (
            <>
                <p>
                    We may revise this Privacy Policy from time
                    to time to reflect changes in our operations,
                    technology, services or applicable legal
                    requirements.
                </p>
                <p>
                    The latest version will be published on this
                    page. Where a change materially affects how
                    we process personal information, we will
                    provide additional notice where required.
                </p>
                <p>
                    We encourage you to review this page
                    periodically to remain informed about how
                    your information is handled.
                </p>
            </>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <LegalDocument
            title="Privacy Policy"
            description="Your privacy matters. Learn what information we collect, how we use and protect it, and the rights you have over your personal information."
            path="/privacy"
            clauses={CLAUSES}
        />
    );
}
