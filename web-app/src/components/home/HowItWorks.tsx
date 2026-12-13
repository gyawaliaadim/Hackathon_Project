const STEPS = [
  {
    title: "Upload",
    body: "Drop in a clear, close-up photo of the affected leaf.",
  },
  {
    title: "Analyse",
    body: "The model identifies the plant and disease, with a confidence score and runner-up possibilities.",
  },
  {
    title: "Hand off",
    body: "The diagnosis is saved to your scan and passed to the assistant automatically. Nothing to retype.",
  },
  {
    title: "Act",
    body: "Get plain-language causes, urgency, treatment options and prevention tips, and ask follow-ups.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 bg-[#08671E] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#AEF058]">
          How it works
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          From photo to plan in{" "}
          <span className="italic text-[#AEF058]">four steps.</span>
        </h2>

        <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="relative border-t border-white/25 pt-6"
            >
              <span
                aria-hidden
                className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-[#AEF058]"
              />
              <span className="font-display text-5xl italic text-[#AEF058]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-2xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
