import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Solutions", href: "/#services" },
  { label: "IT Services", href: "/digital-marketing-services" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Blogs", href: "/blog" },
  { label: "Tracking", href: "/tracking" },
];

export default function FooterQuickLinks() {
  return (
    <ul className="mt-5 space-y-3">
      {QUICK_LINKS.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="inline-block text-sm text-on-dark/70 transition-all duration-200 hover:translate-x-1 hover:text-accent-light"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
