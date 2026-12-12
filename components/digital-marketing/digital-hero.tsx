import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { ChevronRight, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { overviewRichTextComponents } from "@/components/services/service-overview-section";
import type { DigitalMarketingServiceData } from "@/lib/digital-marketing-data";

interface DigitalHeroProps {
  service: DigitalMarketingServiceData;
}

export default function DigitalHero({ service }: DigitalHeroProps) {
  const { hero } = service;

  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-6 sm:pb-10">
      {/* Background Decorative Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-48 right-10 -z-10 h-72 w-72 rounded-full bg-primary-soft/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3.5 w-3.5 text-muted-light/60" aria-hidden="true" />
            </li>
            <li>
              <Link href={`/${service.slug}-usa`} className="hover:text-primary transition-colors">
                IT Services
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3.5 w-3.5 text-muted-light/60" aria-hidden="true" />
            </li>
            <li>
              <span className="font-bold text-primary" aria-current="page">
                {service.title}
              </span>
            </li>
          </ol>
        </nav>

        {/* 2-Column Responsive Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & CTAs (7 Cols) */}
          <div className="lg:col-span-7">
            {/* Eyebrow & Optional Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-black uppercase tracking-wider text-accent shadow-2xs">
                {service.iconUrl ? (
                  <Image
                    src={service.iconUrl}
                    alt={service.title}
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 object-contain"
                  />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
                )}
                <span>{hero.eyebrow}</span>
              </div>

              {service.badge && (
                <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-accent-dark">
                  {service.badge}
                </span>
              )}
            </div>

            {/* Main Heading & Tagline */}
            <h1 className="font-display mt-4 text-3xl font-black tracking-tight text-primary-dark sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              {(() => {
                const highlight = hero.headlineHighlight?.trim();
                if (highlight) {
                  if (hero.tagline.includes(highlight)) {
                    const parts = hero.tagline.split(highlight);
                    return (
                      <>
                        {parts[0]}
                        <span className="bg-gradient-to-r from-accent-dark via-accent to-accent-light bg-clip-text text-transparent">
                          {highlight}
                        </span>
                        {parts.slice(1).join(highlight)}
                      </>
                    );
                  }
                  return (
                    <>
                      {hero.tagline}{" "}
                      <span className="bg-gradient-to-r from-accent-dark via-accent to-accent-light bg-clip-text text-transparent">
                        {highlight}
                      </span>
                    </>
                  );
                }

                if (hero.tagline.includes("Grow Your Business")) {
                  const parts = hero.tagline.split("Grow Your Business");
                  return (
                    <>
                      {parts[0]}
                      <span className="bg-gradient-to-r from-accent-dark via-accent to-accent-light bg-clip-text text-transparent">
                        Grow Your Business{hero.tagline.includes("Grow Your Business.") ? "." : ""}
                      </span>
                      {parts.slice(1).join("Grow Your Business").replace(/^\./, "")}
                    </>
                  );
                }

                return hero.tagline;
              })()}
            </h1>

            {/* Description Paragraph */}
            {Array.isArray(hero.description) ? (
              <div className="mt-4 space-y-3 text-base sm:text-lg leading-relaxed text-muted font-normal max-w-2xl">
                <PortableText
                  value={hero.description}
                  components={overviewRichTextComponents}
                />
              </div>
            ) : (
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted font-normal max-w-2xl">
                {hero.description}
              </p>
            )}

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white shadow-xs transition-all duration-200 hover:bg-primary-dark hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>{hero.ctaText}</span>
                <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase & Floating Metrics (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Outer Card Frame with subtle gradient border */}
              <div className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-2.5 shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]">
                {/* Image Container with aspect ratio */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-muted sm:aspect-[16/11]">
                  <Image
                    src={hero.heroImage}
                    alt={hero.title || service.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent" />

                  {/* Overlaid Bottom Banner inside Image */}
                  {/* <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/20 bg-primary-dark/85 p-3.5 backdrop-blur-md text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-accent-light">
                          Performance Focus
                        </span>
                        <h2 className="font-display text-sm font-bold text-white">
                          Strategic Brand Impact
                        </h2>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white shadow-2xs">
                        {service.iconUrl ? (
                          <Image
                            src={service.iconUrl}
                            alt={service.title}
                            width={16}
                            height={16}
                            className="h-4 w-4 object-contain brightness-0 invert"
                          />
                        ) : (
                          <TrendingUp className="h-4 w-4" />
                        )}
                      </span>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
