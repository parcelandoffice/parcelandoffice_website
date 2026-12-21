import { ArrowRight, CheckCircle2, PackageCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import RevealCss from "@components/ui/reveal-css";
import type { AboutPageData } from "@/lib/types";

export default function AboutBrandStory({ data }: { data?: AboutPageData | null }) {
  const storyImageSrc = data?.storyImageUrl || "";
  const badgeTitle = data?.storyBadgeTitle?.trim() || "";
  const badgeSubtitle = data?.storyBadgeSubtitle?.trim() || "";
  const badgeIconUrl = data?.storyBadgeIconUrl || "";
  const sectionTitle = data?.storyTitle?.trim() || "";
  const rawContent = data?.storyContent?.trim() || "";
  const paragraphs = rawContent
    ? rawContent.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];
  const ctaLabel = data?.storyCtaLabel?.trim() || "";
  const ctaUrl = data?.storyCtaUrl?.trim() || "/contact-us";
  const trustText = data?.storyTrustText?.trim() || "";

  const hasVisual = Boolean(storyImageSrc || badgeTitle || badgeSubtitle || badgeIconUrl);
  const hasContent = Boolean(sectionTitle || paragraphs.length > 0 || ctaLabel || trustText);

  if (!hasVisual && !hasContent) {
    return null;
  }

  return (
    <section className="bg-surface-muted/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual - Stylized Circular Character/Courier Showcase */}
          {hasVisual && (
            <div className="flex justify-center lg:col-span-5">
              <RevealCss>
                <div className="relative flex items-center justify-center">
                  {/* Decorative Circular Blue Frame with Accent Border */}
                  <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-primary-light p-2 shadow-2xl sm:h-96 sm:w-96">
                    {/* Outer Accent Ring */}
                    <div className="absolute -inset-3 rounded-full border-2 border-accent/40 border-dashed animate-[spin_40s_linear_infinite]" />

                    {/* Inner Image Container */}
                    <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-surface bg-surface-subtle">
                      {storyImageSrc && (
                        <Image
                          src={storyImageSrc}
                          alt={sectionTitle || "About Parcel & Office Solutions"}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 768px) 320px, 384px"
                        />
                      )}
                      <div className="absolute inset-0 bg-primary/20" />
                    </div>

                    {/* Floating Box Badge */}
                    {(badgeTitle || badgeSubtitle || badgeIconUrl) && (
                      <div className="absolute -bottom-4 right-2 sm:-bottom-6 sm:right-4 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-xl">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                          {badgeIconUrl ? (
                            <Image
                              src={badgeIconUrl}
                              alt={badgeTitle || "Icon"}
                              width={20}
                              height={20}
                              className="h-5 w-5 object-contain"
                            />
                          ) : (
                            <PackageCheck className="h-5 w-5" />
                          )}
                        </div>
                        {(badgeTitle || badgeSubtitle) && (
                          <div>
                            {badgeTitle && (
                              <p className="font-display text-xs font-bold text-secondary">
                                {badgeTitle}
                              </p>
                            )}
                            {badgeSubtitle && (
                              <p className="text-[11px] font-semibold text-accent">
                                {badgeSubtitle}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </RevealCss>
            </div>
          )}

          {/* Right Content */}
          {hasContent && (
            <div className={hasVisual ? "lg:col-span-7" : "lg:col-span-12"}>
              <RevealCss delay={0.1}>
                {sectionTitle && (
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                    {sectionTitle}
                  </h2>
                )}

                {paragraphs.length > 0 && (
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                    {paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                {/* Action CTA Button */}
                {(ctaLabel || trustText) && (
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    {ctaLabel && (
                      <Link
                        href={ctaUrl}
                        className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-bold text-white shadow-[0_4px_16px_rgba(242,77,2,0.35)] transition-all duration-200 hover:brightness-110 active:scale-95"
                      >
                        {ctaLabel} <ArrowRight size={18} />
                      </Link>
                    )}

                    {trustText && (
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                        <CheckCircle2 className="h-4 w-4 text-accent" />
                        {trustText}
                      </div>
                    )}
                  </div>
                )}
              </RevealCss>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
