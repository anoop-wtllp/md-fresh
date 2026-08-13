import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../lib/data";

/**
 * Deliberately static — no GSAP, no reveal animation, no client JS. A footer
 * is the last thing a visitor reads, not somewhere to put motion.
 */

const PRODUCT_LINKS = [
  "Frozen Vegetables",
  "Frozen Fruits",
  "Frozen Pastes",
  "Bulk & Private Label",
];

export default function SiteFooter() {
  return (
    <footer className="bg-fresh text-white">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* brand */}
          <div>
            <span className="inline-flex rounded-2xl bg-white px-3 py-2">
              <Image
                src="/images/logo-gfresh-mark.png"
                alt="G-Fresh"
                width={338}
                height={171}
                // h-10 on a 338x171 mark is 79px wide; see the navbar note
                sizes="80px"
                className="h-10 w-auto"
              />
            </span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              IQF frozen vegetables, fruits and pastes from the Aligarh
              agri-belt. Flash-frozen at harvest, held at −18°C.
            </p>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-fresh transition-colors hover:bg-white/90"
            >
              <MessageCircle className="size-4" />
              WhatsApp Us
            </a>
          </div>

          {/* company */}
          <div>
            <p className="overline text-white/50">Company</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* products */}
          <div>
            <p className="overline text-white/50">Products</p>
            <ul className="mt-5 space-y-3">
              {PRODUCT_LINKS.map((l) => (
                <li key={l}>
                  <Link
                    href="/products"
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="overline text-white/50">Contact</p>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li>
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-white/50" />
                  <span className="tabular">{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-white/50" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-white/50" />
                {COMPANY.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/60">
            &copy; {COMPANY.year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/credits"
              className="text-xs text-white/60 underline underline-offset-4 transition-colors hover:text-white"
            >
              Image credits
            </Link>
            <span className="overline text-white/40">
              Perfectly Preserved Freshness
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
