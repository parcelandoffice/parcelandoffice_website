import BlogDetail from "@/components/blog/BlogDetail";
import JsonLdScript from "@/components/common/json-ld-script";
import {
  getPageSchemas,
  getPostBySlug,
  getRelatedPostsByCategory,
} from "@/lib/apis";
import { getSiteUrl } from "@/lib/constants";
import { urlFor } from "@/lib/sanity-image-builder";
import {
  buildBreadcrumbJsonLd,
  createSchemaTemplateContext,
  resolveSchemaTemplate,
} from "@/lib/schema-template";
import { Blog, SanityPost } from "@/lib/types";
import type { Metadata } from "next";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return {
            title: "Blog | Parcel & Office Solutions",
        };
    }

    return {
        title: post.metaTitle || `${post.title} | Parcel & Office Solutions`,
        description: post.metaDescription || post.short_description,
        alternates: {
            canonical: `${getSiteUrl()}/blog/${slug}`,
        },
    };
}

const BlogDetailPage = async ({ params }: PageProps) => {
    const { slug } = await params;
    const [blogDetail, pageSchemas] = await Promise.all([
        getPostBySlug(slug),
        getPageSchemas().catch(() => null),
    ]);
    const categoryIdentifier =
        blogDetail?.categories?.[0]?.title ||
        blogDetail?.categories?.[0]?._id ||
        "Shipping & Logistics";
    const relatedBlogs: Blog[] = blogDetail
        ? await getRelatedPostsByCategory(categoryIdentifier, blogDetail._id, 3)
        : [];

    const blogImageUrl = blogDetail?.mainImage
        ? urlFor(blogDetail.mainImage).url()
        : undefined;
    const schemaContext = blogDetail
        ? createSchemaTemplateContext(`/blog/${slug}`, {
              pageTitle: blogDetail.title,
              metaTitle: blogDetail.metaTitle,
              metaDescription: blogDetail.metaDescription,
              pageDescription: blogDetail.short_description,
              publishedAt: blogDetail.publishedAt,
              modifiedAt: blogDetail._updatedAt || blogDetail.publishedAt,
              blogTitle: blogDetail.title,
              blogDescription: blogDetail.short_description,
              blogImageUrl,
              authorName: blogDetail.author?.name,
          })
        : null;
    const pageSchema = schemaContext
        ? resolveSchemaTemplate(pageSchemas?.pageSchemaTemplate, schemaContext)
        : null;
    const blogSchema = schemaContext
        ? resolveSchemaTemplate(pageSchemas?.blogSchemaTemplate, schemaContext)
        : null;
    const blogBreadcrumbSchema = schemaContext
        ? resolveSchemaTemplate(
              pageSchemas?.blogBreadcrumbSchemaTemplate,
              schemaContext,
          )
        : null;
    const fallbackBreadcrumbJsonLd = blogDetail
        ? buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: blogDetail.title, path: `/blog/${slug}` },
          ])
        : null;

    return (
        <>
            <JsonLdScript schema={pageSchema} id="webpage-schema" />
            <JsonLdScript schema={blogSchema} id="blog-schema" />
            {blogBreadcrumbSchema ? (
                <JsonLdScript
                    schema={blogBreadcrumbSchema}
                    id="blog-breadcrumb-schema"
                />
            ) : (
                fallbackBreadcrumbJsonLd && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(fallbackBreadcrumbJsonLd),
                        }}
                    />
                )
            )}
            <BlogDetail
                blogDetail={blogDetail as SanityPost}
                relatedBlogs={relatedBlogs}
            />
        </>
    );
};

export default BlogDetailPage;
