import type { Metadata } from "next";
import PageHeader from "../PageHeader";
import CtaBand from "../CtaBand";
import HowItWorks from "@/components/home/HowItWorks";
import Features from "@/components/home/Features";

export const metadata: Metadata = {
  title: "The solution · KhetiLens",
  description:
    "From a single leaf photo to a diagnosis and a plan, in one place.",
};

const PIPELINE = [
  {
    layer: "Next.js",
    title: "Upload",
    body: "The web app checks the file (JPG, PNG or WEBP, up to 5 MB) and sends it to the API.",
  },
  {
    layer: "FastAPI + ML model",
    title: "Analyse",
    body: "The backend passes the image to our trained model in a worker thread, so one slow prediction never freezes the server. The model returns the plant, the disease, a confidence score and the top alternatives.",
  },
  {
    layer: "SQLite",
    title: "Remember",
    body: "The image and diagnosis are saved as a scan, and every chat message is linked to that scan.",
  },
  {
    layer: "FastAPI",
    title: "Brief the assistant",
    body: "When you ask a question, the backend looks up the saved scan and builds the assistant’s briefing itself. The browser never sends the disease, so the context can’t drift or be wrong.",
  },
  {
    layer: "LLM",
    title: "Advise",
    body: "The assistant explains the condition, how serious it is, what to do now, treatment options and prevention. It also says so clearly when the model wasn’t sure.",
  },
];

export default function SolutionPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The solution"
        title={
          <>
            From photo to plan,{" "}
            <span className="italic text-[#AEF058]">in one place.</span>
          </>
        }
        lede="KhetiLens identifies the disease from a single leaf photo, then carries that diagnosis straight into a conversation about what to do next."
      />

      <HowItWorks />
      <Features />

      {/* Under the hood */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            Under the hood
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            Five steps, one idea:{" "}
            <span className="italic text-[#08671E]">
              the diagnosis travels with the conversation.
            </span>
          </h2>

          <ol className="mt-14 divide-y divide-[#0F1F14]/10 border-y border-[#0F1F14]/10">
            {PIPELINE.map((p, i) => (
              <li
                key={p.title}
                className="grid gap-3 py-8 md:grid-cols-[13rem_1fr] md:gap-10"
              >
                <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
                  {String(i + 1).padStart(2, "0")} · {p.layer}
                </p>
                <div>
                  <h3 className="font-display text-2xl text-[#0F1F14]">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-[#4A5A4F]">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="mt-12 rounded-2xl border border-[#0F1F14]/10 bg-[#FAF8ED] p-7 md:p-9">
            <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
              Responsible use
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-[#0F1F14]">
              KhetiLens is decision support, not a replacement for an
              agronomist. It only recognises the diseases it was trained on,
              photo quality affects accuracy, and treatment guidance is general.
              For severe outbreaks or chemical treatment, confirm with a local
              agricultural expert.
            </p>
          </aside>
        </div>
      </section>

      <CtaBand next={{ href: "/impact", label: "Next: the impact" }} />
    </main>
  );
}
