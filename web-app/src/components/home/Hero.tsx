import Link from "next/link";

const STATS = [
  {
    value: "Up to 40%",
    label: "of global crop production is lost to pests and diseases every year",
  },
  {
    value: "$220B+",
    label: "is what plant diseases cost the global economy annually",
  },
  { value: "1 photo", label: "is all KhetiLens needs to start a diagnosis" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7FBF4] text-[#0F1F14] [--kl-glow:rgba(104,216,72,.28)] [--kl-grid:rgba(8,103,30,.09)] dark:bg-[#000C06] dark:text-white dark:[--kl-glow:rgba(8,103,30,.55)] dark:[--kl-grid:rgba(185,199,189,.07)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(var(--kl-grid) 1px, transparent 1px), linear-gradient(90deg, var(--kl-grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 70% 40%, black 15%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 70% 40%, black 15%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--kl-glow), transparent 65%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-24">
        <div className="kl-rise">
          <p className="font-data inline-flex items-center gap-2 rounded-full border border-[#08671E]/20 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F] dark:border-white/15 dark:text-[#B9C7BD]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#08671E] dark:bg-[#AEF058]" />
            AI crop diagnostics
          </p>
          <h1 className="font-display mt-6 text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Read the leaf.
            <br />
            <span className="italic text-[#08671E] dark:text-[#AEF058]">
              Save the harvest.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4A5A4F] dark:text-[#B9C7BD]">
            Snap a photo of a sick leaf. KhetiLens identifies the disease in
            seconds, then explains it in plain language and walks you through
            treatment and prevention.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-full bg-[#08671E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B7A25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08671E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7FBF4] dark:bg-[#68D848] dark:text-[#000C06] dark:hover:bg-[#AEF058] dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#000C06]"
            >
              Scan a leaf
            </Link>
            <Link
              href="/solution"
              className="rounded-full px-4 py-3 text-sm font-semibold underline-offset-8 transition-colors hover:text-[#08671E] hover:underline dark:hover:text-[#AEF058]"
            >
              See how it works →
            </Link>
          </div>
        </div>

        <div className="kl-rise kl-rise-2">
          <HeroVisual />
        </div>
      </div>

      <div className="border-t border-[#08671E]/15 dark:border-white/10">
        <dl className="mx-auto grid max-w-6xl gap-px px-5 md:grid-cols-3 md:px-8">
          {STATS.map((s) => (
            <div key={s.value} className="py-7 md:pr-8">
              <dt className="font-display text-3xl text-[#08671E] dark:text-[#AEF058]">
                {s.value}
              </dt>
              <dd className="mt-1 max-w-xs text-sm leading-relaxed text-[#4A5A4F] dark:text-[#B9C7BD]">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
        <p className="font-data mx-auto max-w-6xl px-5 pb-6 text-[10px] uppercase tracking-[0.18em] text-[#4A5A4F]/80 md:px-8 dark:text-[#B9C7BD]/60">
          Source: FAO
        </p>
      </div>
    </section>
  );
}

function HeroVisual() {
  const leaf = "M200 36 C 318 84 352 236 200 404 C 48 236 82 84 200 36 Z";
  return (
    <div className="relative mx-auto aspect-[400/440] w-full max-w-md">
      <svg
        viewBox="0 0 400 440"
        className="h-full w-full"
        role="img"
        aria-label="Illustration of a leaf being scanned, with a lesion highlighted"
      >
        <defs>
          <linearGradient id="kl-leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0B7A25" />
            <stop offset="1" stopColor="#08671E" />
          </linearGradient>
          <linearGradient id="kl-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#AEF058" stopOpacity="0" />
            <stop offset="1" stopColor="#AEF058" stopOpacity=".35" />
          </linearGradient>
          <clipPath id="kl-clip">
            <path d={leaf} />
          </clipPath>
        </defs>

        <circle
          cx="200"
          cy="220"
          r="196"
          fill="none"
          strokeDasharray="2 9"
          className="kl-spin stroke-[#08671E]/35 dark:stroke-[#B9C7BD]/20"
          style={{ transformOrigin: "200px 220px" }}
        />
        <circle
          cx="200"
          cy="220"
          r="160"
          fill="none"
          className="stroke-[#08671E]/20 dark:stroke-[#68D848]/20"
        />

        <path
          d={leaf}
          fill="url(#kl-leaf)"
          stroke="#68D848"
          strokeOpacity=".7"
          strokeWidth="1.5"
        />

        <g
          fill="none"
          stroke="#AEF058"
          strokeOpacity=".5"
          strokeLinecap="round"
        >
          <path d="M200 52 C 197 160 203 280 200 392" strokeWidth="3" />
          <g strokeWidth="1.6">
            <path d="M200 120 C 238 112 270 122 296 150" />
            <path d="M200 180 C 246 170 286 184 316 220" />
            <path d="M200 245 C 240 238 272 252 296 282" />
            <path d="M200 305 C 228 300 252 312 268 334" />
            <path d="M200 120 C 162 112 130 122 104 150" />
            <path d="M200 180 C 154 170 114 184 84 220" />
            <path d="M200 245 C 160 238 128 252 104 282" />
            <path d="M200 305 C 172 300 148 312 132 334" />
          </g>
        </g>

        <circle cx="252" cy="222" r="16" fill="#C98A2B" fillOpacity=".9" />
        <circle
          cx="252"
          cy="222"
          r="24"
          fill="none"
          stroke="#E8B84A"
          strokeOpacity=".7"
          strokeDasharray="3 4"
        />
        <circle cx="150" cy="282" r="9" fill="#C98A2B" fillOpacity=".8" />
        <circle cx="238" cy="300" r="6" fill="#C98A2B" fillOpacity=".8" />

        <g clipPath="url(#kl-clip)">
          <g className="kl-sweep">
            <rect x="40" y="36" width="320" height="30" fill="url(#kl-glow)" />
            <rect x="40" y="64" width="320" height="2" fill="#AEF058" />
          </g>
        </g>

        <path
          d="M224 206 V194 H236 M268 194 H280 V206 M280 238 V250 H268 M236 250 H224 V238"
          fill="none"
          stroke="#AEF058"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="absolute bottom-2 right-0 w-52 rounded-xl border border-[#08671E]/15 bg-white p-3.5 text-[#0F1F14] shadow-[0_20px_40px_-12px_rgba(8,103,30,.3)] dark:border-transparent dark:bg-[#FAF8ED] dark:shadow-[0_20px_40px_-12px_rgba(0,0,0,.6)]">
        <p className="font-data text-[9px] uppercase tracking-[0.18em] text-[#4A5A4F]">
          Example readout · not a live result
        </p>
        <p className="font-display mt-1 text-lg leading-tight">Early blight</p>
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#0F1F14]/10">
            <div className="h-full w-[93%] rounded-full bg-[#08671E]" />
          </div>
          <span className="font-data text-xs">93%</span>
        </div>
      </div>
    </div>
  );
}
  