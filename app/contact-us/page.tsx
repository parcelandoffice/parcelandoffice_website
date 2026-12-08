import ContactCtaSection from "@/components/home/contact-cta-section";
import JsonLdScript from "@/components/common/json-ld-script";
import { getPageSchemas, getPageSeoData } from "@/lib/apis";
import {
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import { BUSINESS, SITE_NAME, STORE_HOURS } from "@/lib/site-data";
import { getPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await getPageMetadata("contact").catch(() => null);

  const titleStr =
    typeof metadata?.title === "string"
      ? metadata.title
      : metadata?.title && "default" in metadata.title
      ? metadata.title.default
      : "";

  // If the fetched metadata still has old defaults or is missing, use brand-accurate metadata
  if (!metadata || !titleStr || titleStr.includes("RP Law")) {
    return {
      title: `Contact Us | ${SITE_NAME} - Odenton, MD`,
      description: `Get in touch with ${SITE_NAME} in Odenton, MD. FedEx, UPS, DHL & USPS shipping, faxing, notary public, professional packing, and printing. Phone: ${BUSINESS.phone}, Fax: ${BUSINESS.fax}.`,
      alternates: {
        canonical: "/contact-us",
      },
    };
  }

  return metadata;
}

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact Us | ${SITE_NAME}`,
  description: `Store hours, physical address, phone, fax, and contact form for ${SITE_NAME} in Odenton, MD.`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: SITE_NAME,
    telephone: BUSINESS.phone,
    faxNumber: BUSINESS.fax,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.addressLines[0],
      addressLocality: "Odenton",
      addressRegion: "MD",
      postalCode: "21113",
      addressCountry: "US",
    },
    openingHoursSpecification: STORE_HOURS.filter((h) => h.open).map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
  },
};

export default async function ContactUs() {
  const [pageSchemas, pageSeo] = await Promise.all([
    getPageSchemas().catch(() => null),
    getPageSeoData().catch(() => null),
  ]);

  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext("/contact-us", {
      pageTitle:
        pageSeo?.contactPageSeo?.metaTitle ||
        `Contact Us | ${SITE_NAME} - Odenton, MD`,
      metaTitle: pageSeo?.contactPageSeo?.metaTitle,
      metaDescription: pageSeo?.contactPageSeo?.metaDescription,
      pageDescription:
        pageSeo?.contactPageSeo?.metaDescription ||
        `Get in touch with ${SITE_NAME} in Odenton, MD. FedEx, UPS, DHL & USPS shipping, faxing, notary public, professional packing, and printing.`,
    }),
  );

  return (
    <>
      <JsonLdScript schema={pageSchema} id="webpage-schema" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <ContactCtaSection isContactPage={true} />
    </>
  );
}