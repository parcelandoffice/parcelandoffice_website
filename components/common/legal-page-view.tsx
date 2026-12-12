import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import type { LegalPageData } from "@/lib/types";

const legalRichTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-4 font-sans text-sm sm:text-base leading-relaxed text-muted last:mb-0">
        {children}
      </p>
    ),
    h1: ({ children }) => (
      <h2 className="font-display mt-8 mb-3 text-2xl font-extrabold text-primary-dark">
        {children}
      </h2>
    ),
    h2: ({ children }) => (
      <h2 className="font-display mt-8 mb-3 text-xl sm:text-2xl font-extrabold text-primary-dark">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display mt-6 mb-2 text-lg sm:text-xl font-bold text-primary-dark">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display mt-5 mb-2 text-base sm:text-lg font-bold text-primary-dark">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-5 border-l-4 border-accent bg-surface-muted/60 px-4 py-3 font-sans italic text-muted rounded-r-xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 list-disc space-y-2 pl-6 font-sans text-sm sm:text-base leading-relaxed text-muted">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 list-decimal space-y-2 pl-6 font-sans text-sm sm:text-base leading-relaxed text-muted">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline">{children}</span>,
    "strike-through": ({ children }) => (
      <span className="line-through">{children}</span>
    ),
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
        <Link
          href={href}
          className="font-medium text-primary underline underline-offset-2 hover:text-accent"
        >
          {children}
        </Link>
      );
    },
  },
};

export default function LegalPageView({
  data,
  fallbackTitle,
}: {
  data: LegalPageData | null;
  fallbackTitle: string;
}) {
  const title = data?.title?.trim() || fallbackTitle;
  const eyebrow = data?.eyebrow?.trim() || "LEGAL & COMPLIANCE";
  const lastUpdated = data?.lastUpdated?.trim();
  const hasContent = Array.isArray(data?.content) && data.content.length > 0;

  return (
    <div className="bg-surface">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface-muted/70 via-surface to-surface py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight
                  className="h-3.5 w-3.5 text-muted-light/60"
                  aria-hidden="true"
                />
              </li>
              <li>
                <span className="font-bold text-primary" aria-current="page">
                  {title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-black uppercase tracking-wider text-accent shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="font-display mt-3.5 text-3xl font-black tracking-tight text-primary-dark sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          {lastUpdated && (
            <p className="mt-3 text-xs sm:text-sm font-medium text-muted">
              Last Updated: <span className="text-foreground font-semibold">{lastUpdated}</span>
            </p>
          )}
        </div>
      </section>

      {/* Rich Text Body */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border/80 bg-surface p-6 sm:p-10 shadow-[var(--shadow-card)]">
            {hasContent ? (
              <PortableText
                value={data!.content!}
                components={legalRichTextComponents}
              />
            ) : (
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Content for {title} is being updated. Please{" "}
                <Link
                  href="/contact-us"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-accent"
                >
                  contact us
                </Link>{" "}
                if you have any questions.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

