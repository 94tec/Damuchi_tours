"use client";
// app/me/enquiries/[id]/page.tsx — payment now lives on the booking page only.
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { enquiryApi } from "@/lib/enquiry-api";

export default function EnquiryPaymentRedirect() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [message, setMessage] = useState<string | null>(null);

    const load = useCallback(async () => {
        setMessage(null);
        try {
            const detail = await enquiryApi.myEnquiryDetail(id);
            const bookingId = (detail as { bookingId?: string | null }).bookingId;
            if (bookingId) router.replace(`/me/bookings/${bookingId}#payment`);
            else setMessage(
                detail.status === "QUOTED"
                    ? "Accept your quote first, then you can pay."
                    : "There is no booking to pay for on this enquiry yet. Contact us if you have already accepted your quote.",
            );
        } catch {
            setMessage("We couldn't load this enquiry. Check your connection and try again.");
        }
    }, [id, router]);

    useEffect(() => { void load(); }, [load]);

    if (!message) return <Skeleton className="mx-auto h-64 w-full max-w-3xl rounded-3xl" />;

    return (
        <div className="mx-auto max-w-md space-y-4 py-12 text-center">
            <p role="status" className="text-sm leading-6">{message}</p>
            <div className="flex justify-center gap-2">
                <Button variant="outline" onClick={() => void load()}>Try again</Button>
                <Button asChild><Link href="/me/enquiries">My enquiries</Link></Button>
            </div>
        </div>
    );
}