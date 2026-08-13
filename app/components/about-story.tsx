"use client";

import Image from "next/image";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

const FACTS = [
  { value: "2010", label: "Established" },
  { value: "−18°C", label: "Storage temperature" },
  { value: "10–12", label: "Minute IQF freeze" },
  { value: "365", label: "Days of availability" },
];

export default function AboutStory() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-white shadow-sm"
        >
          <Image
            src="/images/farmer.jpg"
            alt="A contract farmer in the Aligarh agri-belt"
            fill
            sizes="(max-width: 1023px) 110vw, (max-width: 1400px) 50vw, 700px"
            className="scale-110 object-cover"
            data-speed="0.94"
          />
        </div>

        <div>
          <div data-reveal>
            <Overline>Our Story</Overline>
          </div>
          <h2
            data-reveal
            className="display mt-5 text-4xl text-ink sm:text-5xl"
          >
            A freezer built next to the field
          </h2>
          <p data-reveal className="mt-6 text-base leading-relaxed text-ink/55">
            M.D. Fresh Veg was set up in 2010 at Ram Nagar, Iglas, in the heart
            of the Aligarh agri-belt — deliberately close to the farms we buy
            from. Produce that leaves a field in the morning is graded, washed,
            blanched and inside the IQF tunnel the same day.
          </p>
          <p data-reveal className="mt-4 text-base leading-relaxed text-ink/55">
            Individual Quick Freezing at −30°C to −40°C takes 10 to 12 minutes.
            Fast enough that ice crystals stay small and cell walls stay intact,
            which is the whole reason a frozen pea can taste like a fresh one.
            From there it never warms up: −18°C in storage, −18°C in transit,
            −18°C to your dock.
          </p>

          <div
            data-reveal
            className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/5 bg-fresh/15"
          >
            {FACTS.map((f) => (
              <div key={f.label} className="bg-white px-6 py-6">
                <p className="tabular display text-3xl text-ink">{f.value}</p>
                <p className="overline mt-2 text-ink/40">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
