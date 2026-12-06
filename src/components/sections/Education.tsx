import { CalendarDays, ChevronRight, GraduationCap } from "lucide-react";
import { GlowingCard } from "@/components/ui/GlowingCard";
import { OrgLogo } from "@/components/ui/OrgLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { education } from "@/data/education";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types";
import { Section } from "./Section";

// data/education.ts lists the most recent first; the roadmap reads left to right, oldest first.
const steps = [...education].reverse();

/**
 * Horizontal roadmap: a glowing line with one node per school, a packet of light travelling along it,
 * and a card hanging under each node. On narrow screens the row scrolls sideways with snap points.
 */
export function Education({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <Section
      id="education" art="education" layout="top"
      heading={<SectionHeading id="education" index="05" label={dict.education.label} heading={dict.education.heading} />}
    >
      {/* Phones: the road scrolls sideways; a small cue says so. */}
      <p aria-hidden className="mt-8 flex items-center justify-end gap-1 font-mono text-xs tracking-widest text-neon/70 md:hidden">
        <span className="h-px w-8 bg-neon/40" />
        <ChevronRight size={14} className="animate-pulse" />
        <ChevronRight size={14} className="-ml-2.5 animate-pulse" />
      </p>
      <div className="roadmap-scroll -mx-5 mt-3 md:mt-10 overflow-x-auto px-5 pb-4 md:mx-0 md:overflow-visible md:px-0">
        <ol className="relative grid min-w-max auto-cols-[17rem] grid-flow-col gap-5 md:min-w-0 md:auto-cols-auto md:grid-flow-row md:grid-cols-4">
          {/* The road: runs through the centre of the nodes, with a packet travelling along it. */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-7 h-px bg-linear-to-r from-neon/10 via-neon/70 to-neon shadow-[0_0_10px_#00ff88]">
            <span className="roadmap-packet" />
            <ChevronRight size={18} className="absolute -right-2 -top-[9px] text-neon" />
          </span>

          {steps.map((entry, i) => {
            const tools = entry.points.filter((p) => entry.skills.includes(p.en));
            const notes = entry.points.filter((p) => !entry.skills.includes(p.en));
            return (
              <li key={entry.id} className="relative flex snap-start flex-col">
                <div className="relative z-10 flex items-center gap-3">
                  {entry.logo ? (
                    <OrgLogo src={entry.logo} className="size-14 rounded-full p-1.5 ring-4 ring-bg shadow-[0_0_22px_rgba(0,255,136,.4)]" />
                  ) : (
                    <span className="grid size-14 place-items-center rounded-full border border-neon bg-bg text-neon ring-4 ring-bg"><GraduationCap size={22} aria-hidden /></span>
                  )}
                  <span aria-hidden className="rounded-full border border-neon/40 bg-bg px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-widest text-neon">
                    STEP 0{i + 1}
                  </span>
                </div>
                {/* Connector from the node down to its card */}
                <span aria-hidden className="ml-7 h-6 w-px bg-linear-to-b from-neon to-neon/20" />

                <Reveal delay={i * 0.08} className="flex-1">
                  <GlowingCard className="roadmap-card h-full p-5">
                    <h3 className="text-lg font-semibold leading-snug">{entry.org}</h3>
                    <p className="mt-1 font-medium text-neon">{entry.title[lang]}</p>

                    {entry.period && (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/5 px-3 py-1 font-mono text-[0.6875rem] text-[#b9cbc0]">
                        <CalendarDays size={12} aria-hidden className="text-neon" />
                        {entry.period[lang]}
                      </p>
                    )}

                    {notes.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-sm text-[#b9cbc0]">
                        {notes.map((point) => (
                          <li key={point.en} className="flex gap-2">
                            <ChevronRight size={14} aria-hidden className="mt-0.5 shrink-0 text-neon" />
                            {point[lang]}
                          </li>
                        ))}
                      </ul>
                    )}

                    {tools.length > 0 && (
                      <ul className="mt-4 grid grid-cols-3 gap-1.5">
                        {tools.map((point) => (
                          <li key={point.en} title={point[lang]} className="grid place-items-center gap-1 rounded-md border border-line bg-bg/60 px-1 py-2 text-center">
                            <ToolIcon name={point.en} className="size-5" />
                            <span className="w-full truncate font-mono text-[0.5625rem] text-ink">{point[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </GlowingCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
