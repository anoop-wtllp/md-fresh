import Categories from "./components/categories";
import CtaBand from "./components/cta-band";
import Features from "./components/features";
import Hero from "./components/hero";
import ProductRing from "./components/product-ring";
import ProductShowcase from "./components/product-showcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <ProductRing />
      <Categories />
      <Features />
      <CtaBand />
    </>
  );
}
