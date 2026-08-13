import type { Metadata } from "next";
import AboutStory from "../components/about-story";
import BrandMarquee from "../components/brand-marquee";
import CtaBand from "../components/cta-band";
import PageHero from "../components/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "M.D. Fresh Veg has flash-frozen vegetables and fruits from the Aligarh agri-belt since 2010 — IQF at −30°C to −40°C, stored and shipped at −18°C.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        overline="Est. 2010"
        title="Freeze it fast enough and nothing is lost"
        copy="A single stubborn idea has run this plant since 2010: get produce from the field into an IQF tunnel the same day, and the nutrition, colour and taste of the harvest stay exactly where they were."
        chips={["Established 2010", "Aligarh agri-belt", "−18°C cold chain"]}
        images={[
          {
            src: "/images/process-1-sourcing.jpg",
            alt: "Raw material arriving at the plant",
          },
          {
            src: "/images/cutveg-closeup.jpg",
            alt: "Freshly cut vegetables before freezing",
          },
          {
            src: "/images/farmer.jpg",
            alt: "A contract farmer in the Aligarh agri-belt",
          },
        ]}
      />
      <AboutStory />
      <BrandMarquee />
      <CtaBand
        title="Come and see the line"
        copy="Plant visits are welcome at Ram Nagar, Iglas. Tell us when you are in Aligarh and we will walk you from intake to the cold store."
      />
    </>
  );
}
