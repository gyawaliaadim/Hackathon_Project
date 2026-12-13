import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../PageHeader";
import CtaBand from "../CtaBand";

export const metadata: Metadata = {
  title: "The problem · KhetiLens",
  description: "Crop disease is silent, costly and often caught too late.",
};

const STATS = [
  {
    kicker: "Crop production lost",
    value: "Up to 40%",
    label:
      "of global crop production is lost to plant pests and diseases every year.",
  },
  {
    kicker: "Annual cost",
    value: "$220B+",
    label: "is what plant diseases cost the global economy each year.",
  },
  {
    kicker: "Food from plants",
    value: "80%",
    label:
      "of our daily calories come from plants, so plant health is food security.",
  },
];

const STAGES = [
  {
    title: "A few spots appear",
    body: "Early symptoms are small and easy to dismiss.",
    color: "#68D848",
  },
  {
    title: "Nobody’s sure what it is",
    body: "It looks like several things, and the nearest expert is a long way off.",
    color: "#E8B84A",
  },
  {
    title: "Treatment is a guess",
    body: "A spray is chosen on instinct. It may be the wrong one, or far too much of it.",
    color: "#C98A2B",
  },
  {
    title: "The harvest pays the price",
    body: "By the time it’s clear, the disease has spread, and so has the loss.",
    color: "#9B1C1C",
  },
];

const CHALLENGES = [
  {
    lead: "Hard to identify by eye",
    body: "Many diseases look alike. A yellowing leaf could be a fungus, a nutrient deficiency or a pest.",
  },
  {
    lead: "Found too late",
    body: "Damage is often obvious only after it has already spread through the field.",
  },
  {
    lead: "Experts are far away",
    body: "Agricultural officers and agronomists can be hard to reach quickly, especially for small farms.",
  },
  {
    lead: "Advice isn’t specific",
    body: "General guides and search results don’t know your crop, your symptoms or your situation.",
  },
  {
    lead: "Guesswork is expensive",
    body: "The wrong treatment wastes money, and overusing chemicals harms soil, water and health.",
  },
];

export default function ProblemPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The problem"
        title={
          <>
            Crop disease is silent, costly, and often{" "}
            <span className="italic text-[#AEF058]">caught too late.</span>
          </>
        }
        lede="Plant diseases quietly take a huge share of what farmers grow. The hardest part is rarely the cure. It’s knowing early, and knowing exactly what you’re dealing with."
      />

      {/* The scale */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            The scale
          </p>
          <div className="mt-8 grid divide-y divide-[#0F1F14]/10 border-y border-[#0F1F14]/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {STATS.map((s) => (
              <div
                key={s.value}
                className="py-10 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
                  {s.kicker}
                </p>
                <p className="font-display mt-3 text-5xl leading-none text-[#08671E] lg:text-6xl">
                  {s.value}
                </p>
                <p className="mt-4 max-w-xs leading-relaxed text-[#4A5A4F]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#4A5A4F]">
            Climate change is also helping pests and diseases spread into places
            they have never been seen before.{" "}
            <span className="font-data text-[11px] uppercase tracking-[0.18em]">
              Source: FAO
            </span>
          </p>
        </div>
      </section>

      {/* The cost of finding out late */}
      <section className="bg-[#FAF8ED] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            A familiar story
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            The cost of{" "}
            <span className="italic text-[#08671E]">finding out late.</span>
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            {STAGES.map((s, i) => (
              <li
                key={s.title}
                className="border-t-4 pt-5"
                style={{ borderTopColor: s.color }}
              >
                <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
                  Stage {i + 1}
                </p>
                <h3 className="font-display mt-2 text-2xl leading-snug text-[#0F1F14]">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5A4F]">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What farmers face */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            On the ground
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            What farmers{" "}
            <span className="italic text-[#08671E]">are up against.</span>
          </h2>
          <div className="mt-12 grid gap-x-16 md:grid-cols-2">
            {CHALLENGES.map((c) => (
              <div key={c.lead} className="border-t border-[#0F1F14]/10 py-7">
                <h3 className="font-display text-2xl text-[#0F1F14]">
                  {c.lead}
                </h3>
                <p className="mt-2 max-w-md leading-relaxed text-[#4A5A4F]">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our insight */}
      <section className="bg-[#000C06] py-20 text-white md:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#AEF058]">
            Our insight
          </p>
          <p className="font-display mt-6 text-3xl leading-snug tracking-tight sm:text-4xl md:text-5xl">
            The knowledge to fix most of this already exists. The gap is getting
            it to{" "}
            <span className="italic text-[#AEF058]">
              the right farmer, at the right moment,
            </span>{" "}
            starting from a single photo.
          </p>
          <Link
            href="/solution"
            className="mt-10 inline-flex rounded-full bg-[#68D848] px-6 py-3 text-sm font-semibold text-[#000C06] transition-colors hover:bg-[#AEF058] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            See how KhetiLens does it
          </Link>
        </div>
      </section>

      <CtaBand next={{ href: "/solution", label: "Next: the solution" }} />
    </main>
  );
}
