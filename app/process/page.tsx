import type { Metadata } from "next";
import CtaBand from "../components/cta-band";
import PageHero from "../components/page-hero";
import Process from "../components/process";
import Quality from "../components/quality";

export const metadata: Metadata = {
  title: "Process",
  description:
    "The farm-to-freezer journey at M.D. Fresh Veg: sourcing, sorting and grading, washing and cutting, blanching, IQF freezing at −30°C to −40°C, and −18°C frozen storage.",
};

const SPECS = [
  { value: "10–12 min", label: "Time inside the IQF tunnel" },
  { value: "−30°C to −40°C", label: "Freezing temperature" },
  { value: "−18°C", label: "Storage and transit" },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumb="Process"
        overline="Farm to Freezer"
        title="Six controlled stages, one unbroken chain"
        copy="Between the field and your cold store there are six steps. Every one of them is timed, measured and logged — which is why the peas you open in March taste like the day they were picked."
        chips={["6 stages", "−30°C to −40°C", "10–12 minutes", "−18°C storage"]}
        images={[
          {
            src: "/images/process-3-washing.jpg",
            alt: "Washing and cutting line",
          },
          {
            src: "/images/process-6-storage.jpg",
            alt: "Frozen storage at −18°C",
          },
          {
            src: "/images/process-5-freezing.jpg",
            alt: "Product entering the IQF freezing tunnel",
          },
        ]}
      />

      <section className="bg-white pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/5 bg-fresh/15 sm:grid-cols-3">
            {SPECS.map((s) => (
              <div key={s.label} className="bg-frost px-8 py-8">
                <p className="tabular display text-3xl text-ink">{s.value}</p>
                <p className="mt-2 text-sm text-ink/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Quality />
      <CtaBand
        title="Want the process on paper?"
        copy="We can share stage-by-stage QC checkpoints and handling parameters for any SKU in the range."
      />
    </>
  );
}
