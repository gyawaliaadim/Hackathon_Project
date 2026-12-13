import Link from "next/link";

export default function CtaBand({
  next,
}: {
  next?: { href: string; label: string };
}) {
  return (
    <section className="bg-[#08671E] py-20 text-white md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <h2 className="font-display max-w-xl text-3xl leading-tight tracking-tight sm:text-4xl">
          Catch it early.{" "}
          <span className="italic text-[#AEF058]">Save your harvest.</span>
        </h2>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/dashboard"
            className="rounded-full bg-[#68D848] px-6 py-3 text-sm font-semibold text-[#000C06] transition-colors hover:bg-[#AEF058] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Scan a leaf
          </Link>
          {next && (
            <Link
              href={next.href}
              className="text-sm font-semibold text-white underline-offset-8 transition-colors hover:text-[#AEF058] hover:underline"
            >
              {next.label} →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
