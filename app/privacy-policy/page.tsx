import type { Metadata } from "next";
import JsonLdScript from "@/components/common/json-ld-script";
import LegalPageView from "@/components/common/legal-page-view";
import { getLegalPageData, getPageSchemas } from "@/lib/apis";
import {
  buildBreadcrumbJsonLd,
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import { SITE_NAME } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getLegalPageData("privacyPolicyPage").catch(() => null);
  const title = data?.metaTitle?.trim() || `${data?.title?.trim() || "Privacy Policy"} | ${SITE_NAME}`;
  const description =
    data?.metaDescription?.trim() ||
    `Read the Privacy Policy for ${SITE_NAME} in Odenton, MD.`;

  return {
    title,
    description,
    alternates: {
      canonical: "/privacy-policy",
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function PrivacyPolicyPage() {
  const [data, pageSchemas] = await Promise.all([
    getLegalPageData("privacyPolicyPage").catch(() => null),
    getPageSchemas().catch(() => null),
  ]);

  const pageTitle = data?.title?.trim() || "Privacy Policy";
  const pageDescription =
    data?.metaDescription?.trim() ||
    `Read the Privacy Policy for ${SITE_NAME} in Odenton, MD.`;

  const pageSchema = resolveSchemaTemplate(
    pageSchemas?.pageSchemaTemplate,
    createSchemaTemplateContext("/privacy-policy", {
      pageTitle: data?.metaTitle?.trim() || `${pageTitle} | ${SITE_NAME}`,
      metaTitle: data?.metaTitle,
      metaDescription: data?.metaDescription,
      pageDescription,
    }),
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: pageTitle, path: "/privacy-policy" },
  ]);

  return (
    <>
      <JsonLdScript schema={pageSchema} id="webpage-schema" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalPageView data={data} fallbackTitle="Privacy Policy" />
    </>
  );
}

