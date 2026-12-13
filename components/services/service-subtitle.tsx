import React from "react";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";

const subtitleRichTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-sans text-sm sm:text-base leading-relaxed text-muted font-medium">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-lg sm:text-xl font-bold text-primary-dark">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-base sm:text-lg font-bold text-primary-dark">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-display text-sm sm:text-base font-bold text-primary-dark">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent pl-4 italic text-muted">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-1.5 pl-5 text-left text-sm sm:text-base text-muted font-medium">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-1.5 pl-5 text-left text-sm sm:text-base text-muted font-medium">
        {children}
      </ol>
    ),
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

export default function ServiceSubtitle({
  value,
  className = "mt-2 text-sm sm:text-base leading-relaxed text-muted font-medium",
}: {
  value?: string | PortableTextBlock[];
  className?: string;
}) {
  if (!value) return null;

  if (Array.isArray(value)) {
    if (value.length === 0) return null;
    return (
      <div className={`space-y-2 ${className}`}>
        <PortableText value={value} components={subtitleRichTextComponents} />
      </div>
    );
  }

  const trimmed = value.trim();
  if (!trimmed) return null;

  return <p className={className}>{trimmed}</p>;
}

