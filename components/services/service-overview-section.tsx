import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { Sparkles } from "lucide-react";
import type { ServiceDetail } from "@/lib/service-details";

export const overviewRichTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="font-sans font-normal text-muted">{children}</p>,
    h2: ({ children }) => (
      <h2 className="font-display mt-4 mb-2 text-xl font-bold text-primary-dark">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display mt-3 mb-1.5 text-lg font-bold text-primary-dark">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display mt-3 mb-1 text-base font-bold text-primary-dark">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-4 italic text-muted">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-1.5 pl-5 text-muted">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-1.5 pl-5 text-muted">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline">{children}</span>,
    "strike-through": ({ children }) => <span className="line-through">{children}</span>,
    code: ({ children }) => <span className="font-sans">{children}</span>,
    link: ({ value, children }) => {
      const href = value?.href || "#";
      const isExternal = /^https?:\/\//i.test(href);
      return isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline underline-offset-2 hover:text-accent"
        >
          {children}
        </a>
      ) : (
        <Link href={href} className="font-medium text-primary underline underline-offset-2 hover:text-accent">
          {children}
        </Link>
      );
    },
  },
};

export default function ServiceOverviewSection({
  service,
}: {
  service: ServiceDetail;
}) {
  if (service.showOverview === false) return null;

  const hasContent =
    Boolean(service.overviewHeading) ||
    Boolean(service.overviewParagraphs && service.overviewParagraphs.length > 0);

  if (!hasContent) return null;

  const eyebrow = service.overviewEyebrow || "";
  const heading = service.overviewHeading || "";
  const paragraphs = service.overviewParagraphs || [];
  const overviewImage = service.overviewImage || service.heroImage;
  const imageAlt = service.overviewImageAlt || heading || service.title || "";

  return (
    <section
      id="overview"
      aria-labelledby="service-overview-heading"
      className="bg-surface pt-10 sm:pt-12 lg:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-surface via-surface-muted/30 to-surface-muted p-6 sm:p-10 lg:p-12 shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Copy */}
            <div className="lg:col-span-7">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-black uppercase tracking-wider text-accent shadow-2xs">
                  <Sparkles className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </div>
              )}

              {heading && (
                <h2
                  id="service-overview-heading"
                  className="font-display mt-3 text-2xl font-black tracking-tight text-primary-dark sm:text-3xl lg:text-4xl"
                >
                  {heading}
                </h2>
              )}

              {paragraphs.length > 0 && (
                <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-muted">
                  {paragraphs.map((para, idx) =>
                    Array.isArray(para) ? (
                      <PortableText
                        key={idx}
                        value={para}
                        components={overviewRichTextComponents}
                      />
                    ) : (
                      <p key={idx} className="font-normal text-muted">
                        {para}
                      </p>
                    ),
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Visual Image */}
            {overviewImage && (
              <div className="lg:col-span-5">
                <div className="group relative mx-auto w-full max-w-lg lg:max-w-none">
                  <div
                    className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-accent/20 to-primary/20 opacity-40 blur-xl transition duration-500 group-hover:opacity-75"
                    aria-hidden="true"
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-surface p-2 sm:p-2.5 shadow-md transition-all duration-300 hover:border-accent/40 hover:shadow-lg">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-muted sm:aspect-[16/11]">
                      <Image
                        src={overviewImage}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 1024px) 460px, 100vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-dark/25 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

