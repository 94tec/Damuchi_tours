import { redirect } from "next/navigation";

import { whatsappUrl } from "@/lib/contact/contact";

export default function WhatsAppPage() {
    redirect(whatsappUrl("Hello Kivana Trails & Safaris"));
}