import { Suspense } from "react";
import type { Metadata } from "next";
import TrackingPageClient from "@/components/tracking/tracking-page-client";
import { SITE_NAME } from "@/lib/site-data";
import { getSiteUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Track Your Shipment | ${SITE_NAME}`,
  description:
    "Track packages for DHL, FedEx, UPS, and USPS in one place at Parcel & Office Solutions in Odenton, MD.",
  alternates: {
    canonical: `${getSiteUrl()}/tracking`,
  },
};

export default function TrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm text-muted">
          Loading tracking tool...
        </div>
      }
    >
      <TrackingPageClient />
    </Suspense>
  );
}

