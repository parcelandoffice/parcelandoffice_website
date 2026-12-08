"use client";

import {
  ChevronDown,
  Clock,
  Menu,
  Phone,
  Search,
  X,
  ArrowRight,
  Share2,
  Target,
  TrendingUp,
  Globe,
  Code,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@components/common/logo";
import ContactModal from "@components/common/contact-modal";
import StoreHoursModal from "@components/common/store-hours-modal";
import {
  BUSINESS,
  SERVICES_MENU_CATEGORIES,
  ABOUT_US_MENU,
  STORE_HOURS,
} from "@/lib/site-data";
import type { ItServiceMenuItem } from "@/lib/apis";
import type { ResolvedLogo } from "@/lib/logo";

function getItServiceFallbackIcon(title?: string, slug?: string): LucideIcon {
  const text = `${title || ""} ${slug || ""}`.toLowerCase();
  if (text.includes("social")) return Share2;
  if (text.includes("lead")) return Target;
  if (text.includes("ad") || text.includes("ppc")) return TrendingUp;
  if (text.includes("seo") || text.includes("geo") || text.includes("search") || text.includes("engine")) return Globe;
  if (text.includes("web") || text.includes("dev") || text.includes("software") || text.includes("app")) return Code;
  return Sparkles;
}

function useTodayHours() {
  const [label, setLabel] = useState<string>("9:30 AM – 6:30 PM");

  useEffect(() => {
    const timer = setTimeout(() => {
      const today = STORE_HOURS[new Date().getDay()];
      setLabel(
        today.open ? `${today.open} – ${today.close}` : "Closed",
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return label;
}

export interface HeaderNavLabels {
  home?: string;
  services?: string;
  itServices?: string;
  about?: string;
  blogs?: string;
  contact?: string;
  tracking?: string;
  trackParcel?: string;
}

interface HeaderProps {
  itServices?: ItServiceMenuItem[];
  logo?: ResolvedLogo | null;
  navLabels?: HeaderNavLabels;
}

export default function Header({ itServices = [], logo, navLabels }: HeaderProps) {
  const homeLabel = navLabels?.home || "Home";
  const servicesLabel = navLabels?.services || "Services";
  const itServicesLabel = navLabels?.itServices || "IT Services";
  const aboutLabel = navLabels?.about || "About Us";
  const blogsLabel = navLabels?.blogs || "Blogs";
  const contactLabel = navLabels?.contact || "Contact Us";
  const trackingLabel = navLabels?.tracking || "Tracking";
  const trackParcelLabel = navLabels?.trackParcel || "Track Your Parcel";
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [queryModalOpen, setQueryModalOpen] = useState(false);
  const [storeHoursModalOpen, setStoreHoursModalOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [digitalMenuOpen, setDigitalMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileDigitalOpen, setMobileDigitalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const todayHours = useTodayHours();

  const [itServicesList, setItServicesList] = useState<ItServiceMenuItem[]>(itServices);

  useEffect(() => {
    if (itServices && itServices.length > 0) {
      setItServicesList(itServices);
    } else {
      fetch("/api/it-services")
        .then((res) => res.json())
        .then((data) => {
          if (data?.success && Array.isArray(data.services)) {
            setItServicesList(data.services);
          }
        })
        .catch(() => { });
    }
  }, [itServices]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHomeActive = pathname === "/";
  const isServicesActive = pathname.startsWith("/services") || pathname === "/#services";
  const isDigitalActive =
    pathname.startsWith("/digital-marketing") ||
    pathname.endsWith("-usa") ||
    itServicesList.some((item) => item.href === pathname);
  const isAboutActive = pathname === "/about-us" || pathname.startsWith("/about-us");
  const isBlogActive = pathname === "/blog" || pathname.startsWith("/blog");
  const isTrackingActive = pathname === "/tracking" || pathname.startsWith("/tracking");
  const isContactActive = pathname === "/contact-us";

  useEffect(() => {
    if (isServicesActive) setMobileServicesOpen(true);
    if (isDigitalActive) setMobileDigitalOpen(true);

  }, [isServicesActive, isDigitalActive, isAboutActive]);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesMenuOpen(false);
    setDigitalMenuOpen(false);

  };

  const scrollToTracking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      const el = document.getElementById("tracking");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
    closeAll();
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-secondary-dark text-on-dark shadow-sm">
        {/* Row 1: Brand Logo on Left, 2 CTAs on Right */}
        <div
          className={`border-b bg-secondary-dark transition-all duration-200 ${scrolled || mobileOpen
            ? "border-white/10 shadow-[var(--shadow-card)]"
            : "border-white/10"
            }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 min-h-[58px] sm:min-h-[64px] lg:min-h-[68px]">
            <Logo
              logo={logo}
              onNavigate={closeAll}
              sizeClassName="h-[28px] min-[400px]:h-[30px] sm:h-[32px] lg:h-[35px] xl:h-[36px]"
            />

            {/* Right side Menu & Track Your Parcel CTA */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* Desktop Navigation */}
              <nav
                className="hidden lg:flex items-center gap-1"
                aria-label="Main navigation"
              >
                {/* 1. Home */}
                <Link
                  href="/"
                  onClick={closeAll}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${isHomeActive
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span>{homeLabel}</span>
                </Link>

                {/* 2. Services (4 Categories Mega Menu) */}
                <div
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setServicesMenuOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    aria-haspopup="true"
                    aria-controls="services-mega-menu"
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${isServicesActive
                      ? "bg-accent text-white font-bold shadow-xs"
                      : servicesMenuOpen
                        ? "bg-white/15 text-white font-bold"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <span>{servicesLabel}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${servicesMenuOpen
                        ? "rotate-180 text-accent"
                        : isServicesActive
                          ? "text-white"
                          : "text-white/60"
                        }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mega Menu Dropdown */}
                  <div
                    id="services-mega-menu"
                    className={`absolute left-1/2 -translate-x-1/2 top-full w-[840px] max-w-[calc(100vw-2rem)] pt-2 transition-all duration-200 ${servicesMenuOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-1.5 opacity-0 pointer-events-none"
                      }`}
                  >
                    <div className="rounded-xl border border-border border-t-4 border-t-accent bg-surface p-6 shadow-[var(--shadow-float)]">
                      <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                            Our Services &amp; Solutions
                          </span>
                        </div>
                      </div>

                      {/* 4-Column Grid */}
                      <div className="grid grid-cols-4 gap-6">
                        {SERVICES_MENU_CATEGORIES.map((category) => (
                          <div key={category.title} className="flex flex-col">
                            <div className="flex items-center justify-between border-b border-border/80 pb-2 mb-2.5">
                              <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                                {category.title}
                              </span>
                            </div>
                            <div className="flex flex-col gap-1">
                              {category.items.map((item) => {
                                const Icon = item.icon;
                                const isItemActive = pathname === item.href;
                                return (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={closeAll}
                                    tabIndex={servicesMenuOpen ? 0 : -1}
                                    className={`group flex items-center justify-between gap-2 rounded-lg p-1.5 text-xs font-semibold transition-all duration-150 ${isItemActive
                                      ? "bg-primary text-white font-bold shadow-xs"
                                      : "text-foreground hover:bg-primary-soft hover:text-primary"
                                      }`}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span
                                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors ${isItemActive
                                          ? "bg-white/20 text-white"
                                          : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                                          }`}
                                      >
                                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                      </span>
                                      <span
                                        className={`leading-tight truncate ${isItemActive ? "text-white font-bold" : "group-hover:text-primary transition-colors"
                                          }`}
                                      >
                                        {item.label}
                                      </span>
                                    </div>
                                    {isItemActive && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse shrink-0 mr-1" />
                                    )}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Digital Marketing Services */}
                <div
                  className="relative"
                  onMouseEnter={() => setDigitalMenuOpen(true)}
                  onMouseLeave={() => setDigitalMenuOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setDigitalMenuOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={digitalMenuOpen}
                    aria-haspopup="true"
                    onClick={() => setDigitalMenuOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${isDigitalActive
                      ? "bg-accent text-white font-bold shadow-xs"
                      : digitalMenuOpen
                        ? "bg-white/15 text-white font-bold"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <span>{itServicesLabel}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${digitalMenuOpen
                        ? "rotate-180 text-accent"
                        : isDigitalActive
                          ? "text-white"
                          : "text-white/60"
                        }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full w-[360px] pt-2 transition-all duration-200 ${digitalMenuOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-1.5 opacity-0 pointer-events-none"
                      }`}
                  >
                    <div className="rounded-xl border border-border border-t-4 border-t-accent bg-surface p-4 shadow-[var(--shadow-float)]">
                      <div className="flex items-center justify-between border-b border-border pb-2.5 mb-2.5">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                          IT Services
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        {itServicesList.length === 0 ? (
                          <div className="py-4 text-center text-xs text-muted">
                            No IT services available
                          </div>
                        ) : (
                          itServicesList.map((item) => {
                            const FallbackIcon = getItServiceFallbackIcon(item.title, item.slug);
                            const isItemActive = pathname === item.href;
                            return (
                              <Link
                                key={item.slug || item.title}
                                href={item.href}
                                onClick={closeAll}
                                className={`group flex items-start justify-between gap-3 rounded-lg p-2 transition-all duration-150 ${isItemActive
                                  ? "bg-primary text-white font-bold shadow-xs"
                                  : "hover:bg-primary-soft"
                                  }`}
                              >
                                <div className="flex items-start gap-3 min-w-0">
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors mt-0.5 overflow-hidden ${isItemActive
                                      ? "bg-white/20 text-white"
                                      : "bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white"
                                      }`}
                                  >
                                    {item.iconUrl ? (
                                      <Image
                                        src={item.iconUrl}
                                        alt={item.title}
                                        width={18}
                                        height={18}
                                        className="h-4 w-4 object-contain"
                                      />
                                    ) : (
                                      <FallbackIcon className="h-4 w-4" aria-hidden="true" />
                                    )}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span
                                        className={`block text-xs font-bold transition-colors ${isItemActive ? "text-white" : "text-foreground group-hover:text-primary"
                                          }`}
                                      >
                                        {item.title}
                                      </span>
                                    </div>
                                    {item.shortDescription && (
                                      <span
                                        className={`block text-[11px] line-clamp-1 ${isItemActive ? "text-white/80" : "text-muted"
                                          }`}
                                      >
                                        {item.shortDescription}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {isItemActive && (
                                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse shrink-0 mt-2 mr-1" />
                                )}
                              </Link>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. About Us */}
                <Link
                  href="/about-us"
                  onClick={closeAll}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${isAboutActive
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span>{aboutLabel}</span>
                </Link>

                {/* 5. Blogs */}
                <Link
                  href="/blog"
                  onClick={closeAll}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${isBlogActive
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span>{blogsLabel}</span>
                </Link>

                {/* 6. Tracking */}
                <Link
                  href="/tracking"
                  onClick={closeAll}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${isTrackingActive
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span>{trackingLabel}</span>
                </Link>

                {/* 7. Contact Us */}
                <Link
                  href="/contact-us"
                  onClick={closeAll}
                  className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${isContactActive
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span>{contactLabel}</span>
                </Link>
              </nav>

              {/* Sole Right CTA: Track Your Parcel */}
              <Link
                href="/tracking"
                onClick={closeAll}
                aria-label={trackParcelLabel}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-accent/25 bg-accent px-2.5 py-1.5 sm:px-4 sm:py-2 text-xs font-bold text-on-dark transition-all duration-200 hover:bg-accent-dark shadow-xs shrink-0"
              >
                <Search className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                <span className="hidden sm:inline">{trackParcelLabel}</span>
                <span className="hidden min-[360px]:inline sm:hidden text-[11px]">Track</span>
              </Link>

              {/* Mobile hamburger toggle */}
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer with Full Menu */}
        <div
          id="mobile-menu"
          className={`overflow-y-auto border-b border-white/10 bg-secondary-dark text-on-dark transition-all duration-200 lg:hidden ${mobileOpen
            ? "max-h-[calc(100dvh-5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
            }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
            {/* Mobile Store Hours button (opens modal) */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setStoreHoursModalOpen(true);
              }}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-accent hover:bg-white/10 mb-1 cursor-pointer w-full text-left"
            >
              <span className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-accent" />
                <span>Today: <strong className="font-bold text-white">{todayHours}</strong></span>
              </span>
              <span className="rounded bg-accent/20 px-2 py-0.5 text-[10px] font-bold text-accent-light uppercase">
                View Hours
              </span>
            </button>

            {/* Mobile CTAs */}
            <div className="pb-3 border-b border-white/10 mb-2">
              <Link
                href="/tracking"
                onClick={closeAll}
                className="flex items-center justify-center gap-2 rounded-full border border-accent/25 bg-accent px-4 py-2.5 text-xs font-bold text-white shadow-xs w-full"
              >
                <Search className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                <span>{trackParcelLabel}</span>
              </Link>
            </div>

            {/* 1. Home */}
            <Link
              href="/"
              onClick={closeAll}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isHomeActive
                ? "bg-accent text-white font-bold shadow-xs"
                : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{homeLabel}</span>
              {isHomeActive && (
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Active
                </span>
              )}
            </Link>

            {/* 2. Services Accordion with 4 categories */}
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition-colors ${isServicesActive
                ? "bg-accent text-white font-bold"
                : mobileServicesOpen
                  ? "bg-white/10 text-white font-bold"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{servicesLabel} (18)</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-accent" : isServicesActive
                  ? "text-white"
                  : "text-white/60"
                  }`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <div className="flex flex-col gap-3 px-3 py-2 bg-white/5 rounded-lg border-l-2 border-accent ml-2">
                {SERVICES_MENU_CATEGORIES.map((cat) => (
                  <div key={cat.title}>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-accent pb-1 border-b border-white/10 mb-1">
                      {cat.title}
                    </span>
                    <div className="grid grid-cols-1 gap-1">
                      {cat.items.map((item) => {
                        const Icon = item.icon;
                        const isItemActive = pathname === item.href;
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeAll}
                            className={`flex items-center justify-between py-1.5 px-2.5 rounded-md text-xs transition-colors ${isItemActive
                              ? "bg-accent text-white font-bold shadow-2xs"
                              : "text-white/80 hover:text-white hover:bg-white/10"
                              }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <Icon className={`h-3.5 w-3.5 shrink-0 ${isItemActive ? "text-white" : "text-accent"}`} />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {isItemActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0 animate-pulse ml-2" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. IT Services Accordion */}
            <button
              type="button"
              onClick={() => setMobileDigitalOpen((prev) => !prev)}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition-colors ${isDigitalActive
                ? "bg-accent text-white font-bold"
                : mobileDigitalOpen
                  ? "bg-white/10 text-white font-bold"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{itServicesLabel}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${mobileDigitalOpen ? "rotate-180 text-accent" : isDigitalActive
                  ? "text-white"
                  : "text-white/60"
                  }`}
                aria-hidden="true"
              />
            </button>
            {mobileDigitalOpen && (
              <div className="grid grid-cols-1 gap-1 px-3 py-2 bg-white/5 rounded-lg border-l-2 border-accent ml-2">
                {itServicesList.length === 0 ? (
                  <div className="py-2 px-2.5 text-xs text-white/50">No IT services available</div>
                ) : (
                  itServicesList.map((item) => {
                    const FallbackIcon = getItServiceFallbackIcon(item.title, item.slug);
                    const isItemActive = pathname === item.href;
                    return (
                      <Link
                        key={item.slug || item.title}
                        href={item.href}
                        onClick={closeAll}
                        className={`flex items-center justify-between py-1.5 px-2.5 rounded-md text-xs transition-colors ${isItemActive
                          ? "bg-accent text-white font-bold shadow-2xs"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                          }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {item.iconUrl ? (
                            <Image
                              src={item.iconUrl}
                              alt={item.title}
                              width={14}
                              height={14}
                              className="h-3.5 w-3.5 object-contain shrink-0"
                            />
                          ) : (
                            <FallbackIcon className={`h-3.5 w-3.5 shrink-0 ${isItemActive ? "text-white" : "text-accent"}`} />
                          )}
                          <span className="truncate">{item.title}</span>
                        </span>
                        {isItemActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0 animate-pulse ml-2" />
                        )}
                      </Link>
                    );
                  })
                )}
              </div>
            )}

            {/* 4. About Us */}
            <Link
              href="/about-us"
              onClick={closeAll}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isAboutActive
                ? "bg-accent text-white font-bold shadow-xs"
                : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{aboutLabel}</span>
              {isAboutActive && (
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Active
                </span>
              )}
            </Link>

            {/* 5. Blogs */}
            <Link
              href="/blog"
              onClick={closeAll}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isBlogActive
                ? "bg-accent text-white font-bold shadow-xs"
                : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{blogsLabel}</span>
              {isBlogActive && (
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Active
                </span>
              )}
            </Link>

            {/* 6. Tracking */}
            <Link
              href="/tracking"
              onClick={closeAll}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isTrackingActive
                ? "bg-accent text-white font-bold shadow-xs"
                : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{trackingLabel}</span>
              {isTrackingActive && (
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Active
                </span>
              )}
            </Link>

            {/* 7. Contact Us */}
            <Link
              href="/contact-us"
              onClick={closeAll}
              className={`flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isContactActive
                ? "bg-accent text-white font-bold shadow-xs"
                : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <span>{contactLabel}</span>
              {isContactActive && (
                <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Active
                </span>
              )}
            </Link>

            {/* Direct Call action */}
            <a
              href={BUSINESS.phoneHref}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-light shadow-xs transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phone}
            </a>
          </nav>
        </div>
      </header>

      {/* Query Popup Box Modal */}
      <ContactModal
        isOpen={queryModalOpen}
        onClose={() => setQueryModalOpen(false)}
      />

      {/* Store Hours Modal (matching attached layout) */}
      <StoreHoursModal
        isOpen={storeHoursModalOpen}
        onClose={() => setStoreHoursModalOpen(false)}
      />
    </>
  );
}
