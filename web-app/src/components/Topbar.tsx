"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fontVars } from "@/lib/fonts";
import LeafMark from "@/components/LeafMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/problem", label: "Problem" },
  { href: "/solution", label: "Solution" },
  { href: "/impact", label: "Impact" },
  { href: "/team", label: "Team" },
];

export default function Topbar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`${fontVars} font-ui sticky top-0 z-50 w-full border-b border-white/10 bg-[#000C06]/85 text-white backdrop-blur-md ${className}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          aria-label="KhetiLens home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68D848]"
        >
          <LeafMark />
          <span className="font-display text-xl tracking-tight">
            Kheti<span className="italic text-[#AEF058]">Lens</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68D848] ${
                    active ? "text-white" : "text-[#B9C7BD] hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-px bg-[#68D848]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden rounded-full bg-[#68D848] px-4 py-2 text-sm font-semibold text-[#000C06] transition-colors hover:bg-[#AEF058] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline-flex"
          >
            Scan a leaf
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/15 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#68D848] md:hidden"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M3 3l10 10M13 3L3 13" />
              ) : (
                <path d="M2 4h12M2 8h12M2 12h12" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#000C06] px-5 pb-5 pt-2 md:hidden">
          {[...NAV_LINKS, { href: "/dashboard", label: "Dashboard" }].map(
            (link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-white/5 py-3 text-base ${
                  pathname === link.href ? "text-[#AEF058]" : "text-[#B9C7BD]"
                }`}
              >
                {link.label}
              </Link>
            ),
          )}
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex rounded-full bg-[#68D848] px-5 py-2.5 text-sm font-semibold text-[#000C06]"
          >
            Scan a leaf
          </Link>
        </div>
      )}
    </header>
  );
}
