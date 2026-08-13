import Image from "next/image";

/**
 * The hero's artwork: five cut-out vegetables arranged as a loose ring, which
 * blooms apart as the page scrolls. This replaced the photo plate that used to
 * sit here, so it owns the same box — keeping the hero's height and the
 * two-column balance unchanged.
 *
 * Every piece is three nested nodes on purpose, because hero.tsx runs three
 * animations over them and no two may write the same transform channel on the
 * same node:
 *
 *   [data-veg]        ← scrubbed scroll drift  (x, y, rotate)
 *   [data-veg-float]  ← endless idle bob       (yPercent, rotate)
 *   [data-veg-pop]    ← one-shot entrance      (scale, opacity)
 *
 * The resting tilt is the CSS `rotate` property rather than a transform, so it
 * composes with the entrance scale instead of being overwritten by it.
 */
type Piece = {
  src: string;
  /** natural pixels, so next/image reserves the right box */
  w: number;
  h: number;
  /** placement inside the stage; widths are a share of the stage, not the page */
  className: string;
  /** widths this piece actually renders at, smallest breakpoint first */
  sizes: string;
  /** drift multiplier — bigger reads as nearer the camera */
  depth: number;
  /** resting tilt, degrees */
  tilt: number;
  /** preload this one: it is the largest, so it is the LCP candidate */
  lcp?: true;
};

const PIECES: Piece[] = [
  {
    // the anchor: biggest, nearest the middle, drifts least
    src: "/images/veg/veg-broccoli.png",
    w: 720,
    h: 585,
    className: "left-[24%] top-[27%] w-[46%]",
    sizes: "(max-width: 1023px) 42vw, 300px",
    depth: 0.75,
    tilt: -9,
    lcp: true,
  },
  {
    src: "/images/veg/veg-squash.png",
    w: 690,
    h: 720,
    className: "left-[1%] top-[3%] w-[27%]",
    sizes: "(max-width: 1023px) 25vw, 180px",
    depth: 1.7,
    tilt: 12,
  },
  {
    src: "/images/veg/veg-chilli.png",
    w: 720,
    h: 417,
    className: "right-[1%] top-[9%] w-[30%]",
    sizes: "(max-width: 1023px) 28vw, 200px",
    depth: 2.1,
    tilt: -18,
  },
  {
    // long and thin, so it lies along the bottom edge rather than clustering
    src: "/images/veg/veg-pepper.png",
    w: 720,
    h: 171,
    className: "left-[2%] bottom-[9%] w-[44%]",
    sizes: "(max-width: 1023px) 41vw, 290px",
    depth: 2.4,
    tilt: 9,
  },
  {
    src: "/images/veg/veg-spinach.png",
    w: 720,
    h: 578,
    className: "right-[2%] bottom-[4%] w-[34%]",
    sizes: "(max-width: 1023px) 32vw, 225px",
    depth: 1.35,
    tilt: 7,
  },
];

export default function HeroProduce() {
  return (
    <div
      data-veg-stage
      data-hero-stage
      className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px] lg:max-w-none"
    >
      {/* stage light. A wash, not a plate — the produce should read as floating
          in the page, not pasted onto a card. */}
      <div className="veg-glow pointer-events-none absolute inset-0" />

      {PIECES.map((p) => (
        <div
          key={p.src}
          data-veg
          data-depth={p.depth}
          className={`absolute ${p.className}`}
        >
          <div data-veg-float className="will-change-transform">
            <div
              data-veg-pop
              className="veg-shadow"
              style={{ rotate: `${p.tilt}deg` }}
            >
              <Image
                src={p.src}
                alt=""
                width={p.w}
                height={p.h}
                sizes={p.sizes}
                // eager, but only one preload — five competing <link rel=
                // preload> tags delay the very image they are meant to speed up
                priority={p.lcp}
                loading="eager"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
