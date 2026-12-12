import {
  getAllDigitalMarketingSlugs,
  getItServiceBySlug,
  getPageSchemas,
} from "@/lib/apis";
import { getSiteUrl } from "@/lib/constants";
import { portableTextToPlainText } from "@/lib/portable-text";
import {
  buildBreadcrumbJsonLd,
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import JsonLdScript from "@components/common/json-ld-script";
import { BUSINESS, SITE_NAME } from "@/lib/site-data";
import FinalCta from "@components/home/final-cta";
import DigitalFaq from "@components/digital-marketing/digital-faq";
import DigitalHero from "@components/digital-marketing/digital-hero";
import DigitalIndustries from "@components/digital-marketing/digital-industries";
import DigitalLocalMarketing from "@components/digital-marketing/digital-local-marketing";
import DigitalOverview from "@components/digital-marketing/digital-overview";
import DigitalPlatforms from "@components/digital-marketing/digital-platforms";
import DigitalProcess from "@components/digital-marketing/digital-process";
import DigitalServicesList from "@components/digital-marketing/digital-services-list";
import Testimonials from "@components/home/testimonials";
import DigitalWhyChoose from "@components/digital-marketing/digital-why-choose";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllDigitalMarketingSlugs();
  return slugs.map((slug) => ({
    slug: `${slug.replace(/-usa$/, "")}-usa`,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = slug.replace(/-usa$/, "");
  const service = await getItServiceBySlug(slug);

  if (!service) {
    return {
      title: `Service Not Found | ${SITE_NAME}`,
    };
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${cleanSlug}-usa`;
  const metaTitle = service.metaTitle?.trim() || `${service.title} | ${SITE_NAME}`;
  const metaDescription =
    service.metaDescription?.trim() ||
    portableTextToPlainText(service.hero.description) ||
    service.shortDescription;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: pageUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: service.hero.heroImage,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [service.hero.heroImage],
    },
  };
}

export default async function DigitalMarketingServiceUsaPage({ params }: Props) {
  const { slug } = await params;

  // If accessed without '-usa', redirect to canonical USA format
  if (!slug.endsWith("-usa")) {
    const candidate = await getItServiceBySlug(slug);
    if (candidate) {
      redirect(`/${slug}-usa`);
    }
  }

  const [service, pageSchemas] = await Promise.all([
    getItServiceBySlug(slug),
    getPageSchemas().catch(() => null),
  ]);

  if (!service) {
    notFound();
  }

  const canonicalSlug = `${service.slug.replace(/-usa$/, "")}-usa`;
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/${canonicalSlug}`;
  const heroDescriptionText = portableTextToPlainText(service.hero.description);
  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext(`/${canonicalSlug}`, {
      pageTitle: service.metaTitle?.trim() || `${service.title} | ${SITE_NAME}`,
      metaTitle: service.metaTitle,
      metaDescription: service.metaDescription,
      pageDescription:
        service.metaDescription?.trim() ||
        heroDescriptionText ||
        service.shortDescription,
    }),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
      telephone: BUSINESS.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "8777 Piney Orchard Pkwy Ste B",
        addressLocality: "Odenton",
        addressRegion: "MD",
        postalCode: "21113",
        addressCountry: "US",
      },
    },
    description: heroDescriptionText,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "United States",
    },
    url: canonicalUrl,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "IT & Digital Marketing Services", path: "/digital-marketing-services" },
    { name: service.title, path: `/${canonicalSlug}` },
  ]);

  return (
    <>
      <JsonLdScript schema={pageSchema} id="webpage-schema" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background text-foreground">
        {/* Section 1: Hero Section */}
        {service.showHero !== false && <DigitalHero service={service} />}

        {/* Section 2: Service Overview */}
        {service.showOverview !== false && <DigitalOverview service={service} />}

        {/* Section 3: Solutions / Services List */}
        {service.showSolutions !== false && <DigitalServicesList service={service} />}

        {/* Section 4: Platforms We Manage */}
        {service.showPlatforms !== false && <DigitalPlatforms service={service} />}

        {/* Section 5: Industries We Serve */}
        {service.showIndustries !== false && <DigitalIndustries service={service} />}

        {/* Section 6: Local Social Media Marketing in Odenton, MD */}
        {service.showLocalMarketing !== false && <DigitalLocalMarketing service={service} />}

        {/* Section 7: Marketing Process */}
        {service.showProcess !== false && <DigitalProcess service={service} />}

        {/* Section 8: Why Choose Us */}
        {service.showWhyChooseUs !== false && <DigitalWhyChoose service={service} />}

        {/* Client Testimonials (after Why Choose Us) - using home page Testimonials section */}
        {service.showTestimonials !== false && (
          <Testimonials
            testimonialTag={service.testimonials?.eyebrow || "CLIENT TESTIMONIALS"}
            testimonialTitle={service.testimonials?.heading || "What Our Clients Say"}
            testimonialDescription={service.testimonials?.description}
            testimonials={
              service.testimonials?.items && service.testimonials.items.length > 0
                ? service.testimonials.items.map((item, idx) => ({
                  _id: item.clientName || `test-${idx}`,
                  name: item.clientName,
                  role: item.role
                    ? item.company
                      ? `${item.role}, ${item.company}`
                      : item.role
                    : item.company,
                  description: item.quote,
                  star: item.rating || 5,
                }))
                : undefined
            }
          />
        )}

        {/* Section 9: Frequently Asked Questions */}
        {service.showFaqs !== false && <DigitalFaq service={service} />}

        {/* Section 10: Final Call to Action */}
        {service.showFinalCta !== false && (
          <FinalCta
            eyebrow={service.finalCta?.eyebrow}
            title={service.finalCta?.heading}
            description={service.finalCta?.description}
            primaryText={service.finalCta?.ctaText}
            primaryHref={service.finalCta?.ctaHref}
            secondaryText={service.finalCta?.secondaryCtaText}
            secondaryHref={service.finalCta?.secondaryCtaHref}
          />
        )}
      </main>
    </>
  );
}
