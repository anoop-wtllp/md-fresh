import type { Metadata } from "next";
import ContactSection from "../components/contact-section";
import PageHero from "../components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a quote from M.D. Fresh Veg — Ram Nagar, Iglas, Aligarh, UP 202002. Call +91 98377 66000 or email mdfvcp@mdfreshveg.com.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        overline="Get in Touch"
        title="Send us a specification"
        copy="Cut size, pack size, grade and volume — that is all we need to come back with availability and a price. For anything urgent, WhatsApp is the fastest route to the plant."
        chips={["+91 98377 66000", "Iglas, Aligarh", "Reply in 1 working day"]}
        images={[
          {
            src: "/images/process-2-sorting.jpg",
            alt: "Sorting and grading line",
          },
          {
            src: "/images/prod-packaging.jpg",
            alt: "Packaging formats",
          },
          {
            src: "/images/process-6-storage.jpg",
            alt: "Frozen storage at the plant",
          },
        ]}
      />
      <ContactSection />
    </>
  );
}
