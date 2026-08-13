import type { Metadata } from "next";
import BestSellers from "../components/best-sellers";
import CtaBand from "../components/cta-band";
import Faq from "../components/faq";
import FeaturedProduct from "../components/featured-product";
import NewArrivals from "../components/new-arrivals";
import Packaging from "../components/packaging";
import PageHero from "../components/page-hero";
import ProductGrid from "../components/product-grid";
import ProductShowcase from "../components/product-showcase";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Twenty-four IQF frozen SKUs — peas, corn, broccoli, okra, spinach, baby corn, mushroom and more; mango, litchi, jamun, strawberry, pomegranate and guava; tomato, garlic and ginger pastes.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="Products"
        overline="The Range"
        title="Twenty-four SKUs, one temperature"
        copy="Vegetables, fruits and pastes — every one of them individually quick frozen, free-flowing and held at −18°C. Retail packs through to 10 kg bulk, cut and graded to your specification."
        chips={["24 SKUs", "3 categories", "500 g – 10 kg", "Custom cuts"]}
        images={[
          { src: "/images/prod-broccoli.jpg", alt: "Frozen broccoli florets" },
          { src: "/images/prod-mango.jpg", alt: "Frozen mango chunks" },
          {
            src: "/images/prod-mixed.jpg",
            alt: "Frozen mixed vegetables",
          },
        ]}
      />
      <ProductShowcase />
      <BestSellers />
      <ProductGrid />
      <NewArrivals />
      <FeaturedProduct />
      <Packaging />
      <Faq />
      <CtaBand
        title="Need a spec sheet?"
        copy="Send us the SKU, cut size and volume you are after and we will return full specifications, grades and current availability."
      />
    </>
  );
}
