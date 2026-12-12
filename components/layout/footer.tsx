import { Mail, MapPin, Phone, Printer } from "lucide-react";
import Link from "next/link";
import { Logo } from "@components/common/logo";
import FooterQuickLinks from "@components/navigation/footer-quick-links";
import { getContactPageData } from "@/lib/apis";
import { BUSINESS, SITE_NAME } from "@/lib/site-data";
import type { ResolvedLogo } from "@/lib/logo";

export default async function Footer({ logo }: { logo?: ResolvedLogo | null }) {
  const contactPageData = await getContactPageData().catch(() => null);

  const sanityAddressLines = [
    contactPageData?.addressLine1,
    contactPageData?.addressLine2,
    contactPageData?.addressLine3,
  ]
    .map((line) => line?.trim())
    .filter((line): line is string => Boolean(line));

  const addressLines =
    sanityAddressLines.length > 0 ? sanityAddressLines : BUSINESS.addressLines;

  const mapQuery = [
    contactPageData?.addressLine1,
    contactPageData?.addressLine3,
  ]
    .map((line) => line?.trim())
    .filter(Boolean)
    .join(", ");

  const mapHref = mapQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
    : sanityAddressLines.length > 0
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sanityAddressLines.join(", "))}`
      : BUSINESS.mapHref;

  const phone = contactPageData?.phone?.trim() || BUSINESS.phone;
  const phoneHref = phone
    ? `tel:${phone.replace(/[^+\d]/g, "")}`
    : BUSINESS.phoneHref;

  const fax = contactPageData?.fax?.trim() || BUSINESS.fax;
  const email = contactPageData?.email?.trim() || BUSINESS.email;

  const storeLocationTitle =
    contactPageData?.mapCardTag?.trim() || "Store Location";
  const embedQuery = mapQuery || addressLines.join(", ");
  const mapEmbedUrl =
    contactPageData?.mapEmbedUrl?.trim() ||
    (embedQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(embedQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`
      : "https://maps.google.com/maps?q=8777+Piney+Orchard+Pkwy+Ste+B,+Odenton,+MD+21113&t=&z=15&ie=UTF8&iwloc=&output=embed");
  return (
    <footer className="relative overflow-hidden bg-secondary-dark text-on-dark">
      <div
        aria-hidden="true"
        className="bg-gradient-brand absolute inset-x-0 top-0 h-1"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo
              logo={logo}
              priority={false}
              sizeClassName="w-[230px] sm:w-[250px] lg:w-full xl:w-[270px] max-w-full"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-dark/70">
              Your one-stop shop for packing, shipping, printing and business
              services in Odenton, MD. It&apos;s handled!
            </p>
          </div>

          <div>
            <span className="block text-sm font-bold tracking-widest text-accent uppercase">
              Quick Links
            </span>
            <FooterQuickLinks />
          </div>

          <div>
            <span className="block text-sm font-bold tracking-widest text-accent uppercase">
              Contact
            </span>
            <ul className="mt-5 space-y-4 text-sm text-on-dark/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary-light" aria-hidden="true" />
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-light"
                >
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary-light" aria-hidden="true" />
                <a href={phoneHref} className="transition-colors hover:text-accent-light">
                  {phone}
                </a>
              </li>
              {fax && (
                <li className="flex gap-3">
                  <Printer className="h-5 w-5 shrink-0 text-primary-light" aria-hidden="true" />
                  <span>FX: {fax}</span>
                </li>
              )}
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary-light" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="break-all transition-colors hover:text-accent-light"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="flex items-center gap-2 text-sm font-bold tracking-widest text-accent uppercase">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {storeLocationTitle}
            </span>
            <div className="mt-5 overflow-hidden rounded-xl border border-on-dark/15 shadow-sm">
              <iframe
                title={`${SITE_NAME} Google Map`}
                src={mapEmbedUrl}
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-44 rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-on-dark/10 pt-6 text-xs text-on-dark/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link href="/privacy-policy" className="transition-colors hover:text-accent-light">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-accent-light">
                Terms &amp; Conditions
              </Link>
              <span>
                Designed &amp; Developed by{" "}
                <a
                  href="https://ebranding.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-on-dark/80 transition-colors hover:text-accent-light"
                >
                  eBranding Studio
                </a>
              </span>
            </div>
          </div>
        </div>
    </footer>
  );
}
