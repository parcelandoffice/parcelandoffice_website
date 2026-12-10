import { getSiteUrl } from "./constants";

export type SchemaTemplateContext = {
  pageUrl: string;
  pageTitle: string;
  websiteUrl: string;
  publishedDate?: string;
  modifiedDate?: string;
  metaTitle?: string;
  metaDescription?: string;
  pageDescription?: string;
  languageCode?: string;
  blogTitle?: string;
  blogDescription?: string;
  blogImageUrl?: string;
  blogUrl?: string;
  authorName?: string;
  authorProfileUrl?: string;
};

const PLACEHOLDER_KEYS: Record<string, keyof SchemaTemplateContext> = {
  PAGE_URL: "pageUrl",
  PAGE_TITLE: "pageTitle",
  WEBSITE_URL: "websiteUrl",
  PUBLISH_DATE: "publishedDate",
  PUBLISHED_DATE: "publishedDate",
  MODIFIED_DATE: "modifiedDate",
  META_TITLE: "metaTitle",
  META_DESCRIPTION: "metaDescription",
  PAGE_DESCRIPTION: "pageDescription",
  LANGUAGE_CODE: "languageCode",
  BLOG_TITLE: "blogTitle",
  BLOG_DESCRIPTION: "blogDescription",
  BLOG_IMAGE_URL: "blogImageUrl",
  BLOG_URL: "blogUrl",
  AUTHOR_NAME: "authorName",
  AUTHOR_PROFILE_URL: "authorProfileUrl",
};

function absoluteUrl(path: string): string {
  const baseUrl = getSiteUrl();
  if (!path || path === "/") {
    return `${baseUrl}/`;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}

function toIsoDate(date?: string | null): string {
  if (!date) {
    return "";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toISOString();
}

export function createSchemaTemplateContext(
  path: string,
  options: {
    pageTitle: string;
    publishedAt?: string | null;
    modifiedAt?: string | null;
    metaTitle?: string | null;
    metaDescription?: string | null;
    pageDescription?: string | null;
    blogTitle?: string;
    blogDescription?: string;
    blogImageUrl?: string;
    blogUrl?: string;
    authorName?: string;
    authorProfileUrl?: string;
  },
): SchemaTemplateContext {
  const pageTitle = options.pageTitle.trim();
  const metaTitle = options.metaTitle?.trim() || pageTitle;
  const metaDescription = options.metaDescription?.trim() ?? "";
  const pageDescription = options.pageDescription?.trim() ?? metaDescription;

  return {
    pageUrl: absoluteUrl(path),
    pageTitle,
    websiteUrl: absoluteUrl("/"),
    publishedDate: toIsoDate(options.publishedAt),
    modifiedDate: toIsoDate(options.modifiedAt ?? options.publishedAt),
    metaTitle,
    metaDescription,
    pageDescription,
    blogTitle: options.blogTitle?.trim() || pageTitle,
    blogDescription: options.blogDescription?.trim() || pageDescription,
    blogImageUrl: options.blogImageUrl,
    blogUrl: options.blogUrl || absoluteUrl(path),
    authorName: options.authorName,
    authorProfileUrl: options.authorProfileUrl,
    languageCode: "en",
  };
}

export function resolveSchemaTemplate(
  template: string | null | undefined,
  context: SchemaTemplateContext,
): string | null {
  if (!template?.trim()) {
    return null;
  }

  let resolved = template;

  for (const [label, key] of Object.entries(PLACEHOLDER_KEYS)) {
    const value = context[key] ?? "";
    resolved = resolved.replaceAll(`{{${label}}}`, value);
  }

  return resolved;
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

