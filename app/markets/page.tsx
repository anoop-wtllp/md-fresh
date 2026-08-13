import type { Metadata } from "next";
import CtaBand from "../components/cta-band";
import Features from "../components/features";
import Markets from "../components/markets";
import PageHero from "../components/page-hero";

export const metadata: Metadata = {
  title: "Markets",
  description:
    "M.D. Fresh Veg supplies HORECA kitchens, food processors, retail and distribution, and overseas buyers with IQF frozen vegetables, pastes and fruits.",
};

export default function MarketsPage() {
  return (
    <>
      <PageHero
        crumb="Markets"
        overline="Who We Supply"
        title="From our freezer to every industry"
        copy="Hotel kitchens, ready-meal plants, retail shelves and container loads bound overseas — the same free-flowing product, packed and documented for the way each of them buys."
        chips={["HORECA", "Food processors", "Retail", "Exports"]}
        images={[
          {
            src: "/images/prod-packaging.jpg",
            alt: "Frozen food packaging formats",
          },
          {
            src: "/images/hero-cutveg.jpg",
            alt: "Cut vegetables ready to freeze",
          },
          {
            src: "/images/prod-coldstore.jpg",
            alt: "Cold store door at the plant",
          },
        ]}
      />
      <Markets className="bg-frost pb-24 lg:pb-32" />
      <Features />
      <CtaBand
        title="Buying for one of these?"
        copy="Tell us your channel and volume and we will put together packing, grading and logistics that fit how you actually operate."
      />
    </>
  );
}
