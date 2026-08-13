import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-white pt-40 pb-32 lg:pt-52">
      <div className="pointer-events-none absolute top-0 right-0 h-[420px] w-[45vw] rounded-bl-[30rem] bg-gradient-to-b from-ice/50 to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <p className="overline text-ink/40">Error 404</p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.5rem,7vw,5rem)] text-ink">
          This one never made it out of the freezer
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/55">
          The page you asked for does not exist. The product range, the process
          and the plant are all still where you left them.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full bg-fresh px-7 py-4 text-sm font-medium text-white shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
          >
            Back to Home
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-frost"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
