import type { Scan } from "@/lib/api";

export type StatusKind = "healthy" | "uncertain" | "disease";

export function statusOf(scan: Scan): {
  kind: StatusKind;
  label: string;
  bg: string;
  fg: string;
} {
  if (scan.low_confidence)
    return {
      kind: "uncertain",
      label: "Uncertain · retake photo",
      bg: "#FFF0CC",
      fg: "#6B4300",
    };
  if (scan.is_healthy)
    return { kind: "healthy", label: "Healthy", bg: "#E3F6DC", fg: "#08671E" };
  return {
    kind: "disease",
    label: "Disease detected",
    bg: "#FDE8E8",
    fg: "#9B1C1C",
  };
}

function Icon({ kind }: { kind: StatusKind }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "healthy" && <path d="M3 7.5l2.5 2.5L11 4.5" />}
      {kind === "uncertain" && (
        <>
          <path d="M7 2l5.5 9.5h-11L7 2z" />
          <path d="M7 6v2.5M7 10.2v.1" />
        </>
      )}
      {kind === "disease" && (
        <>
          <circle cx="7" cy="7" r="5.5" />
          <path d="M5 5l4 4M9 5l-4 4" />
        </>
      )}
    </svg>
  );
}

export default function StatusBadge({ scan }: { scan: Scan }) {
  const s = statusOf(scan);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: s.bg, color: s.fg }}
    >
      <Icon kind={s.kind} />
      {s.label}
    </span>
  );
}
