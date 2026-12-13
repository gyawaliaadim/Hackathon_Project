import Link from "next/link";
import LeafMark from "@/components/LeafMark";

const LINKS = [
  { href: "/problem", label: "Problem" },
  { href: "/solution", label: "Solution" },
  { href: "/impact", label: "Impact" },
  { href: "/team", label: "Team" },
  { href: "/dashboard", label: "Scan a Leaf" },
];

export default function Footer() {
  return (
    <footer className="bg-[#000C06] text-[#B9C7BD]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5 text-white">
            <LeafMark />
            <span className="font-display text-xl">
              Kheti<span className="italic text-[#AEF058]">Lens</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            AI-generated guidance. For severe cases, consult a local
            agricultural expert.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6 text-sm">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-[#AEF058]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="font-data mx-auto max-w-6xl px-5 py-5 text-[11px] uppercase tracking-[0.18em] text-[#B9C7BD]/60 md:px-8">
          © {new Date().getFullYear()} KhetiLens
        </p>
      </div>
    </footer>
  );
}
