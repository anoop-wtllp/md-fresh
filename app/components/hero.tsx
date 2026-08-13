"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, MessageCircle, Snowflake, Sparkles } from "lucide-react";
import { COMPANY } from "../lib/data";
import { gsap } from "../lib/use-reveal";

const STATS = [
  { value: "2010", label: "Established" },
  { value: "24", label: "Frozen SKUs" },
  { value: "−30°C", label: "Freeze Tunnel" },
  { value: "365", label: "Days Availability" },
];

/**
 * The hero runs two independent animation systems:
 *
 *  1. An entrance timeline on load (masked line reveals, curtain image wipe).
 *  2. A scrubbed timeline that parallaxes the layers apart as you scroll out.
 *
 * They deliberately target DIFFERENT elements. Animating the same property on
 * the same node from both a played timeline and a scrubbed one makes the two
 * fight over the value and stutter — so intro targets are always children of
 * the scroll targets, never the same node.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- 1. entrance ----------
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.15,
        });

        intro
          .from("[data-media-mask]", {
            yPercent: 101,
            duration: 1.4,
            ease: "expo.out",
          })
          .from(
            "[data-media-inner]",
            { yPercent: -60, duration: 1.4, ease: "expo.out" },
            "<",
          )
          .from(
            "[data-hero-badge]",
            { opacity: 0, y: 20, duration: 0.7 },
            "-=1.05",
          )
          .from(
            "[data-hero-line]",
            {
              yPercent: 115,
              duration: 1.15,
              ease: "expo.out",
              stagger: 0.1,
            },
            "-=0.95",
          )
          .from(
            "[data-hero-sub]",
            { opacity: 0, y: 26, duration: 0.8 },
            "-=0.75",
          )
          .from(
            "[data-hero-cta]",
            { opacity: 0, y: 26, duration: 0.8 },
            "-=0.65",
          )
          .from(
            "[data-hero-card]",
            {
              opacity: 0,
              y: 34,
              rotateX: -40,
              transformPerspective: 1000,
              duration: 0.85,
              stagger: 0.11,
            },
            "-=0.7",
          )
          .from(
            "[data-stat]",
            { opacity: 0, y: 28, duration: 0.7, stagger: 0.07 },
            "-=0.6",
          )
          .from("[data-cue-inner]", { opacity: 0, duration: 0.6 }, "-=0.4");

        // ---------- 2. slow ken burns drift, runs forever ----------
        gsap.to("[data-kenburns]", {
          scale: 1.14,
          duration: 18,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        // ---------- 3. scroll-out: layers separate at different rates ----------
        const out = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
          defaults: { ease: "none" },
        });

        out
          .to("[data-hero-copy]", { y: -110, opacity: 0 }, 0)
          .to("[data-hero-media]", { yPercent: 14, scale: 1.07 }, 0)
          .to(
            "[data-card-slot]",
            {
              y: (_i, target: Element) =>
                -120 * parseFloat((target as HTMLElement).dataset.depth ?? "1"),
              opacity: 0,
            },
            0,
          )
          .to("[data-hero-stats]", { y: -40, opacity: 0 }, 0)
          .to("[data-hero-cue]", { opacity: 0 }, 0)
          .to("[data-hero-wash]", { yPercent: 22, opacity: 0.4 }, 0);

        return () => {
          intro.kill();
          out.kill();
        };
      });

      return () => mm.revert();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white pt-32 pb-32 lg:pt-24"
    >
      {/* soft green wash behind the artwork */}
      <div
        data-hero-wash
        className="pointer-events-none absolute top-0 right-0 h-[75vh] w-[62vw] rounded-bl-[40rem] bg-gradient-to-b from-fresh-soft to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:px-10">
        {/* ---------- left: copy ---------- */}
        <div data-hero-copy className="max-w-xl">
          <span
            data-hero-badge
            className="inline-flex items-center gap-2 rounded-full bg-fresh-soft px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-fresh uppercase"
          >
            <Sparkles className="size-3.5" />
            IQF Flash-Frozen
          </span>

          <h1 className="display mt-7 text-[clamp(2.75rem,7.5vw,5.25rem)] text-ink">
            {/* each line sits in its own mask so it can rise into view */}
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                Perfectly Preserved
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block text-fresh">
                Freshness.
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-7 max-w-lg text-base leading-relaxed text-ink/55 sm:text-lg"
          >
            Premium frozen vegetables &amp; fruits, flash-frozen at the peak of
            harvest with advanced IQF technology — nutrition, colour and taste,
            sealed and locked at −18°C.
          </p>

          <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-fresh px-7 py-4 text-sm font-medium text-white shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
            >
              Explore Products
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-frost"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* ---------- right: artwork + floating glass cards ---------- */}
        <div className="relative">
          <div
            data-hero-media
            className="relative aspect-[5/4] w-full overflow-hidden rounded-[2.5rem] bg-frost shadow-xl shadow-fresh/10 lg:aspect-[4/3.4]"
          >
            <div data-media-mask className="absolute inset-0 overflow-hidden">
              <div data-media-inner className="absolute inset-0">
                <div data-kenburns className="absolute inset-0">
                  <Image
                    src="/images/hero-cutveg.jpg"
                    alt="Freshly cut vegetables moving into the IQF freezing line"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* cinematic vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-fresh/35 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(14,40,20,0.28)]" />
          </div>

          {/* floating cards — each slot parallaxes at its own depth */}
          <div className="pointer-events-none absolute inset-0">
            <div
              data-card-slot
              data-depth="1.7"
              className="pointer-events-auto absolute -top-4 -left-4 hidden sm:block lg:-left-14"
            >
              <div
                data-hero-card
                className="glass rounded-3xl border border-white/60 px-5 py-4 shadow-xl shadow-fresh/10"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-ice text-ink">
                    <Snowflake className="size-4" />
                  </span>
                  <div>
                    <p className="tabular display text-xl text-ink">−18°C</p>
                    <p className="text-[11px] tracking-wide text-ink/50">
                      Unbroken cold chain
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-card-slot
              data-depth="1.15"
              className="pointer-events-auto absolute top-1/3 -right-3 lg:-right-10"
            >
              <div
                data-hero-card
                className="glass rounded-3xl border border-white/60 px-5 py-4 shadow-xl shadow-fresh/10"
              >
                <p className="tabular display text-2xl text-ink">10–12 min</p>
                <p className="text-[11px] tracking-wide text-ink/50">
                  IQF freeze time
                </p>
              </div>
            </div>

            <div
              data-card-slot
              data-depth="2.1"
              className="pointer-events-auto absolute bottom-16 -left-3 hidden sm:block lg:-left-10"
            >
              <div
                data-hero-card
                className="glass rounded-3xl border border-white/60 px-5 py-4 shadow-xl shadow-fresh/10"
              >
                <p className="tabular display text-2xl text-ink">Since 2010</p>
                <p className="text-[11px] tracking-wide text-ink/50">
                  Farm-to-freezer since day one
                </p>
              </div>
            </div>

            <div
              data-card-slot
              data-depth="0.8"
              className="pointer-events-auto absolute -bottom-5 right-4 lg:right-10"
            >
              <a
                data-hero-card
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fresh px-5 py-3 text-sm font-medium text-white shadow-xl shadow-fresh/25 transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- floating stats bar ---------- */}
      <div
        data-hero-stats
        className="relative mx-auto mt-16 w-full max-w-[1400px] px-6 lg:mt-20 lg:px-10"
      >
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/5 bg-fresh/15 shadow-xl shadow-fresh/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              data-stat
              className="bg-white px-6 py-6 text-center"
            >
              <p className="tabular display text-3xl text-ink">{s.value}</p>
              <p className="overline mt-2 text-ink/40">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- scroll cue ---------- */}
      <div
        data-hero-cue
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
      >
        <span data-cue-inner className="flex flex-col items-center gap-3">
          <span className="overline text-ink/35">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-ink/10">
            <span className="hero-cue-line absolute inset-x-0 top-0 h-1/2 bg-fresh" />
          </span>
        </span>
      </div>
    </section>
  );
}
