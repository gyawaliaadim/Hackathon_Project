"use client";

import { useEffect, useRef, useState } from "react";
import { uploadScan, type Scan } from "@/lib/api";
import StatusBadge, { statusOf } from "./StatusBadge";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const TIPS = ["Natural light", "One leaf, close-up", "No blur or heavy shadow"];

const pretty = (label: string) =>
  label.replace(/___/g, " · ").replace(/_/g, " ");

export default function ScanSection({
  onResult,
}: {
  onResult: (scan: Scan | null) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Scan | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function pick(f?: File | null) {
    if (!f) return;
    if (!ACCEPTED.includes(f.type))
      return setError("Please choose a JPG, PNG or WEBP image.");
    if (f.size > MAX_BYTES)
      return setError("That image is over 5 MB. Please choose a smaller one.");
    setError(null);
    setResult(null);
    onResult(null);
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
  }

  async function analyse() {
    if (!file || loading) return;
    setLoading(true);
    setError(null);
    try {
      const scan = await uploadScan(file);
      setResult(scan);
      onResult(scan);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Something went wrong analysing your photo. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="scan" className="scroll-mt-16 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            Scan
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            Show us the leaf.{" "}
            <span className="italic text-[#08671E]">We’ll read it.</span>
          </h2>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <div
              role={file ? undefined : "button"}
              tabIndex={file ? -1 : 0}
              aria-label={file ? undefined : "Upload a leaf photo"}
              onClick={() => !file && inputRef.current?.click()}
              onKeyDown={(e) => {
                if (!file && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pick(e.dataTransfer.files?.[0]);
              }}
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08671E] focus-visible:ring-offset-2 ${
                file
                  ? "border border-[#0F1F14]/15 bg-[#000C06]"
                  : dragging
                    ? "cursor-pointer border-2 border-dashed border-[#08671E] bg-[#E3F6DC]"
                    : "cursor-pointer border-2 border-dashed border-[#B9C7BD] bg-[#FAF8ED] hover:border-[#08671E]"
              }`}
            >
              {previewUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="Your uploaded leaf"
                    className="h-full w-full object-cover"
                  />
                  {loading && (
                    <div
                      className="absolute inset-0 bg-[#000C06]/40"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="kl-scanline absolute inset-x-0 h-0.5 bg-[#AEF058] shadow-[0_0_24px_6px_rgba(174,240,88,.55)]" />
                      <p className="font-data absolute bottom-4 left-4 rounded-full bg-[#000C06]/80 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#AEF058]">
                        Reading the leaf…
                      </p>
                    </div>
                  )}
                  <Corners />
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[#08671E] text-white">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 15V4M6.5 8.5L11 4l4.5 4.5M4 15v2.5A1.5 1.5 0 005.5 19h11a1.5 1.5 0 001.5-1.5V15" />
                    </svg>
                  </span>
                  <p className="font-display text-2xl text-[#0F1F14]">
                    Drop a leaf photo here
                  </p>
                  <p className="text-sm text-[#4A5A4F]">
                    or{" "}
                    <span className="font-semibold text-[#08671E] underline underline-offset-4">
                      browse files
                    </span>{" "}
                    · JPG, PNG or WEBP, up to 5 MB
                  </p>
                </div>
              )}
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              tabIndex={-1}
              onChange={(e) => {
                pick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            {file ? (
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="font-data truncate text-xs text-[#4A5A4F]">
                  {file.name}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={loading}
                    className="rounded-full px-4 py-2 text-sm font-semibold text-[#08671E] transition-colors hover:bg-[#E3F6DC] disabled:opacity-50"
                  >
                    Choose another
                  </button>
                  {!result && (
                    <button
                      type="button"
                      onClick={analyse}
                      disabled={loading}
                      className="rounded-full bg-[#08671E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0A7A25] disabled:opacity-60"
                    >
                      {loading ? "Analysing…" : "Analyse leaf"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <ul className="font-data mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-wider text-[#4A5A4F]">
                {TIPS.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[#0F1F14]/15 px-3 py-1"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-[#9B1C1C]/20 bg-[#FDE8E8] px-4 py-3 text-sm text-[#9B1C1C]"
              >
                {error}
              </p>
            )}
          </div>

          <ResultCard result={result} loading={loading} />
        </div>
      </div>
    </section>
  );
}

function Corners() {
  const c = "absolute h-5 w-5 border-[#AEF058]";
  return (
    <>
      <span aria-hidden className={`${c} left-3 top-3 border-l-2 border-t-2`} />
      <span
        aria-hidden
        className={`${c} right-3 top-3 border-r-2 border-t-2`}
      />
      <span
        aria-hidden
        className={`${c} bottom-3 left-3 border-b-2 border-l-2`}
      />
      <span
        aria-hidden
        className={`${c} bottom-3 right-3 border-b-2 border-r-2`}
      />
    </>
  );
}

function ResultCard({
  result,
  loading,
}: {
  result: Scan | null;
  loading: boolean;
}) {
  const shell =
    "flex min-h-[22rem] flex-col rounded-2xl border border-[#0F1F14]/10 bg-[#FAF8ED] p-8 shadow-[0_24px_48px_-28px_rgba(15,31,20,.25)]";

  if (loading) {
    return (
      <div className={shell} role="status" aria-live="polite">
        <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
          Analysing
        </p>
        <div className="mt-6 animate-pulse space-y-4">
          <div className="h-8 w-2/3 rounded bg-[#0F1F14]/10" />
          <div className="h-3 w-full rounded bg-[#0F1F14]/10" />
          <div className="h-3 w-5/6 rounded bg-[#0F1F14]/10" />
          <div className="h-3 w-4/6 rounded bg-[#0F1F14]/10" />
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div
        className={`${shell} items-center justify-center border-dashed text-center`}
      >
        <p className="font-display text-2xl text-[#0F1F14]">
          Your diagnosis will appear here
        </p>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#4A5A4F]">
          Upload a photo and you’ll see the plant, the detected condition and
          how confident the model is.
        </p>
      </div>
    );
  }

  const status = statusOf(result);
  const pct = Math.round(result.confidence * 100);
  const alternatives = result.top_predictions.slice(1);

  return (
    <div className={shell}>
      <StatusBadge scan={result} />
      <p className="font-data mt-6 text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
        {result.plant ?? "Plant"}
      </p>
      <h3 className="font-display mt-1 text-4xl leading-tight text-[#0F1F14]">
        {result.disease}
      </h3>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <span className="font-data text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
            Model confidence
          </span>
          <span
            className="font-data text-lg font-medium"
            style={{ color: status.fg }}
          >
            {pct}%
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#0F1F14]/10"
          role="progressbar"
          aria-label="Model confidence"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-[width] duration-700"
            style={{ width: `${pct}%`, background: status.fg }}
          />
        </div>
      </div>

      {result.low_confidence && (
        <p className="mt-5 rounded-xl bg-[#FFF0CC] px-4 py-3 text-sm leading-relaxed text-[#6B4300]">
          We’re not sure about this one. Try a clearer, closer photo of the
          affected area.
        </p>
      )}

      {alternatives.length > 0 && (
        <div className="mt-6">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#4A5A4F]">
            Other possibilities
          </p>
          <ul className="mt-2 divide-y divide-[#0F1F14]/10">
            {alternatives.map((a) => (
              <li
                key={a.label}
                className="flex items-center justify-between py-2 text-sm text-[#4A5A4F]"
              >
                <span>{pretty(a.label)}</span>
                <span className="font-data text-xs">
                  {Math.round(a.confidence * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto pt-8">
        <a
          href="#assistant"
          className="inline-flex items-center gap-2 rounded-full bg-[#08671E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A7A25]"
        >
          Ask the assistant <span aria-hidden>→</span>
        </a>
        <p className="mt-4 text-xs leading-relaxed text-[#4A5A4F]">
          AI-generated guidance. For severe cases, consult a local agricultural
          expert.
        </p>
      </div>
    </div>
  );
}
