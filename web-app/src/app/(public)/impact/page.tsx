import type { Metadata } from "next";
import PageHeader from "../PageHeader";
import CtaBand from "../CtaBand";

export const metadata: Metadata = {
  title: "The impact · KhetiLens",
  description:
    "Who KhetiLens helps, what changes for them, and how we’ll measure it.",
};

const AUDIENCES = [
  {
    who: "Smallholder farmers",
    what: "Expert-level first guidance without travel or waiting.",
  },
  {
    who: "Home and community gardeners",
    what: "Confidence in what’s wrong and what to do next.",
  },
  {
    who: "Agricultural extension workers",
    what: "A fast first-pass tool to support field visits.",
  },
  {
    who: "Students and learners",
    what: "An accessible way to understand plant pathology.",
  },
];

const SHIFTS = [
  {
    task: "Identifying the problem",
    before: "Guess by eye, or wait for an expert",
    after: "A diagnosis from one photo, in seconds",
  },
  {
    task: "Finding advice",
    before: "Generic search results",
    after: "Guidance tied to your exact diagnosis",
  },
  {
    task: "Choosing a treatment",
    before: "Trial and error",
    after: "Targeted options, organic first",
  },
  {
    task: "Following up",
    before: "Start over every time",
    after: "Ask follow-ups in the same conversation",
  },
];

// TODO: fill these in with real numbers before the demo.
const METRICS = [
  { label: "Model accuracy on held-out test images", value: "—" },
  { label: "Crops and diseases supported", value: "—" },
  { label: "Time from photo to diagnosis", value: "—" },
  { label: "Pilot users who gave feedback", value: "—" },
];

const LIMITS = [
  "The model only recognises the diseases it was trained on.",
  "Photo quality affects accuracy, so blurry or distant shots can mislead it.",
  "Results are guidance, not a replacement for an expert opinion.",
];

const ROADMAP = [
  "More crops and diseases",
  "Local-language support",
  "Offline mode for low-connectivity areas",
  "Outbreak mapping by region",
  "A dashboard for extension officers",
];

export default function ImpactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The impact"
        title={
          <>
            Earlier detection. Smarter treatment.{" "}
            <span className="italic text-[#AEF058]">Better harvests.</span>
          </>
        }
        lede="The goal is simple: put expert-style first guidance in anyone’s pocket, so problems are caught while they’re still small."
      />

      {/* Who it helps */}
      <section className="bg-[#FAF8ED] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            Who it helps
          </p>
          <div className="mt-8 grid md:grid-cols-2">
            {AUDIENCES.map((a) => (
              <div
                key={a.who}
                className="border-t border-[#0F1F14]/10 py-8 md:pr-12"
              >
                <h3 className="font-display text-3xl leading-tight text-[#0F1F14]">
                  {a.who}
                </h3>
                <p className="mt-3 max-w-sm leading-relaxed text-[#4A5A4F]">
                  {a.what}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What changes */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            What changes
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            From guesswork to{" "}
            <span className="italic text-[#08671E]">a clear next step.</span>
          </h2>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-[#0F1F14]/10">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead>
                <tr className="font-data text-[11px] uppercase tracking-[0.18em]">
                  <th
                    scope="col"
                    className="bg-white px-6 py-4 font-medium text-[#4A5A4F]"
                  >
                    Task
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FAF8ED] px-6 py-4 font-medium text-[#4A5A4F]"
                  >
                    Today
                  </th>
                  <th
                    scope="col"
                    className="bg-[#08671E] px-6 py-4 font-medium text-[#AEF058]"
                  >
                    With KhetiLens
                  </th>
                </tr>
              </thead>
              <tbody>
                {SHIFTS.map((s) => (
                  <tr key={s.task} className="border-t border-[#0F1F14]/10">
                    <th
                      scope="row"
                      className="font-display px-6 py-5 text-lg font-normal text-[#0F1F14]"
                    >
                      {s.task}
                    </th>
                    <td className="bg-[#FAF8ED] px-6 py-5 text-[#4A5A4F]">
                      {s.before}
                    </td>
                    <td className="bg-[#08671E] px-6 py-5 text-white">
                      {s.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Global context */}
      <section className="bg-[#08671E] py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#AEF058]">
            The bigger picture
          </p>
          <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1fr_1.2fr] md:items-end">
            <div>
              <p className="font-display text-6xl italic leading-none text-[#AEF058]">
                $220B+
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/85">
                is the yearly cost of plant diseases to the global economy.
              </p>
            </div>
            <div>
              <p className="font-display text-6xl italic leading-none text-[#AEF058]">
                Up to 40%
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/85">
                of global crop production is lost to pests and diseases.
              </p>
            </div>
            <p className="font-display text-2xl leading-snug md:text-3xl">
              Even small gains in early detection add up across millions of
              farms.
            </p>
          </div>
          <p className="font-data mt-10 text-[10px] uppercase tracking-[0.18em] text-white/60">
            Source: FAO
          </p>
        </div>
      </section>

      {/* Measuring success */}
      <section className="bg-[#FAF8ED] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            Measuring success
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            What we’ll{" "}
            <span className="italic text-[#08671E]">hold ourselves to.</span>
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-[#0F1F14]/10 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-[#FAF8ED] p-7">
                <p className="font-display text-5xl text-[#08671E]">
                  {m.value}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5A4F]">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limitations + roadmap */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-2 md:px-8">
          <div>
            <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
              Honest limitations
            </p>
            <ul className="mt-6 divide-y divide-[#0F1F14]/10 border-y border-[#0F1F14]/10">
              {LIMITS.map((l) => (
                <li key={l} className="py-5 leading-relaxed text-[#0F1F14]">
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
              What’s next
            </p>
            <ul className="mt-6 divide-y divide-[#0F1F14]/10 border-y border-[#0F1F14]/10">
              {ROADMAP.map((r) => (
                <li
                  key={r}
                  className="flex items-center justify-between gap-4 py-5 text-[#0F1F14]"
                >
                  <span>{r}</span>
                  <span className="font-data rounded-full border border-[#08671E]/30 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#08671E]">
                    Planned
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand next={{ href: "/team", label: "Next: the team" }} />
    </main>
  );
}
