import type { Metadata } from "next";
import PageHero from "../components/page-hero";
import { IMAGE_CREDITS } from "../lib/image-credits";

export const metadata: Metadata = {
  title: "Image Credits",
  description:
    "Attribution for the freely-licensed photography used on this site, sourced from Wikimedia Commons.",
};

export default function CreditsPage() {
  return (
    <>
      <PageHero
        crumb="Image Credits"
        overline="Attribution"
        title="Photography credits"
        copy="Some imagery on this site is placeholder photography sourced from Wikimedia Commons under open licences. Each file, its author and its licence are listed below, as those licences require."
      />

      <section className="bg-frost py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="overflow-x-auto rounded-3xl border border-ink/5 bg-white">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink/8">
                  <th className="overline px-6 py-5 text-ink/40">File</th>
                  <th className="overline px-6 py-5 text-ink/40">Author</th>
                  <th className="overline px-6 py-5 text-ink/40">Licence</th>
                  <th className="overline px-6 py-5 text-ink/40">Source</th>
                </tr>
              </thead>
              <tbody>
                {IMAGE_CREDITS.map((c) => (
                  <tr
                    key={c.file}
                    className="border-b border-ink/5 last:border-0"
                  >
                    <td className="px-6 py-4 text-ink">{c.title}</td>
                    <td className="px-6 py-4 text-ink/55">{c.artist}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-fresh-soft px-3 py-1 text-xs font-medium text-fresh">
                        {c.licence}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={c.page}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-fresh underline underline-offset-4 hover:text-ink"
                      >
                        Commons
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink/50">
            Product, plant and farm photography belonging to M.D. Fresh Veg is
            excluded from this list. Placeholder imagery should be replaced with
            the company&rsquo;s own photography before this site goes live.
          </p>
        </div>
      </section>
    </>
  );
}
