import { BUSINESS, SITE_NAME, STORE_HOURS } from "@/lib/site-data";
import ParcelHero from "@components/home/parcel-hero";
import HowItWorks from "@components/home/how-it-works";
import ServicesGrid from "@components/home/services-grid";
import TrackingAndPickup from "@components/home/tracking-and-pickup";
import WelcomeSection from "@components/home/welcome-section";
import WhyChooseUs from "@components/home/why-choose-us";
import Testimonials from "@components/home/testimonials";
import Faq from "@components/home/faq";
import FinalCta from "@components/home/final-cta";
import ContactCtaSection from "@components/home/contact-cta-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${SITE_NAME} | FedEx, UPS, DHL & USPS Shipping in Odenton, MD`,
  description:
    "Ship, pack, print and track with Parcel & Office Solutions in Odenton, MD. FedEx, UPS, DHL & USPS shipping, professional packing, notary, mailbox rental, passport photos and more.",
  alternates: { canonical: "/" },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "8777 Piney Orchard Pkwy Ste B",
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
};

import {
  getHomePageData,
  getPageSchemas,
  getPageSeoData,
  getServices,
} from "@/lib/apis";
import {
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import JsonLdScript from "@components/common/json-ld-script";

export default async function Home() {
  const [homeData, services, pageSchemas, pageSeo] = await Promise.all([
    getHomePageData().catch(() => null),
    getServices().catch(() => []),
    getPageSchemas().catch(() => null),
    getPageSeoData().catch(() => null),
  ]);

  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext("/", {
      pageTitle:
        pageSeo?.homePageSeo?.metaTitle ||
        `${SITE_NAME} | FedEx, UPS, DHL & USPS Shipping in Odenton, MD`,
      metaTitle: pageSeo?.homePageSeo?.metaTitle,
      metaDescription: pageSeo?.homePageSeo?.metaDescription,
      pageDescription:
        pageSeo?.homePageSeo?.metaDescription ||
        "Ship, pack, print and track with Parcel & Office Solutions in Odenton, MD. FedEx, UPS, DHL & USPS shipping, professional packing, notary, mailbox rental, passport photos and more.",
    }),
  );

  return (
    <>
      <JsonLdScript schema={pageSchema} id="webpage-schema" />
      {pageSchemas?.homeLocalBusinessSchema ? (
        <JsonLdScript
          schema={pageSchemas.homeLocalBusinessSchema}
          id="home-local-business-schema"
        />
      ) : (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      )}
      <JsonLdScript
        schema={pageSchemas?.homeWebsiteSchema}
        id="home-website-schema"
      />
      {/* 1. Container-width sliding banners below navigation */}
      {homeData?.showHero !== false && (
        <ParcelHero slides={homeData?.heroSlides} />
      )}

      {/* 2. Live multi-carrier tracking & Today's pickups with proper alignment */}
      {homeData?.showTracking !== false && (
        <TrackingAndPickup data={homeData} />
      )}

      {/* 3. Welcome & Story */}
      {homeData?.showWelcome !== false && (
        <WelcomeSection data={homeData} />
      )}

      {/* 4. Products & Services Directory */}
      {homeData?.showServices !== false && (
        <ServicesGrid data={homeData} servicesList={services} />
      )}

      {/* 5. 3-Step Process */}
      {homeData?.showProcess !== false && (
        <HowItWorks data={homeData} />
      )}

      {/* 6. Why Choose Us */}
      {homeData?.showWhyChooseUs !== false && (
        <WhyChooseUs data={homeData} />
      )}

      {/* 7. Client Testimonials */}
      {homeData?.showTestimonials !== false && (
        <Testimonials
          testimonialTag={homeData?.testimonialTag || homeData?.testimonialBadge}
          testimonialTitle={homeData?.testimonialTitle}
          testimonialDescription={homeData?.testimonialDescription || homeData?.testimonialSubtitle}
          testimonials={homeData?.testimonials}
        />
      )}

      {/* 8. Frequently Asked Questions */}
      {homeData?.showFaq !== false && (
        <Faq
          faqTag={homeData?.faqTag}
          faqTitle={homeData?.faqTitle}
          faqDescription={homeData?.faqDescription}
          faqCtaButtonText={homeData?.faqCtaButtonText}
          faqs={homeData?.faqs}
        />
      )}

      {/* 9. Final Call to Action Banner */}
      {homeData?.showFinalCta !== false && (
        <FinalCta data={homeData} primaryHref="/contact-us" />
      )}

      {/* 10. Contact & Inquiry Section */}
      {homeData?.showContact !== false && (
        <ContactCtaSection homeData={homeData} />
      )}
    </>
  );
}
