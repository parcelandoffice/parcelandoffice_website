import type { PortableTextBlock } from "@portabletext/types";
import { SERVICES_MENU_CATEGORIES } from "./site-data";

export type ServiceDetail = {
  slug: string;
  carrierType?: "fedex" | "ups" | "dhl" | "usps" | "office";
  category: "Shipping & Mailing" | "Packing" | "Printing & Document Services" | "Business & Personal Services";
  title: string;
  shortTitle?: string;
  breadcrumbTitle?: string;
  headline: string;
  subheadline: string;
  eyebrow: string;
  heroImage: string;
  heroBadge: string;
  showHero?: boolean;
  showOverview?: boolean;
  overviewEyebrow?: string;
  overviewHeading?: string;
  overviewParagraphs?: (string | PortableTextBlock[])[];
  overviewImage?: string;
  overviewImageAlt?: string;
  heroCardBadge?: string;
  heroCardTitle?: string;
  heroCardDescription?: string;
  aboutLabel?: string;
  aboutTitle?: string;
  aboutDescription?: string;
  showAbout?: boolean;
  ctaQuoteLabel?: string;
  ctaQuoteHref?: string;
  ctaStoreLabel?: string;
  ctaStoreHref?: string;
  quickPerks?: string[];
  introParagraphs: string[];
  keyHighlights: {
    title: string;
    description: string;
    icon: string;
    iconUrl?: string;
    badge?: string;
    footerText?: string;
  }[];
  showServicesOffered?: boolean;
  servicesOfferedLabel?: string;
  servicesOfferedTitle: string;
  servicesOfferedSubtitle?: string | PortableTextBlock[];
  servicesCtaText?: string;
  servicesCtaLabel?: string;
  servicesCtaHref?: string;
  servicesList: {
    name: string;
    badge?: string;
    description: string;
    speed: string;
    featured?: boolean;
    price?: string;
    ctaLabel?: string;
  }[];
  showShippableItems?: boolean;
  shippableItemsLabel?: string;
  shippableItemsTitle: string;
  shippableItemsSubtitle?: string | PortableTextBlock[];
  shippableImportantNotice?: string;
  shippableCategories: {
    categoryName: string;
    badge?: string;
    icon: string;
    iconUrl?: string;
    items: string[];
  }[];
  showDestinations?: boolean;
  destinationsLabel?: string;
  destinationsTitle?: string;
  destinationsSubtitle?: string | PortableTextBlock[];
  destinationsFooterText?: string;
  destinationsCtaLabel?: string;
  destinationsCtaHref?: string;
  destinationsList?: {
    name?: string;
    region?: string;
    subtitle?: string;
    speed?: string;
    description?: string;
    image?: string;
    imageUrl?: string;
    badge?: string;
    popularDestinations?: string[];
  }[];
  showRequirements?: boolean;
  requirementsLabel?: string;
  requirementsTitle?: string;
  requirementsSubtitle?: string | PortableTextBlock[];
  requirementsNotice?: string;
  requirementsItems?: (
    | string
    | {
      title: string;
      description?: string;
      icon?: string;
      iconUrl?: string;
    }
  )[];
  showProcess?: boolean;
  processLabel?: string;
  processTitle?: string;
  processSubtitle?: string | PortableTextBlock[];
  processSteps?: {
    step: string;
    title: string;
    description: string;
    badge?: string;
    icon?: string;
    iconUrl?: string;
  }[];
  checklistTitle?: string;
  checklistSubtitle?: string;
  checklistItems?: {
    title: string;
    description: string;
    required?: boolean;
  }[];
  showCutoffTracking?: boolean;
  cutoffTrackingLabel?: string;
  cutoffTrackingTitle?: string;
  cutoffTrackingSubtitle?: string | PortableTextBlock[];
  cutoffTrackingCtaLabel?: string;
  cutoffTrackingCtaHref?: string;
  trackingPlaceholder?: string;
  cutoffCards?: {
    icon?: string;
    iconUrl?: string;
    title: string;
    badge?: string;
    highlight?: string;
    description?: string;
    footerText?: string;
  }[];
  showWhyChoose?: boolean;
  whyChooseLabel?: string;
  whyChooseTitle?: string;
  whyChooseSubtitle?: string | PortableTextBlock[];
  whyChooseNotice?: string;
  whyChooseItems?: {
    title: string;
    description: string;
    icon?: string;
    iconUrl?: string;
  }[];
  customerAssistanceLabel?: string;
  customerAssistanceTitle?: string;
  customerAssistanceSubtitle?: string;
  showFaqs?: boolean;
  faqEyebrow?: string;
  faqHeading?: string;
  faqDescription?: string;
  packingCommitment?: {
    title: string;
    quote: string;
    body: string;
    features: string[];
  };
  todayCutoff?: {
    expressTime?: string;
    groundTime?: string;
    notice: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  showFinalCta?: boolean;
  finalCtaTag?: string;
  finalCtaTitle?: string;
  finalCtaDescription?: string;
  finalCtaButtonLabel?: string;
  finalCtaButtonHref?: string;
  metaTitle?: string;
  metaDescription?: string;
};

/**
 * Fallback generator for other services in site-data.ts
 */
export function getServiceDetail(slug: string): ServiceDetail {
  // Find category dynamically from SERVICES_MENU_CATEGORIES
  const foundCategory = SERVICES_MENU_CATEGORIES.find((cat) =>
    cat.items.some((item) => item.slug === slug)
  );
  const category = (foundCategory ? foundCategory.title : "Business & Personal Services") as ServiceDetail["category"];

  // Graceful generic generator for any other slug
  const titleFormatted = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    slug,
    carrierType: "office",
    category,
    title: `${titleFormatted} in Odenton, MD`,
    headline: `${titleFormatted} in Odenton, MD`,
    subheadline: `Professional, Reliable ${titleFormatted} at Parcel & Office Solutions`,
    eyebrow: "Trusted Neighborhood Business & Shipping Center",
    heroImage: "/images/courier-associate-packing.jpg",
    heroBadge: "Odenton Premier Center",
    introParagraphs: [
      `At Parcel & Office Solutions in Odenton, MD, we offer complete and professional ${titleFormatted} tailored to individuals and local businesses alike.`,
      "Our trained team is dedicated to saving you time and money with attentive, five-star customer care right beside Food Lion Supermarket on Piney Orchard Parkway.",
    ],
    keyHighlights: [
      {
        title: "Fast Turnaround",
        description: "Quick in-and-out service with minimal wait times.",
        icon: "clock",
      },
      {
        title: "Experienced Team",
        description: "Professional staff ready to assist with all your questions and requirements.",
        icon: "shield-check",
      },
      {
        title: "Competitive Pricing",
        description: "Affordable rates with transparent pricing for all services.",
        icon: "tag",
      },
      {
        title: "One-Stop Convenience",
        description: "Combine shipping, printing, scanning, and business needs under one roof.",
        icon: "layers",
      },
    ],
    servicesOfferedTitle: `Our ${titleFormatted} Capabilities:`,
    servicesOfferedSubtitle: `Everything you need to get the job done right in Odenton, MD.`,
    servicesList: [
      {
        name: `Standard ${titleFormatted}`,
        badge: "In-Store",
        description: `High-quality, reliable ${titleFormatted.toLowerCase()} customized for your personal or commercial requirements.`,
        speed: "Same-Day / While You Wait",
        featured: true,
      },
      {
        name: `Bulk & Commercial Solutions`,
        badge: "Business",
        description: `Discounted volume rates and custom account options for local businesses and contractors.`,
        speed: "Tailored Turnaround",
      },
    ],
    shippableItemsTitle: `Common Uses for ${titleFormatted}`,
    shippableItemsSubtitle: `Serving residents, entrepreneurs, families, and organizations in Odenton and Anne Arundel County.`,
    shippableCategories: [
      {
        categoryName: "Personal & Family",
        icon: "heart",
        items: ["Personal records", "Family projects", "Special occasions", "Urgent paperwork"],
      },
      {
        categoryName: "Small Business & Corporate",
        icon: "briefcase",
        items: ["Client deliverables", "Marketing materials", "Official records", "Daily operations"],
      },
    ],
    packingCommitment: {
      title: "Quality You Can Count On",
      quote: "We take care of the details so you can focus on what matters most.",
      body: "Whether it is copying, notarizing, mailing, or packaging, we handle your items with top-tier care and precision.",
      features: [
        "Convenient location beside Food Lion Supermarket",
        "Ample free parking right in front of the store",
        "Friendly, neighborhood customer service",
      ],
    },
    todayCutoff: {
      notice: "Open Monday to Friday 9:30 AM – 6:30 PM, Saturday 10:00 AM – 3:30 PM.",
    },
    faqEyebrow: "HELP & ANSWERS",
    faqHeading: `Frequently Asked Questions About ${titleFormatted}`,
    faqDescription: `Got questions about our ${titleFormatted.toLowerCase()} in Odenton, MD? Here is what you need to know:`,
    faqs: [
      {
        question: `How quickly can I get ${titleFormatted.toLowerCase()} done?`,
        answer: "Most services are completed while you wait or within the same business day. Feel free to call us at (410) 519-3131 to confirm timelines.",
      },
      {
        question: "Do I need an appointment?",
        answer: "No appointment needed! Walk-ins are always welcome during our normal business hours.",
      },
    ],
  };
}
