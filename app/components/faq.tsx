"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "../lib/data";
import { SectionHeading } from "./ui";
import { ScrollTrigger, gsap, useReveal } from "../lib/use-reveal";

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const el = panel.current;
    setOpen((v) => !v);
    if (!el) return;
    // Animate to the measured height, then release it so reflow stays correct.
    gsap.killTweensOf(el);
    // Opening changes document height, so triggers below need remeasuring.
    const done = () => ScrollTrigger.refresh();
    if (!open) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          onComplete: done,
        },
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power3.in",
        onComplete: done,
      });
    }
  };

  return (
    <div data-reveal className="border-b border-ink/8">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-6 py-7 text-left"
      >
        <span className="display max-w-2xl text-xl text-ink sm:text-2xl">
          {q}
        </span>
        <span
          className={`mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            open
              ? "rotate-45 border-fresh bg-fresh text-white"
              : "border-ink/12 text-ink/60"
          }`}
        >
          <Plus className="size-4" />
        </span>
      </button>

      <div ref={panel} className="h-0 overflow-hidden opacity-0">
        <p className="max-w-3xl pb-8 text-base leading-relaxed text-ink/55">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function Faq() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.07 });

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          overline="Questions"
          title="Answers before you ask"
          copy="The things buyers usually want to know before they send a first order."
        />

        <div className="mt-14">
          {FAQS.map((f) => (
            <Item key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
