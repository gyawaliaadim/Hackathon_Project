import type { Metadata } from "next";
import PageHeader from "../PageHeader";
import CtaBand from "../CtaBand";

export const metadata: Metadata = {
  title: "The team · KhetiLens",
  description: "The people behind KhetiLens and how we built it.",
};

// TODO: replace with your real names, roles and links.
const TEAM: {
  name: string;
  role: string;
  built: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: "Your Name",
    role: "Backend & Integration",
    built:
      "Built the FastAPI backend and connected the model to the assistant.",
    links: [
      { label: "GitHub", href: "" },
      { label: "LinkedIn", href: "" },
    ],
  },
  {
    name: "ML Teammate",
    role: "Machine Learning",
    built: "Trained the disease detection model.",
    links: [
      { label: "GitHub", href: "" },
      { label: "LinkedIn", href: "" },
    ],
  },
  {
    name: "Frontend Teammate",
    role: "Frontend & Design",
    built: "Designed the interface and the scan experience.",
    links: [
      { label: "GitHub", href: "" },
      { label: "LinkedIn", href: "" },
    ],
  },
];

const MISSION =
  "We started with one question: what if a farmer could get an expert’s first opinion from a single photo? KhetiLens is our attempt to make that something anyone with a phone can use.";

const HACKATHON = ""; // e.g. "Built for <hackathon name> · 2026". Leave empty to hide.

const STACK = [
  "Next.js",
  "FastAPI",
  "SQLite",
  "Image-classification model",
  "LLM assistant",
];

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function TeamPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The team"
        title={
          <>
            Built by people who want{" "}
            <span className="italic text-[#AEF058]">farmers to win.</span>
          </>
        }
        lede={MISSION}
      />

      <section className="bg-[#FAF8ED] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            The people
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m) => (
              <article key={m.role}>
                <div
                  className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-[#08671E]"
                  aria-hidden
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 70% 20%, rgba(104,216,72,.35), transparent 55%)",
                    }}
                  />
                  <span className="font-display relative text-8xl italic text-[#AEF058]">
                    {initials(m.name)}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-2xl text-[#0F1F14]">
                  {m.name}
                </h3>
                <p className="font-data mt-1 text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
                  {m.role}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#4A5A4F]">
                  {m.built}
                </p>
                <div className="mt-4 flex gap-4 text-sm font-semibold">
                  {m.links
                    .filter((l) => l.href)
                    .map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#08671E] underline-offset-4 hover:underline"
                      >
                        {l.label}
                      </a>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            How we built it
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {STACK.map((s) => (
              <li
                key={s}
                className="rounded-full border border-[#0F1F14]/15 px-4 py-2 text-sm text-[#0F1F14]"
              >
                {s}
              </li>
            ))}
          </ul>
          {HACKATHON && (
            <p className="font-data mt-10 text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
              {HACKATHON}
            </p>
          )}
        </div>
      </section>

      <CtaBand next={{ href: "/", label: "Back to home" }} />
    </main>
  );
}
