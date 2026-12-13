import Link from "next/link";

const ITEMS = [
  {
    href: "/problem",
    title: "The problem",
    body: "Up to 40% of crops are lost to pests and diseases each year. See why catching it late costs so much.",
  },
  {
    href: "/solution",
    title: "The solution",
    body: "How a single photo becomes a diagnosis, and then a plan you can follow.",
  },
  {
    href: "/impact",
    title: "The impact",
    body: "Who benefits, what changes for them, and how we’ll measure it.",
  },
  {
    href: "/team",
    title: "The team",
    body: "The people behind KhetiLens and how we built it.",
  },
];

export default function Explore() {
  return (
    <section className="bg-[#08671E] py-24 text-white md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#AEF058]">
          Go deeper
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          The story behind{" "}
          <span className="italic text-[#AEF058]">the scan.</span>
        </h2>

        <ul className="mt-14 divide-y divide-white/20 border-y border-white/20">
          {ITEMS.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center gap-6 py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AEF058] md:gap-10"
              >
                <span className="font-display w-12 shrink-0 text-4xl italic text-[#AEF058]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="font-display block text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-1">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-xl text-sm leading-relaxed text-white/85">
                    {item.body}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="text-2xl text-[#AEF058] transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
