const FEATURES = [
  {
    tag: "Disease detection",
    title: "A diagnosis from a single photo",
    body: "Upload one clear image of the affected leaf. The model identifies the plant and the disease in seconds, with no lab visit and no guesswork.",
  },
  {
    tag: "Image analysis",
    title: "Confidence you can actually read",
    body: "KhetiLens doesn’t just name a disease. It shows how sure the model is and what else it considered, so you can judge the result for yourself.",
  },
  {
    tag: "Agricultural assistant",
    title: "A chat that already knows your plant",
    body: "The detected disease is handed to the assistant automatically. Ask about causes, treatment and timing without re-explaining anything.",
  },
  {
    tag: "Honest by design",
    title: "Says so when it isn’t sure",
    body: "If the photo is unclear or confidence is low, you’ll be asked for a better one, not handed a confident wrong answer.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 bg-[#FAF8ED] py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            What it does
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            Built around one idea:{" "}
            <span className="italic text-[#08671E]">
              a diagnosis should lead to action.
            </span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-[#4A5A4F]">
            Most tools stop at a label. KhetiLens carries the result straight
            into a conversation about what to do next.
          </p>
        </div>

        <ol className="divide-y divide-[#0F1F14]/10 border-y border-[#0F1F14]/10">
          {FEATURES.map((f, i) => (
            <li key={f.title} className="group flex gap-6 py-9 md:gap-10">
              <span className="font-display w-14 shrink-0 text-5xl text-[#B9C7BD] transition-colors duration-300 group-hover:text-[#08671E]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
                  {f.tag}
                </p>
                <h3 className="font-display mt-2 text-2xl leading-snug text-[#0F1F14] md:text-[1.7rem]">
                  {f.title}
                </h3>
                <p className="mt-3 max-w-lg leading-relaxed text-[#4A5A4F]">
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
