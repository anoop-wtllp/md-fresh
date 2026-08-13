"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "glass border-b border-ink/5 py-3 shadow-sm"
          : "border-b border-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={COMPANY.name}
        >
          <Image
            src="/images/logo-gfresh-mark.png"
            alt="G-Fresh"
            width={338}
            height={171}
            priority
            // renders 71px wide when scrolled, 87px when not — without this the
            // 2x srcset entry is a 750px source for an 88px logo
            sizes="88px"
            className={`w-auto transition-all duration-300 ${
              scrolled ? "h-9" : "h-11"
            }`}
          />
          <span className="hidden border-l border-ink/10 pl-3 text-[11px] leading-tight font-semibold tracking-[0.14em] text-ink/50 uppercase sm:block">
            M.D. Fresh
            <br />
            Veg
          </span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-fresh after:transition-all hover:text-ink ${
                  isActive(link.href)
                    ? "text-ink after:w-full"
                    : "text-ink/60 after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search products"
            className="hidden size-10 items-center justify-center rounded-full border border-ink/10 text-ink/70 transition-colors hover:bg-fresh hover:text-white sm:flex"
          >
            <Search className="size-4" />
          </button>
          <Link
            href="/contact"
            className="hidden rounded-full bg-fresh px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 sm:block"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="glass mt-3 border-t border-ink/5 px-6 py-5 lg:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`display text-2xl ${
                    isActive(link.href) ? "text-fresh" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
