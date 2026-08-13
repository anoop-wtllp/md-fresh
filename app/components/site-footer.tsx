"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../lib/data";
import { useReveal } from "../lib/use-reveal";

const PRODUCT_LINKS = [
  "Frozen Vegetables",
  "Frozen Pastes",
  "Frozen Fruits",
  "Bulk & Private Label",
];

export default function SiteFooter() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.08 });

  return (
    <footer
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-leaf via-fresh to-fresh pt-24 pb-10"
    >
      {/* massive faded wordmark */}
      <span
        aria-hidden
        className="display pointer-events-none absolute inset-x-0 bottom-0 text-center text-[18vw] leading-[0.8] whitespace-nowrap text-white/12"
      >
        M.D. FRESH VEG
      </span>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 lg:px-10">
        <div
          data-reveal
          className="rounded-[2.5rem] bg-white p-8 shadow-xl shadow-fresh/25 sm:p-12"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
            {/* enquiry */}
            <div>
              <Image
                src="/images/logo-gfresh-mark.png"
                alt="G-Fresh"
                width={338}
                height={171}
                className="h-14 w-auto"
              />
              <h2 className="display mt-6 text-3xl text-ink sm:text-4xl">
                Get the product catalogue
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/55">
                Specifications, pack sizes and current availability — sent
                straight to your inbox.
              </p>

              <form
                className="mt-7 flex items-center gap-2 rounded-full border border-ink/10 bg-frost p-1.5 focus-within:border-ink/30"
                onSubmit={(e) => e.preventDefault()}
              >
                <label htmlFor="footer-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Enter your work email"
                  className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm text-ink outline-none placeholder:text-ink/35"
                />
                <button
                  type="submit"
                  aria-label="Request the catalogue"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fresh text-white transition-transform hover:-translate-y-0.5"
                >
                  <ArrowRight className="size-4" />
                </button>
              </form>

              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-fresh px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" />
                WhatsApp Us
              </a>
            </div>

            {/* nav columns */}
            <div className="grid grid-cols-2 gap-8 lg:col-span-1">
              <div>
                <p className="overline text-ink/35">Company</p>
                <ul className="mt-5 space-y-3">
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-ink/60 transition-colors hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="overline text-ink/35">Products</p>
                <ul className="mt-5 space-y-3">
                  {PRODUCT_LINKS.map((l) => (
                    <li key={l}>
                      <Link
                        href="/products"
                        className="text-sm text-ink/60 transition-colors hover:text-ink"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* contact */}
            <div>
              <p className="overline text-ink/35">Contact</p>
              <ul className="mt-5 space-y-4 text-sm text-ink/60">
                <li>
                  <a
                    href={`tel:${COMPANY.phoneHref}`}
                    className="flex items-start gap-3 transition-colors hover:text-ink"
                  >
                    <Phone className="mt-0.5 size-4 shrink-0 text-fresh" />
                    <span className="tabular">{COMPANY.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-start gap-3 transition-colors hover:text-ink"
                  >
                    <Mail className="mt-0.5 size-4 shrink-0 text-fresh" />
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-fresh" />
                  {COMPANY.address}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/5 pt-6">
            <p className="text-xs text-ink/40">
              &copy; {COMPANY.year} {COMPANY.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/credits"
                className="text-xs text-ink/40 underline underline-offset-4 transition-colors hover:text-ink"
              >
                Image credits
              </Link>
              <p className="overline text-ink/30">
                Perfectly Preserved Freshness
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
