"use client";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { BrainCircuit, ShieldHalf, Swords, type LucideIcon } from "lucide-react";
import { FocusArt } from "@/components/ui/FocusArt";
import { focusAreas } from "@/data/focus";
import { cn } from "@/lib/utils";
import type { FocusArea, Locale } from "@/types";

/** Each discipline gets its team colour, icon and a short code tag (decorative, so not translated). */
const look: Record<FocusArea["id"], { accent: string; icon: LucideIcon; code: string }> = {
  offensive: { accent: "#ff4d6d", icon: Swords, code: "RED TEAM" },
  defensive: { accent: "#00f0ff", icon: ShieldHalf, code: "BLUE TEAM" },
  ai: { accent: "#00ff88", icon: BrainCircuit, code: "AI OPS" },
};

/** One panel with a tab per discipline: the tabs swap the title, topics and drawing. Arrow keys move between tabs. */
export function FocusTabs({ lang, badge }: { lang: Locale; badge: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const area = focusAreas[active]!;
  const { accent, icon: Icon, code } = look[area.id];

  const onKey = (e: KeyboardEvent) => {
    const n = focusAreas.length;
    const next = e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active - 1 + n) % n
      : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div style={{ "--accent": accent } as CSSProperties}>
      {/* Tabs */}
      <div role="tablist" aria-label={badge} onKeyDown={onKey} className="grid grid-cols-3 gap-2">
        {focusAreas.map((a, i) => {
          const l = look[a.id];
          const on = i === active;
          return (
            <button
              key={a.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button" role="tab" id={`focus-tab-${a.id}`} aria-controls="focus-panel" aria-selected={on} tabIndex={on ? 0 : -1}
              data-sound-click="scan"
              onClick={() => setActive(i)}
              style={{ "--tab": l.accent } as CSSProperties}
              className={cn(
                "focus-tab group flex items-center justify-center gap-2 rounded-t-lg border border-b-0 px-2 py-3 font-mono text-[0.6875rem] tracking-[0.14em] transition-colors sm:justify-start sm:px-4 sm:text-xs",
                on ? "border-(--tab)/60 bg-(--tab)/10 text-(--tab)" : "border-line bg-bg/40 text-dim hover:text-ink",
              )}
            >
              <l.icon size={16} aria-hidden className="shrink-0" />
              <span className="hidden sm:inline">{l.code}</span>
              <span className="sm:hidden">{l.code.split(" ")[0]}</span>
              <span className="sr-only">: {a.title[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        role="tabpanel" id="focus-panel" aria-labelledby={`focus-tab-${area.id}`}
        className="focus-panel relative overflow-hidden rounded-b-lg rounded-tr-lg border border-(--accent)/50 shadow-[0_0_40px_-12px_var(--accent)] transition-[border-color,box-shadow] duration-500"
      >
        <div key={area.id} className="focus-swap grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="relative p-6 md:p-8">
            <span aria-hidden className="pointer-events-none absolute right-6 top-4 font-display text-7xl font-bold text-white/[0.04]">0{active + 1}</span>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-(--accent)">
              <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-(--accent) shadow-[0_0_8px_var(--accent)]" />
              {badge}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-(--accent)/50 bg-(--accent)/10 text-(--accent) shadow-[0_0_18px_-4px_var(--accent)]">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="text-2xl font-semibold md:text-3xl">{area.title[lang]}</h3>
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {area.points.map((p, j) => (
                <li key={p.en} className="focus-row flex items-center gap-3 rounded-md border border-line bg-bg/40 px-3 py-2.5 text-sm text-[#c3d4ca]">
                  <span aria-hidden className="font-mono text-xs text-(--accent)">{String(j + 1).padStart(2, "0")}</span>
                  {p[lang]}
                </li>
              ))}
            </ul>
          </div>

          <div className="focus-art relative grid min-h-44 place-items-center overflow-hidden border-t border-line px-6 py-6 md:border-l md:border-t-0">
            <div className="w-full max-w-sm"><FocusArt id={area.id} /></div>
            <span aria-hidden className="focus-scan" />
            <span aria-hidden className="absolute bottom-3 right-3 rounded border border-(--accent)/40 bg-bg/80 px-2 py-0.5 font-mono text-[0.625rem] tracking-widest text-(--accent)">{code}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
