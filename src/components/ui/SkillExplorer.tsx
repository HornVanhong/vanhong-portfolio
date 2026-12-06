"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Bot, Bug, MonitorSmartphone, Network, Server, Shield, Wrench } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Evidence } from "@/lib/evidence";
import { cn } from "@/lib/utils";

import { HexIcon } from "./HexIcon";
import { ToolIcon } from "./ToolIcon";

const icons: Record<string, ReactNode> = {
  cybersecurity: <Bug size={18} />,
  tools: <Wrench size={18} />,
  ai: <Bot size={18} />,
  frontend: <MonitorSmartphone size={18} />,
  backend: <Server size={18} />,
  infrastructure: <Network size={18} />,
};

interface Props {
  t: Dictionary["skills"];
  categories: { id: string; title: string; skills: { name: string; evidence: Evidence[] }[] }[];
}

export function SkillExplorer({ t, categories }: Props) {
  const [index, setIndex] = useState<number | null>(0);
  const [selected, setSelected] = useState<string | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingScroll = useRef(false);
  const reduceMotion = useReducedMotion();

  const choose = (next: number) => {
    pendingScroll.current = next !== index;
    setIndex(next === index ? null : next);
    setSelected(null);
  };

  // Once the panel has finished expanding, bring the chosen category and its
  // details into view if either sits outside the viewport (mostly on mobile).
  function revealOpened(panel: HTMLElement, i: number) {
    if (!pendingScroll.current) return;
    pendingScroll.current = false;
    const tab = tabs.current[i];
    if (!tab) return;
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = tab.getBoundingClientRect().top;
    const bottom = panel.getBoundingClientRect().bottom;
    if (top < header || bottom > window.innerHeight) {
      tab.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const current = tabs.current.findIndex((el) => el === document.activeElement);
    if (current === -1) return;
    const last = categories.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-6">
      {/* grid-flow-row-dense lets the full-width details panel sit directly under the
          selected category's row while the remaining categories backfill that row. */}
      <div role="group" aria-label={t.categories} onKeyDown={onKeyDown} className="grid grid-flow-row-dense gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c, i) => {
          const open = i === index;
          return (
            <Fragment key={c.id}>
              <button
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                id={`skill-tab-${c.id}`}
                aria-expanded={open}
                aria-controls={`skill-panel-${c.id}`}
                onClick={() => choose(i)}
                className={cn(
                  "flex min-h-16 items-center gap-3 rounded-lg border px-3 text-left font-display font-semibold transition-colors",
                  open ? "border-neon bg-neon/10 text-neon shadow-[0_0_20px_rgba(0,255,136,.15)]" : "border-line bg-bg/70 text-[#b9cbc0] hover:border-green",
                )}
              >
                <HexIcon solid={open}>{icons[c.id] ?? <Shield size={18} />}</HexIcon>
                {c.title}
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <m.div
                    key={`panel-${c.id}`}
                    className="col-span-full overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={(def) => {
                      if (def === "exit") return;
                      const el = document.getElementById(`skill-panel-${c.id}`);
                      if (el) revealOpened(el, i);
                    }}
                  >
                    <SkillPanel t={t} category={c} selected={selected} setSelected={setSelected} />
                  </m.div>
                )}
              </AnimatePresence>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

function SkillPanel({ t, category, selected, setSelected }: {
  t: Props["t"];
  category: Props["categories"][number];
  selected: string | null;
  setSelected: (name: string | null) => void;
}) {
  const skill = category.skills.find((s) => s.name === selected);
  const hasEvidence = category.skills.some((s) => s.evidence.length > 0);
  return (
    <div role="region" id={`skill-panel-${category.id}`} aria-labelledby={`skill-tab-${category.id}`} tabIndex={0} className="panel flex flex-col p-6 md:min-h-[19rem] md:p-9">
        <m.ul key={category.id} initial="hidden" animate="show" transition={{ staggerChildren: 0.04 }} className="flex flex-wrap gap-3">
          {category.skills.map(({ name, evidence }) => (
            <m.li key={name} className="reveal max-w-full" variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
              {evidence.length > 0 ? (
                <button
                  type="button"
                  aria-pressed={selected === name}
                  onClick={() => setSelected(selected === name ? null : name)}
                  className={cn("btn min-h-16 text-base", selected === name ? "border-neon bg-neon/10 text-neon" : "border-green/60")}
                >
                  <ToolIcon name={name} className="size-9" />
                  {name}
                  <span aria-hidden className="text-xs text-neon">{evidence.length}</span>
                  <span className="sr-only">, {evidence.length} {t.places}</span>
                </button>
              ) : (
                <span className="inline-flex min-h-16 items-center gap-2.5 rounded-[7px] border border-line bg-bg/60 px-4 py-2 font-display text-base font-medium text-[#c3d4ca]"><ToolIcon name={name} className="size-9" />{name}</span>
              )}
            </m.li>
          ))}
        </m.ul>
        <div aria-live="polite" className="mt-auto pt-9">
          {hasEvidence && <div className="border-t border-line pt-5">
            <p className="font-mono text-sm text-dim">{skill ? `${t.evidence}: ${skill.name}` : t.choose}</p>
            {skill && (
              <ul className="mt-2">
                {skill.evidence.map((e) => (
                  <li key={e.kind + e.label}>
                    <a href={e.href} className="group flex min-h-11 flex-wrap items-center gap-x-4">
                      <span className="w-24 shrink-0 font-mono text-xs text-neon">{t[e.kind]}</span>
                      <span className="underline decoration-moss underline-offset-4 group-hover:decoration-neon">{e.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>}
        </div>
    </div>
  );
}
