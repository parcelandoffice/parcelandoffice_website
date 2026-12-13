import { getServiceDetail } from "@/lib/service-details";
import { portableTextToPlainText } from "@/lib/portable-text";
import {
  getDigitalMarketingServiceBySlug,
  getShippingMailingServiceBySlug,
  getAllShippingMailingSlugs,
  getPageSchemas,
} from "@/lib/apis";
import {
  buildBreadcrumbJsonLd,
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import JsonLdScript from "@components/common/json-ld-script";
import { BUSINESS, SERVICES, SERVICES_MENU_CATEGORIES, SITE_NAME } from "@/lib/site-data";
import { ServiceTemplateDispatcher } from "@components/services/templates";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = new Set<string>();
  SERVICES.forEach((service) => slugs.add(service.slug));
  SERVICES_MENU_CATEGORIES.forEach((cat) =>
    cat.items.forEach((item) => slugs.add(item.slug))
  );

  try {
    const sanitySlugs = await getAllShippingMailingSlugs();
    sanitySlugs.forEach((s) => slugs.add(s));
  } catch {
    // Non-blocking fallback
  }

  return Array.from(slugs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = (await getShippingMailingServiceBySlug(slug)) || getServiceDetail(slug);

  if (!service) {
    const itService = await getDigitalMarketingServiceBySlug(slug);
    if (itService) {
      const itMetaTitle = itService.metaTitle?.trim() || `${itService.title} | ${SITE_NAME}`;
      const itMetaDescription =
        itService.metaDescription?.trim() ||
        portableTextToPlainText(itService.hero.description) ||
        itService.shortDescription;
      return {
        title: itMetaTitle,
        description: itMetaDescription,
      };
    }
    return {
      title: `Service Not Found | ${SITE_NAME}`,
    };
  }

  const metaTitle = service.metaTitle?.trim() || `${service.title} | ${SITE_NAME}`;
  const metaDescription =
    service.metaDescription?.trim() ||
    service.subheadline ||
    service.introParagraphs[0];

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      ...(service.heroImage
        ? {
            images: [
              {
                url: service.heroImage,
                width: 1200,
                height: 630,
                alt: service.headline || service.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [serviceFromSanity, pageSchemas] = await Promise.all([
    getShippingMailingServiceBySlug(slug),
    getPageSchemas().catch(() => null),
  ]);
  const service = serviceFromSanity || getServiceDetail(slug);


  console.log(service, "service-1111");

  if (!service) {
    const itService = await getDigitalMarketingServiceBySlug(slug);
    if (itService) {
      redirect(`/${itService.slug}-usa`);
    }
    notFound();
  }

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
    description: service.subheadline,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Odenton, MD",
    },
  };

  const breadcrumbName =
    service.breadcrumbTitle ||
    service.shortTitle ||
    service.title.split(" in ")[0];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: service.category || "Services", path: "/services" },
    { name: breadcrumbName, path: `/services/${slug}` },
  ]);

  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext(`/services/${slug}`, {
      pageTitle: service.metaTitle?.trim() || `${service.title} | ${SITE_NAME}`,
      metaTitle: service.metaTitle,
      metaDescription: service.metaDescription,
      pageDescription:
        service.metaDescription?.trim() ||
        service.subheadline ||
        service.introParagraphs[0],
    }),
  );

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
      <ServiceTemplateDispatcher service={service} />
    </>
  );
}
