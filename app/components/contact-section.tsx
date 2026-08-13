"use client";

import { useState } from "react";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, PRODUCTS } from "../lib/data";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

const ALL_PRODUCTS = PRODUCTS;

const DETAILS = [
  {
    icon: Phone,
    label: "Call us",
    value: COMPANY.phone,
    href: `tel:${COMPANY.phoneHref}`,
  },
  {
    icon: Mail,
    label: "Email us",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
  },
  { icon: MapPin, label: "Visit the plant", value: COMPANY.address },
];

export default function ContactSection() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.08 });
  const [sent, setSent] = useState(false);

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-10">
        {/* ---------- enquiry form ---------- */}
        <div
          data-reveal
          className="rounded-[2.5rem] bg-white p-8 shadow-sm sm:p-12"
        >
          <Overline>Request a Quote</Overline>
          <h2 className="display mt-5 text-3xl text-ink sm:text-4xl">
            Tell us what you need frozen
          </h2>

          <form
            className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label className="block">
              <span className="overline text-ink/40">Name</span>
              <input
                required
                name="name"
                autoComplete="name"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="overline text-ink/40">Company</span>
              <input
                name="company"
                autoComplete="organization"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="overline text-ink/40">Email</span>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="overline text-ink/40">Phone</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="overline text-ink/40">Product of interest</span>
              <select
                name="product"
                className="mt-2 w-full appearance-none rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              >
                {ALL_PRODUCTS.map((p) => (
                  <option key={p.id}>{p.name}</option>
                ))}
                <option>Bulk / private label</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="overline text-ink/40">
                Volume &amp; specification
              </span>
              <textarea
                name="message"
                rows={4}
                placeholder="e.g. 5 tonnes of frozen green peas, Grade A, 10 kg bulk packs, monthly"
                className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-frost px-5 py-4 text-sm text-ink outline-none placeholder:text-ink/30 focus:border-ink"
              />
            </label>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-fresh px-8 py-5 text-sm font-semibold tracking-[0.16em] text-white uppercase shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
              >
                Send Enquiry
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p
                role="status"
                className={`mt-4 text-center text-sm text-fresh transition-opacity ${
                  sent ? "opacity-100" : "opacity-0"
                }`}
              >
                Thanks — we&rsquo;ll be in touch within one working day.
              </p>
            </div>
          </form>
        </div>

        {/* ---------- direct contact ---------- */}
        <div>
          <div data-reveal>
            <Overline>Direct Lines</Overline>
            <h2 className="display mt-5 text-3xl text-ink sm:text-4xl">
              Talk to the plant
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/55">
              For urgent volumes or an existing order, call or message us
              directly — the fastest route is WhatsApp.
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {DETAILS.map((d) => (
              <li key={d.label} data-reveal>
                {d.href ? (
                  <a
                    href={d.href}
                    className="flex items-start gap-4 rounded-3xl border border-ink/5 bg-white p-6 transition-shadow hover:shadow-xl hover:shadow-ink/5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fresh-soft text-fresh">
                      <d.icon className="size-4" />
                    </span>
                    <span>
                      <span className="overline block text-ink/35">
                        {d.label}
                      </span>
                      <span className="tabular mt-1.5 block text-base text-ink">
                        {d.value}
                      </span>
                    </span>
                  </a>
                ) : (
                  <div className="flex items-start gap-4 rounded-3xl border border-ink/5 bg-white p-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fresh-soft text-fresh">
                      <d.icon className="size-4" />
                    </span>
                    <span>
                      <span className="overline block text-ink/35">
                        {d.label}
                      </span>
                      <span className="mt-1.5 block text-base text-ink">
                        {d.value}
                      </span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <a
            data-reveal
            href={COMPANY.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-fresh px-6 py-4 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-4" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
