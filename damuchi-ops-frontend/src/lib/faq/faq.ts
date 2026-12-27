// lib/faq.ts
// Keep payment answers in step with lib/payment-details.ts and the quote PDF.
import { HOLD_HOURS, PAYMENT_DETAILS } from "@/lib/payment-details";

export interface FaqGroup {
    id: string;
    title: string;
    items: { q: string; a: string }[];
}

/** Shown on the page. Update it whenever you re-check the entry rules. */
export const ENTRY_RULES_CHECKED = "December 2026";

export const FAQ_GROUPS: FaqGroup[] = [
    {
        id: "booking",
        title: "Planning and booking",
        items: [
            {
                q: "How do I book a trip?",
                a: "Choose a journey and send an enquiry. We reply with a quote, you accept it when you are happy, and your payment confirms the booking.",
            },
            {
                q: "How quickly will you reply?",
                a: "Usually within 2 hours.",
            },
            {
                q: "Can I change a quote before accepting it?",
                a: "Yes. Tell us what to change, such as dates, group size, places to stay or pace, before you accept.",
            },
            {
                q: "How long is a quote valid?",
                a: "Until the date shown on the quote.",
            },
            {
                q: "Where can I see my enquiries and bookings?",
                a: "Sign in to your account and open Enquiries or Bookings.",
            },
        ],
    },
    {
        id: "payments",
        title: "Payments",
        items: [
            {
                q: "How much do I pay to confirm?",
                a: `A ${PAYMENT_DETAILS.depositPercent}% deposit, due within ${HOLD_HOURS} hours of accepting your quote. The balance is due at least 14 days before you travel. If you book within 14 days of travel, you pay in full.`,
            },
            {
                q: "How can I pay?",
                a: "By M-Pesa or bank transfer. The options and account details appear on your quote and booking pages.",
            },
            {
                q: "My quote is in US dollars or another currency. What does M-Pesa charge?",
                a: "M-Pesa charges in Kenya shillings. Check the shilling amount on the payment screen and on your phone before you enter your PIN.",
            },
            {
                q: "What if my payment is more than M-Pesa allows?",
                a: "M-Pesa limits the size of each transaction (currently KES 250,000) and the daily total. Pay a smaller part at a time, or use a bank transfer.",
            },
            {
                q: "When is my booking confirmed?",
                a: "When your payment is confirmed: straight away for an M-Pesa prompt, or after our team checks a bank or paybill payment against our statement. Submitting a reference is not confirmation.",
            },
        ],
    },
    {
        id: "entry",
        title: "Visas and entry",
        items: [
            {
                q: "Do I need a visa for Kenya?",
                a: "Most visitors apply online for an Electronic Travel Authorisation (eTA) before they travel, at etakenya.go.ke. Citizens of East African Community countries and some others are exempt.",
            },
            {
                q: "What about Tanzania, Uganda and Rwanda?",
                a: "Each has its own rules. Tanzania offers an e-visa or a visa on arrival to many nationalities, Uganda asks most visitors to get an e-visa in advance, and Rwanda offers a visa online or on arrival. Check the official immigration site for your passport.",
            },
            {
                q: "Is travel insurance compulsory?",
                a: "Since October 2026, Kenya and mainland Tanzania require most foreign visitors to buy their national inbound insurance, even if you already have a policy. Kenya includes it in the eTA application. Zanzibar has its own requirement.",
            },
        ],
    },
    {
        id: "on-trip",
        title: "On your trip",
        items: [
            {
                q: "When is the best time to go?",
                a: "It depends on what you want to see. Our Best Time To Visit page shows safari, gorilla and coast seasons month by month.",
            },
            {
                q: "Do I need a permit to see gorillas?",
                a: "Yes, in both Uganda and Rwanda. Tell us your dates early, because permits can run out in busy months.",
            },
            {
                q: "Can I ask for a guide who speaks my language?",
                a: "Mention your language in your enquiry and we will check who is available.",
            },
        ],
    },
];
