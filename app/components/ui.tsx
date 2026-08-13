import type { ReactNode } from "react";

export function Overline({
  children,
  tone = "dark",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={`overline flex items-center gap-3 ${
        tone === "light" ? "text-white/75" : "text-ink/45"
      }`}
    >
      <span
        className={`h-px w-8 ${tone === "light" ? "bg-white/50" : "bg-fresh/40"}`}
      />
      {children}
    </p>
  );
}

export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-medium text-ink/70 ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  overline,
  title,
  copy,
  tone = "dark",
  align = "left",
}: {
  overline: string;
  title: ReactNode;
  copy?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        data-reveal
        className={align === "center" ? "flex justify-center" : ""}
      >
        <Overline tone={tone}>{overline}</Overline>
      </div>
      <h2
        data-reveal
        className={`display mt-5 text-4xl sm:text-5xl lg:text-6xl ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {copy ? (
        <p
          data-reveal
          className={`mt-5 text-base leading-relaxed ${
            tone === "light" ? "text-white/80" : "text-ink/55"
          }`}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
