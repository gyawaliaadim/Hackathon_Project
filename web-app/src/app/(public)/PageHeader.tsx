import type { ReactNode } from "react";

const GRID =
  "linear-gradient(rgba(185,199,189,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(185,199,189,.07) 1px, transparent 1px)";
const MASK = "radial-gradient(ellipse at 80% 0%, black 10%, transparent 70%)";

export default function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#000C06] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: GRID,
          backgroundSize: "56px 56px",
          maskImage: MASK,
          WebkitMaskImage: MASK,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(8,103,30,.5), transparent 65%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
        <p className="kl-rise font-data inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#B9C7BD]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#AEF058]" />
          {eyebrow}
        </p>
        <h1 className="kl-rise font-display mt-6 max-w-4xl text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="kl-rise kl-rise-2 mt-6 max-w-2xl text-lg leading-relaxed text-[#B9C7BD]">
          {lede}
        </p>
      </div>
    </section>
  );
}
