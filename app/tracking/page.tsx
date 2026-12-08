import { Suspense } from "react";
import type { Metadata } from "next";
import JsonLdScript from "@/components/common/json-ld-script";
import TrackingPageClient from "@/components/tracking/tracking-page-client";
import { getPageSchemas } from "@/lib/apis";
import {
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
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

export default async function TrackingPage() {
  const pageSchemas = await getPageSchemas().catch(() => null);
  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext("/tracking", {
      pageTitle: `Track Your Shipment | ${SITE_NAME}`,
      pageDescription:
        "Track packages for DHL, FedEx, UPS, and USPS in one place at Parcel & Office Solutions in Odenton, MD.",
    }),
  );

  return (
    <>
      <JsonLdScript schema={pageSchema} id="webpage-schema" />
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center text-sm text-muted">
            Loading tracking tool...
          </div>
        }
      >
        <TrackingPageClient />
      </Suspense>
    </>
  );
}

