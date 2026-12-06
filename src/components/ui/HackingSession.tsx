import Image from "next/image";
import type { CSSProperties } from "react";
import { SessionSounds } from "@/components/ui/SoundEffects";
import type { Dictionary } from "@/i18n";

const FIRST_LINE = 1.2; // seconds before the first log line appears
const STEP = 0.55; // seconds between lines

// Coordinates in the 524×320 world-map image. Home is Phnom Penh; targets are illustrative.
const HOME = { x: 442, y: 162, label: "PNH" };
const NODES = [
  { x: 96, y: 104, label: "SFO" },
  { x: 266, y: 84, label: "FRA" },
  { x: 488, y: 104, label: "TYO" },
  { x: 186, y: 222, label: "GRU" },
  { x: 302, y: 236, label: "JNB" },
  { x: 482, y: 244, label: "SYD" },
];
// Faint mesh between targets, so it reads as a network rather than a star.
const MESH: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [4, 5], [2, 5]];

/** A curved link that bows away from the straight line, like a flight path. */
function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.22 - 10;
  return `M${a.x} ${a.y}Q${mx.toFixed(1)} ${my.toFixed(1)} ${b.x} ${b.y}`;
}

function NetworkMap() {
  return (
    <div aria-hidden className="relative aspect-[2.2/1] w-full self-center overflow-hidden rounded-lg border border-neon/10 bg-neon/[0.02]">
      <Image src="/images/art/world-map.webp" alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover opacity-35" />
      <svg viewBox="0 0 524 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <g stroke="#00ff88" fill="none">
          {MESH.map(([a, b]) => (
            <path key={`${a}-${b}`} d={arc(NODES[a]!, NODES[b]!)} strokeOpacity=".14" strokeWidth="1" strokeDasharray="2 4" />
          ))}
          {NODES.map((n, i) => (
            <g key={n.label} className="net-link" style={{ "--d": `${FIRST_LINE + i * STEP}s` } as CSSProperties}>
              <path d={arc(HOME, n)} strokeOpacity=".35" strokeWidth="1.2" />
              <path d={arc(HOME, n)} pathLength={100} strokeWidth="2.4" strokeLinecap="round" className="net-packet" style={{ animationDelay: `${i * 0.45}s` }} />
            </g>
          ))}
        </g>

        {NODES.map((n, i) => (
          <g key={n.label} className="net-node" style={{ "--d": `${FIRST_LINE + i * STEP}s` } as CSSProperties}>
            <circle cx={n.x} cy={n.y} r="9" fill="#00ff88" fillOpacity=".12" />
            <circle cx={n.x} cy={n.y} r="3.2" fill="#00ff88" />
            <text x={n.x} y={n.y - 12} textAnchor="middle" fill="#8a9c90" fontSize="13" fontFamily="var(--font-mono)">{n.label}</text>
          </g>
        ))}

        <circle cx={HOME.x} cy={HOME.y} r="7" fill="none" stroke="#00f0ff" strokeWidth="1.5" className="net-home-ring" />
        <circle cx={HOME.x} cy={HOME.y} r="4.5" fill="#00f0ff" />
        <text x={HOME.x} y={HOME.y + 24} textAnchor="middle" fill="#00f0ff" fontSize="14" fontWeight="600" fontFamily="var(--font-mono)">{HOME.label}</text>
      </svg>
    </div>
  );
}

/** A staged animation, labelled as a simulation. Addresses are from the documentation range (RFC 5737). */
export type SessionStat = { id: string; label: string; value: number };

export function HackingSession({ t, stats }: { t: Dictionary["hero"]; stats: SessionStat[] }) {
  const s = t.session;
  const last = s.lines.length - 1;
  return (
    <div className="glass-card flex h-full flex-col px-5 py-4 font-mono text-xs">
      <SessionSounds lines={s.lines.length} />
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-ink">
          <span aria-hidden className="ping size-2 rounded-full bg-neon" />
          {s.title}
        </p>
        <span className="rounded-full border border-cyan/40 px-2 py-0.5 text-[0.625rem] tracking-widest text-cyan">{s.tag}</span>
      </div>

      <div className="mt-3 grid flex-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)_16rem]">
        <div className="flex min-w-0 flex-col justify-center">
          <ul className="space-y-1">
            {s.lines.map((line, i) => (
              <li key={line} className="line-in flex gap-2.5 leading-relaxed" style={{ animationDelay: `${FIRST_LINE + i * STEP}s` }}>
                <span aria-hidden className={i === last ? "text-neon" : "text-neon/45"}>{i === last ? "✓" : "›"}</span>
                <span className={i === last ? "text-neon" : "text-dim"}>{line}</span>
              </li>
            ))}
          </ul>
          {/* Fills as the log lines arrive. */}
          <div aria-hidden className="mt-3 h-0.5 overflow-hidden rounded-full bg-neon/10">
            <div className="session-progress h-full rounded-full bg-neon" style={{ "--start": `${FIRST_LINE}s`, "--len": `${STEP * last}s` } as CSSProperties} />
          </div>
        </div>
        <NetworkMap />
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-2 xl:col-span-1 xl:grid-cols-2">
          {stats.map((st, i) => (
            <li key={st.id}>
              <a href={`#${st.id}`} data-sound="data" data-sound-click="scan" className="stat-tile group flex h-full flex-col justify-center rounded-lg border border-neon/10 bg-neon/[0.03] px-3 py-3 transition-colors hover:border-neon/50 hover:bg-neon/[0.07]">
                <span className="stat-count font-display text-2xl font-bold leading-none text-neon [text-shadow:0_0_14px_rgba(0,255,136,.45)]" style={{ "--n": st.value, "--d": `${FIRST_LINE + i * 0.2}s` } as CSSProperties}>
                  <span className="sr-only">{st.value}</span>
                </span>
                <span className="mt-1.5 text-[0.625rem] uppercase leading-tight tracking-wide break-words text-dim group-hover:text-ink">{st.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
