import type { PortableTextBlock } from "@/lib/portable-text";
import type { SanityImageSource } from "@sanity/image-url";

export type PageSeoFields = {
  metaTitle?: string;
  metaDescription?: string;
};

export type PageSeoKey = "home" | "blog" | "about" | "contact";

export type PageSeoData = {
  _id: string;
  homePageSeo?: PageSeoFields;
  blogPageSeo?: PageSeoFields;
  aboutPageSeo?: PageSeoFields;
  contactPageSeo?: PageSeoFields;
};

export type PageSchemasData = {
  globalSchema?: string | null;
  homeLocalBusinessSchema?: string | null;
  homeWebsiteSchema?: string | null;
  pageSchemaTemplate?: string | null;
  blogSchemaTemplate?: string | null;
};

export type CoreValueItem = {
  title: string;
  description: string;
  icon?: SanityImageSource;
};

export type ResolvedCoreValueItem = {
  title: string;
  description: string;
  iconUrl?: string;
};

export type AboutStatItem = {
  value: string | number;
  suffix?: string;
  label: string;
  subtext?: string;
};

export type AboutTeamMember = {
  name: string;
  role: string;
  image?: SanityImageSource & { alt?: string };
  imageUrl?: string;
  quote?: string;
};

export type AboutPageData = {
  _id?: string;
  title?: string;
  // 1. Hero
  heroTitle?: string;
  heroImage?: SanityImageSource & { alt?: string };
  heroImageUrl?: string;
  heroCardBadge?: string;
  heroCardTitle?: string;
  heroCardDescription?: string;
  heroCardPrimaryCtaLabel?: string;
  heroCardPrimaryCtaUrl?: string;

  // 2. Brand Story
  storyImage?: SanityImageSource & { alt?: string };
  storyImageUrl?: string;
  storyBadgeIcon?: SanityImageSource & { alt?: string };
  storyBadgeIconUrl?: string;
  storyBadgeTitle?: string;
  storyBadgeSubtitle?: string;
  storyTitle?: string;
  storyContent?: string;
  storyCtaLabel?: string;
  storyCtaUrl?: string;
  storyTrustText?: string;

  // 3. Statistics
  statsBackgroundImage?: SanityImageSource & { alt?: string };
  statsBackgroundImageUrl?: string;
  statsList?: AboutStatItem[];
  statsCtaLabel?: string;
  statsCtaUrl?: string;

  // 4. Mission & Vision
  missionVisionEyebrow?: string;
  missionVisionTitle?: string;
  missionVisionSubtitle?: string;
  missionIcon?: SanityImageSource & { alt?: string };
  missionIconUrl?: string;
  missionTitle?: string;
  missionDescription?: string;
  missionPoints?: string[];
  visionIcon?: SanityImageSource & { alt?: string };
  visionIconUrl?: string;
  visionTitle?: string;
  visionDescription?: string;
  visionPoints?: string[];

  // 5. Team
  teamEyebrow?: string;
  teamTitle?: string;
  teamTitleHighlight?: string;
  teamMembers?: AboutTeamMember[];
  // Legacy compatibility fields
  titleHighlight?: string;
  subtitle?: string;
  featuredImage?: SanityImageSource & { alt?: string };
  aboutUsImage?: SanityImageSource & { alt?: string };
  aboutFirmTag?: string;
  aboutFirmQuote?: string;
  aboutFirmParagraphs?: string[];
  missionText?: string;
  visionText?: string;
  ctaButtonText?: string;
  founderTag?: string;
  founderAuthor?: PostAuthor;
  coreValuesTag?: string;
  coreValuesTitle?: string;
  coreValuesDescription?: string;
  coreValuesItems?: CoreValueItem[];
};

export type PracticeAreaItem = {
  icon?: SanityImageSource & { alt?: string };
  label: string;
  description: string;
};

export type WhyChooseUsItem = {
  title: string;
  subtitle: string;
  icon?: any;
  badge?: string;
};

export type TrackRecordItem = {
  label: string;
  value: string;
};

export type HomeFaqItem = {
  question: string;
  answer: string;
};

export type HomeTestimonial = {
  _id: string;
  star: number;
  description: string;
  name: string;
};

export type HeroSlideData = {
  _key?: string;
  image?: SanityImageSource;
  badge?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaUrl?: string;
};

export type PickupSlotData = {
  label: string;
  time: string;
};

export type PickupCutoffData = {
  _key?: string;
  carrierName: string;
  carrierBadge?: string;
  slots?: PickupSlotData[];
};

export type WelcomeHighlightData = {
  _key?: string;
  text: string;
  icon?: any;
};

export type WelcomeStatData = {
  _key?: string;
  value: number | string;
  suffix?: string;
  label: string;
};

export type ProcessStepData = {
  _key?: string;
  stepNumber: number;
  title: string;
  text: string;
  icon?: any;
};

export type SanityService = {
  _id: string;
  _type?: string;
  title: string;
  slug?: { current: string };
  serviceType?: "standard" | "digital-marketing";
  shortDescription?: string;
  iconName?: string;
  customIcon?: SanityImageSource;
  category?: string;
  orderRank?: number;
  isFeatured?: boolean;
  badge?: string;
  customUrl?: string;
  // Digital Marketing Section Visibility Switches
  showHero?: boolean;
  showOverview?: boolean;
  showSolutions?: boolean;
  showPlatforms?: boolean;
  showIndustries?: boolean;
  showLocalMarketing?: boolean;
  showProcess?: boolean;
  showWhyChooseUs?: boolean;
  showTestimonials?: boolean;
  showFaqs?: boolean;
  showFinalCta?: boolean;

  // Digital Marketing Hero
  heroEyebrow?: string;
  heroTagline?: string;
  heroHeadlineHighlight?: string;
  heroDescription?: string;
  heroImage?: SanityImageSource;
  heroCtaText?: string;
  heroCtaHref?: string;
  heroSecondaryCtaText?: string;
  heroSecondaryCtaHref?: string;
  heroStats?: { value: string; label: string; subtext?: string }[];
  heroKeyBadges?: string[];

  // Digital Marketing Overview
  overviewEyebrow?: string;
  overviewHeading?: string;
  overviewParagraph?: string;
  overviewParagraphs?: string[];
  overviewImage?: SanityImageSource;
  pillarsTitle?: string;
  pillars?: { title: string; description: string; icon?: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Solutions
  solutionsEyebrow?: string;
  solutionsHeading?: string;
  solutionsDescription?: string;
  solutionsCtaText?: string;
  solutionsCtaHref?: string;
  solutionItems?: {
    id?: string;
    title: string;
    description: string;
    icon?: string;
    iconImage?: SanityImageSource;
    highlights?: string[];
  }[];

  // Digital Marketing Platforms
  platformsEyebrow?: string;
  platformsHeading?: string;
  platformsDescription?: string;
  platformsList?: { name: string; description: string; platform?: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Local Marketing
  localMarketingEyebrow?: string;
  localMarketingHeading?: string;
  localMarketingIntro?: string;
  localMarketingCtaText?: string;
  localMarketingCtaHref?: string;
  localMarketingApproachTitle?: string;
  localMarketingPoints?: { title: string; description: string; icon?: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Process
  processEyebrow?: string;
  processHeading?: string;
  processSubtitle?: string;
  processSteps?: { step: string; title: string; description: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Industries
  industriesEyebrow?: string;
  industriesHeading?: string;
  industriesDescription?: string;
  industryItems?: { title: string; description?: string; icon?: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Why Choose Us
  whyChooseEyebrow?: string;
  whyChooseHeading?: string;
  whyChooseSubtitle?: string;
  whyChooseDescription?: string;
  whyChooseCtaText?: string;
  whyChooseCtaHref?: string;
  whyChoosePoints?: { title: string; description: string; iconImage?: SanityImageSource }[];

  // Digital Marketing Testimonials
  testimonialsEyebrow?: string;
  testimonialsHeading?: string;
  testimonialsDescription?: string;
  testimonialsList?: {
    quote: string;
    clientName: string;
    company: string;
    role?: string;
    rating?: number;
    avatar?: SanityImageSource;
  }[];

  // Digital Marketing FAQs
  faqsEyebrow?: string;
  faqsHeading?: string;
  faqsDescription?: string;
  faqsList?: { question: string; answer: string }[];

  // Digital Marketing Final CTA
  finalCtaEyebrow?: string;
  finalCtaHeading?: string;
  finalCtaDescription?: string;
  finalCtaPrimaryButtonText?: string;
  finalCtaPrimaryButtonHref?: string;
  finalCtaSecondaryButtonText?: string;
  finalCtaSecondaryButtonHref?: string;
  finalCtaButtonText?: string;
  finalCtaButtonHref?: string;
  finalCtaTrustPoints?: string[];
};

export type HomePageData = {
  _id?: string;
  // Section Visibility Toggles
  showHero?: boolean;
  showTracking?: boolean;
  showWelcome?: boolean;
  showServices?: boolean;
  showProcess?: boolean;
  showWhyChooseUs?: boolean;
  showTestimonials?: boolean;
  showFaq?: boolean;
  showFinalCta?: boolean;
  showContact?: boolean;

  // Hero Slider
  heroSlides?: HeroSlideData[];

  // Tracking & Cutoffs
  trackingEyebrow?: string;
  trackingTitle?: string;
  trackingDescription?: string;
  trackingCardTitle?: string;
  trackingCardSubtitle?: string;
  trackingCardBadge?: string;
  trackingCardDescription?: string;
  trackingInputPlaceholder?: string;
  trackingButtonText?: string;
  cutoffsCardTitle?: string;
  cutoffsCardSubtitle?: string;
  cutoffsCardBadge?: string;
  pickupCutoffs?: PickupCutoffData[];
  cutoffsFooterText?: string;
  cutoffsFooterUrl?: string;

  // Welcome & Story
  welcomeEyebrow?: string;
  welcomeTitle?: string;
  welcomeParagraph?: string;
  welcomeParagraphs?: string[];
  welcomeHighlights?: WelcomeHighlightData[];
  welcomeStats?: WelcomeStatData[];

  // Featured Services
  servicesTitle?: string;
  servicesCtaText?: string;
  servicesCtaUrl?: string;
  featuredServicesList?: SanityService[];

  // 3-Step Process
  processEyebrow?: string;
  processTitle?: string;
  processDescription?: string;
  processSteps?: ProcessStepData[];

  // Final CTA Banner
  finalCtaEyebrow?: string;
  finalCtaTitle?: string;
  finalCtaDescription?: string;
  finalCtaPrimaryText?: string;
  finalCtaPrimaryUrl?: string;
  finalCtaPhoneText?: string;
  finalCtaPhoneUrl?: string;
  finalCtaDirectionsText?: string;
  finalCtaDirectionsUrl?: string;

  // Contact Section
  contactTag?: string;
  contactHeading?: string;
  contactDescription?: string;
  contactPhoneIcon?: SanityImageSource & { asset?: { url?: string } };
  contactPhoneLabel?: string;
  contactPhone?: string;
  contactPhoneSubtext?: string;
  contactEmailIcon?: SanityImageSource & { asset?: { url?: string } };
  contactEmailLabel?: string;
  contactEmail?: string;
  contactEmailSubtext?: string;
  contactAddressIcon?: SanityImageSource & { asset?: { url?: string } };
  contactAddressLabel?: string;
  contactAddress?: string;
  contactAddressSubtext?: string;

  // SEO
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageSource;

  // Legacy fields
  heroTitle?: string;
  heroHighlightText?: string;
  heroSubtitle?: string;
  heroImage?: SanityImageSource & { alt?: string };
  ctaButtonText?: string;
  aboutImage?: SanityImageSource & { alt?: string };
  aboutTag?: string;
  aboutTitle?: string;
  aboutDescription?: string;
  aboutCtaButtonText?: string;
  practiceAreaTag?: string;
  practiceAreaTitle?: string;
  practiceAreaDescription?: string;
  practiceAreas?: PracticeAreaItem[];
  whyChooseUsImage?: SanityImageSource & { alt?: string };
  whyChooseUsTag?: string;
  whyChooseUsTitle?: string;
  whyChooseUsDescription?: string;
  whyChooseUsItems?: WhyChooseUsItem[];
  trackRecordTag?: string;
  trackRecordTitle?: string;
  trackRecordDescription?: string;
  trackRecords?: TrackRecordItem[];
  testimonialTag?: string;
  testimonialBadge?: string;
  testimonialTitle?: string;
  testimonialDescription?: string;
  testimonialSubtitle?: string;
  testimonials?: HomeTestimonial[];
  faqTag?: string;
  faqTitle?: string;
  faqDescription?: string;
  faqCtaButtonText?: string;
  faqs?: HomeFaqItem[];
};

export type FooterData = {
  footerSummary?: string;
  address?: string;
  mobileNumber?: string;
  email?: string;
};

export type SiteMetadata = {
  _id: string;
  blogHeroTitle?: string;
  blogHeroDescription?: string;
  footerSummary?: string;
};

export type ContactPageScheduleRow = {
  day?: string;
  hours?: string;
};

export type ContactPageData = {
  _id?: string;
  heroEyebrow?: string;
  heroTitle?: string;
  addressCardIcon?: SanityImageSource & { asset?: { url?: string } };
  addressCardTag?: string;
  addressCardTitle?: string;
  addressLine1?: string;
  addressLine2?: string;
  addressLine3?: string;
  addressCtaLabel?: string;
  phoneEmailCardIcon?: SanityImageSource & { asset?: { url?: string } };
  phoneEmailCardTag?: string;
  phoneEmailCardSubtitle?: string;
  phone?: string;
  email?: string;
  hoursCardIcon?: SanityImageSource & { asset?: { url?: string } };
  hoursCardTag?: string;
  openTodayLabel?: string;
  closedTodayLabel?: string;
  scheduleRows?: ContactPageScheduleRow[];
  mapCardTag?: string;
  mapCtaLabel?: string;
  mapAddressBadge?: string;
  mapEmbedUrl?: string;
  formEyebrow?: string;
  formHeading?: string;
  formDescription?: string;
  formFirstNameLabel?: string;
  formFirstNamePlaceholder?: string;
  formLastNameLabel?: string;
  formLastNamePlaceholder?: string;
  formEmailLabel?: string;
  formEmailPlaceholder?: string;
  formPhoneLabel?: string;
  formPhonePlaceholder?: string;
  formMessageLabel?: string;
  formMessagePlaceholder?: string;
  formSubmitText?: string;
  formSuccessTitle?: string;
  formSuccessMessage?: string;
};

export type ContactCtaData = {
  _id: string;
  tag?: string;
  title?: string;
  description?: string;
  phoneIconUrl?: string | null;
  phoneCardLabel?: string;
  phone?: string;
  phoneSubtext?: string;
  emailIconUrl?: string | null;
  emailCardLabel?: string;
  email?: string;
  emailSubtext?: string;
  addressIconUrl?: string | null;
  addressCardLabel?: string;
  address?: string;
  addressSubtext?: string;
  firstNameLabel?: string;
  firstNamePlaceholder?: string;
  lastNameLabel?: string;
  lastNamePlaceholder?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  phoneLabel?: string;
  phonePlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitText?: string;
  successTitle?: string;
  successMessage?: string;
};

export type SettingsData = {
  logo?: SanityImageSource & { alt?: string };
  logoInverted?: SanityImageSource & { alt?: string };
};

export type PostAuthor = {
  _id: string;
  name: string;
  slug: string;
  image?: SanityImageSource & { alt?: string };
  bio?: string;
  additionalInfo?: string;
};

export type PostCategory = {
  _id: string;
  title: string;
  description?: string;
};

export type BlogCategoryItem = {
  title: string;
  count: number;
  description?: string;
};

export type SanityPost = {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  publishedAt: string;
  short_description?: string;
  metaTitle?: string;
  metaDescription?: string;
  body: PortableTextBlock[];
  mainImage?: SanityImageSource & { alt?: string };
  author?: PostAuthor;
  categories?: PostCategory[];
  showFaqs?: boolean;
  faqEyebrow?: string;
  faqHeading?: string;
  faqDescription?: string;
  faqs?: { question: string; answer: string }[];
};

export type Blog = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  image: string;
  imageAlt?: string;
  category?: string;
  publishedAt: string;
};

export type SanityTestimonial = {
  _id: string;
  clientName: string;
  role?: string;
  company?: string;
  quote: string;
  rating?: number;
  avatar?: SanityImageSource;
  serviceCategory?: string;
  isFeatured?: boolean;
};
