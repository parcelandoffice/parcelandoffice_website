import React from "react";
import {
  Laptop,
  FileText,
  Wrench,
  Palette,
  Gem,
  Gift,
  Package,
  ShoppingBag,
  Check,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetail } from "@/lib/service-details";

const ICON_MAP: Record<string, LucideIcon> = {
  laptop: Laptop,
  "file-text": FileText,
  wrench: Wrench,
  palette: Palette,
  gem: Gem,
  gift: Gift,
  package: Package,
  "shopping-bag": ShoppingBag,
};

export default function ShippableItemsGrid({ service }: { service: ServiceDetail }) {
  const sectionLabel =
    service.shippableItemsLabel ||
    (service.category === "Packing"
      ? "WHAT WE PACK"
      : service.category === "Printing & Document Services"
        ? "WHAT WE PRINT"
        : service.category === "Business & Personal Services"
          ? "COMMON USES"
          : "WHAT WE SHIP");
  const importantNotice =
    service.shippableImportantNotice ||
    (service.carrierType === "dhl" || service.slug.includes("dhl")
      ? "Important: Restricted items, dangerous goods, food, medicines, and certain electronic products may require special approval or may not be accepted. Confirm eligibility before shipping."
      : service.category === "Packing"
        ? "Important: Our specialists can inspect your items in-store and recommend optimal protection and custom packing materials."
        : service.category === "Printing & Document Services"
          ? "Important: We accept digital files via email or in-store USB drive. For best print fidelity, 300 DPI PDF files are recommended."
          : service.category === "Business & Personal Services"
            ? "Important: Valid government-issued photo ID is required for notary and identity services. Please do not sign legal documents ahead of time."
            : "Important: Certain high-value, hazardous, or restricted items may require special declared value protection or packaging compliance. Please confirm with our staff before shipping.");

  const gridColsClass =
    service.shippableCategories.length === 2
      ? "sm:grid-cols-2"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      aria-labelledby="shippable-items-heading"
      className="mt-10 sm:mt-18 relative"
    >
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-black uppercase tracking-wider text-accent shadow-2xs">
          <Package className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
          <span>{sectionLabel}</span>
        </div>

        <h2
          id="shippable-items-heading"
          className="font-display mt-3 text-2xl font-black tracking-tight text-primary-dark sm:text-3xl lg:text-4xl"
        >
          {service.shippableItemsTitle}
        </h2>

        <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted font-medium">
          {service.shippableItemsSubtitle}
        </p>
      </div>

      {/* Categorized Shippable Items Cards */}
      <div className={`mt-8 grid gap-5 ${gridColsClass}`}>
        {service.shippableCategories.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || Package;
          return (
            <div
              key={cat.categoryName}
              className="group relative rounded-2xl border border-border/90 bg-surface p-5 sm:p-6 shadow-2xs transition-all duration-300 hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-3.5">
                <div className="flex items-center gap-3">
                  {cat.iconUrl ? (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-all duration-200 group-hover:bg-accent group-hover:text-white hover:bg-accent hover:text-white shadow-2xs p-2 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cat.iconUrl}
                        alt={cat.categoryName}
                        className="h-full w-full object-contain transition-all duration-200 group-hover:brightness-0 group-hover:invert hover:brightness-0 hover:invert"
                      />
                    </span>
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-all duration-200 group-hover:bg-accent group-hover:text-white hover:bg-accent hover:text-white shadow-2xs">
                      <Icon className="h-5 w-5 stroke-[2.2] transition-all duration-200 text-current group-hover:text-white hover:text-white group-hover:brightness-0 group-hover:invert hover:brightness-0 hover:invert" aria-hidden="true" />
                    </span>
                  )}
                  <h3 className="font-display text-base font-extrabold text-primary-dark">
                    {cat.categoryName}
                  </h3>
                </div>
                {cat.badge && (
                  <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-muted-light border border-border/60">
                    {cat.badge}
                  </span>
                )}
              </div>

              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-secondary font-medium">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-dark mt-0.5">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Important Regulatory & Restrictions Notice Callout */}
      {importantNotice && (
        <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4.5 sm:p-5 shadow-2xs">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
          <p className="text-xs sm:text-[13px] leading-relaxed text-secondary font-medium">
            {importantNotice}
          </p>
        </div>
      )}
    </section>
  );
}
