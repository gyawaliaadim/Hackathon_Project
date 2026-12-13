"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { API_BASE, askAssistant, type Scan } from "@/lib/api";
import LeafMark from "@/components/LeafMark";
import StatusBadge from "./StatusBadge";

type Msg = { role: "user" | "assistant"; content: string };

const OPENING = "Explain this condition and what I should do next.";
const FOLLOW_UPS = [
  "How do I prevent this from coming back?",
  "What are my organic treatment options?",
  "Can I save the nearby plants?",
];

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function Rich({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`u${blocks.length}`} className="my-2 list-disc space-y-1 pl-5">
        {bullets.map((b, i) => (
          <li key={i}>{renderInline(b)}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };
  text.split("\n").forEach((raw) => {
    const line = raw.trim();
    const bullet = line.match(/^[*-]\s+(.*)$/);
    if (bullet) return void bullets.push(bullet[1]);
    flush();
    if (!line) return;
    const heading = line.match(/^#{1,4}\s+(.*)$/);
    blocks.push(
      <p
        key={`p${blocks.length}`}
        className={heading ? "mt-3 font-semibold" : "mt-2 first:mt-0"}
      >
        {renderInline(heading ? heading[1] : line)}
      </p>,
    );
  });
  flush();
  return <>{blocks}</>;
}

export default function AssistantSection({ scan }: { scan: Scan | null }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const startedFor = useRef<string | null>(null);
  const lastQuestion = useRef("");
  const listRef = useRef<HTMLDivElement>(null);

  async function send(question: string, scanId: string, echo = true) {
    lastQuestion.current = question;
    if (echo) setMessages((m) => [...m, { role: "user", content: question }]);
    setLoading(true);
    setError(null);
    try {
      const answer = await askAssistant(scanId, question);
      if (startedFor.current !== scanId) return;
      setMessages((m) => [...m, { role: "assistant", content: answer }]);
    } catch (e) {
      if (startedFor.current !== scanId) return;
      setError(
        e instanceof Error
          ? e.message
          : "The assistant couldn’t reply. Please try again.",
      );
    } finally {
      if (startedFor.current === scanId) setLoading(false);
    }
  }

  useEffect(() => {
    if (!scan) {
      startedFor.current = null;
      setMessages([]);
      setError(null);
      setLoading(false);
      return;
    }
    if (startedFor.current === scan.scan_id) return;
    startedFor.current = scan.scan_id;
    setMessages([]);
    void send(OPENING, scan.scan_id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scan]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, error]);

  const canChip =
    !!scan &&
    !loading &&
    messages.length >= 2 &&
    messages[messages.length - 1].role === "assistant";

  return (
    <section
      id="assistant"
      className="scroll-mt-16 bg-[#FAF8ED] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#08671E]">
            Assistant
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-tight text-[#0F1F14] sm:text-5xl">
            From diagnosis to{" "}
            <span className="italic text-[#08671E]">
              a plan you can follow.
            </span>
          </h2>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="self-start overflow-hidden rounded-2xl bg-[#000C06] p-6 text-white">
            <p className="font-data text-[11px] uppercase tracking-[0.18em] text-[#B9C7BD]">
              Case file
            </p>
            {scan ? (
              <>
                <div className="mt-4 aspect-square overflow-hidden rounded-xl bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${API_BASE}/v1/items/${scan.scan_id}/image`}
                    alt="Scanned leaf"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-data mt-5 text-[11px] uppercase tracking-[0.18em] text-[#B9C7BD]">
                  {scan.plant ?? "Plant"}
                </p>
                <p className="font-display mt-1 text-3xl leading-tight">
                  {scan.disease}
                </p>
                <div className="mt-3">
                  <StatusBadge scan={scan} />
                </div>
                <p className="font-data mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#B9C7BD]">
                  Shared with the assistant:
                  <span className="text-[#AEF058]">
                    {" "}
                    plant · condition · {Math.round(scan.confidence * 100)}%
                    confidence
                  </span>
                </p>
              </>
            ) : (
              <div className="mt-4 grid aspect-square place-items-center rounded-xl border border-dashed border-white/20 p-6 text-center text-sm leading-relaxed text-[#B9C7BD]">
                No scan yet. Your leaf and diagnosis will be pinned here.
              </div>
            )}
          </aside>

          <div className="flex h-[36rem] flex-col overflow-hidden rounded-2xl border border-[#0F1F14]/10 bg-white shadow-[0_24px_48px_-28px_rgba(15,31,20,.25)]">
            <div className="flex items-center gap-3 border-b border-[#0F1F14]/10 px-5 py-3.5">
              <LeafMark size={24} />
              <div className="min-w-0">
                <p className="text-sm font-semibold">KhetiLens Assistant</p>
                <p className="font-data truncate text-[11px] text-[#4A5A4F]">
                  {scan
                    ? `Context: ${scan.plant ?? "Plant"} · ${scan.disease}`
                    : "Waiting for a scan"}
                </p>
              </div>
            </div>

            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
            >
              {!scan && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-2xl text-[#0F1F14]">
                    Scan a leaf to begin
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#4A5A4F]">
                    Once your diagnosis is ready, the assistant already knows
                    what’s wrong and starts from there.
                  </p>
                  <a
                    href="#scan"
                    className="mt-5 rounded-full bg-[#08671E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A7A25]"
                  >
                    Scan a leaf
                  </a>
                </div>
              )}

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#08671E] px-4 py-2.5 text-sm leading-relaxed text-white">
                      {m.content}
                    </p>
                  </div>
                ) : (
                  <div key={i} className="flex gap-2.5">
                    <span className="mt-0.5 shrink-0">
                      <LeafMark size={22} />
                    </span>
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#0F1F14]/10 bg-[#FAF8ED] px-4 py-3 text-sm leading-relaxed text-[#0F1F14]">
                      <Rich text={m.content} />
                    </div>
                  </div>
                ),
              )}

              {loading && (
                <div className="flex gap-2.5" aria-label="Assistant is typing">
                  <span className="mt-0.5 shrink-0">
                    <LeafMark size={22} />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-[#0F1F14]/10 bg-[#FAF8ED] px-4 py-3.5">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="kl-dot h-1.5 w-1.5 rounded-full bg-[#08671E]"
                        style={{ animationDelay: `${d * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {error && scan && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#9B1C1C]/20 bg-[#FDE8E8] px-4 py-3 text-sm text-[#9B1C1C]"
                >
                  {error}{" "}
                  <button
                    type="button"
                    onClick={() =>
                      send(lastQuestion.current, scan.scan_id, false)
                    }
                    className="font-semibold underline underline-offset-4"
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>

            {canChip && (
              <div className="flex flex-wrap gap-2 border-t border-[#0F1F14]/10 px-5 py-3">
                {FOLLOW_UPS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => scan && send(q, scan.scan_id)}
                    className="rounded-full border border-[#08671E]/30 px-3 py-1.5 text-xs font-medium text-[#08671E] transition-colors hover:bg-[#E3F6DC]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex items-center gap-2 border-t border-[#0F1F14]/10 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                const q = input.trim();
                if (!q || !scan || loading) return;
                setInput("");
                void send(q, scan.scan_id);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={!scan || loading}
                maxLength={1000}
                placeholder={
                  scan
                    ? "Ask about treatment, prevention, timing…"
                    : "Scan a leaf to start"
                }
                aria-label="Message the assistant"
                className="min-w-0 flex-1 rounded-full bg-[#FAF8ED] px-4 py-2.5 text-sm text-[#0F1F14] placeholder:text-[#4A5A4F]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08671E] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!scan || loading || !input.trim()}
                className="rounded-full bg-[#08671E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A7A25] disabled:opacity-40"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
