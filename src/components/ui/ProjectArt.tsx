import type { ProjectArtName } from "@/types";

/* Original schematic drawings. They show the idea of each project, not its interface. */

const mono = { fontFamily: "var(--font-mono)", fontSize: 11 } as const;

function Recon() {
  const nodes: [number, number, boolean][] = [[320, 150, true], [210, 92, false], [432, 88, true], [172, 198, false], [470, 196, false], [262, 222, true], [392, 232, false], [322, 62, false]];
  const edges: [number, number][] = [[0, 1], [0, 2], [0, 5], [0, 6], [1, 3], [2, 4], [1, 7], [2, 7], [5, 3], [6, 4]];
  return (
    <>
      {[46, 92, 140].map((r) => <circle key={r} cx="320" cy="150" r={r} fill="none" stroke="#174b34" strokeDasharray="2 5" />)}
      <path d="M320 150 L452 103 A140 140 0 0 0 396 32 Z" fill="#00ff88" opacity=".09" />
      {edges.map(([a, b]) => {
        const from = nodes[a]!;
        const to = nodes[b]!;
        return <path key={`${a}-${b}`} d={`M${from[0]} ${from[1]}L${to[0]} ${to[1]}`} stroke="#00cc66" opacity=".5" />;
      })}
      {nodes.map(([x, y, hot]) => <rect key={`${x}${y}`} x={x - 6} y={y - 6} width="12" height="12" fill={hot ? "#00ff88" : "#050807"} stroke="#00ff88" />)}
      <path d="M302 140v-8h8M338 160v8h-8" fill="none" stroke="#00f0ff" />
      {["PLAN", "APPROVE", "EXECUTE", "REPORT"].map((step, i) => (
        <g key={step}>
          <rect x={74 + i * 126} y="306" width="112" height="28" fill={i < 2 ? "#174b34" : "none"} stroke="#174b34" />
          <text x={130 + i * 126} y="324" textAnchor="middle" fill={i < 2 ? "#e8f5ed" : "#8a9c90"} {...mono}>{step}</text>
        </g>
      ))}
    </>
  );
}

function Scanner() {
  const cells = [];
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 18; col++) {
      const n = (row * 37 + col * 91 + row * col * 13) % 256;
      const hot = row === 5 && col > 6 && col < 12;
      cells.push(
        <text key={`${row}-${col}`} x={84 + col * 28} y={62 + row * 24} fill={hot ? "#ff4d6d" : row < 5 ? "#00cc66" : "#2a5f47"} {...mono}>
          {n.toString(16).padStart(2, "0")}
        </text>,
      );
    }
  }
  return (
    <>
      {cells}
      <path d="M60 189h520" stroke="#00ff88" />
      <path d="M60 36h520v153H60z" fill="#00ff88" opacity=".05" />
      <path d="M272 164h-8v30h8M412 164h8v30h-8" fill="none" stroke="#ff4d6d" />
    </>
  );
}

function Classroom() {
  const seats = [];
  for (let row = 0; row < 4; row++) {
    const count = 5 + row;
    for (let i = 0; i < count; i++) {
      const angle = Math.PI * (0.18 + (0.64 * i) / (count - 1));
      const r = 108 + row * 52;
      const x = Math.round(320 - Math.cos(angle) * r * 1.15);
      const y = Math.round(34 + Math.sin(angle) * r);
      seats.push({ x, y, on: (row * 3 + i * 2) % 5 < 2 });
    }
  }
  return (
    <>
      {seats.filter((s) => s.on).map((s) => <path key={`l${s.x}-${s.y}`} d={`M320 52L${s.x} ${s.y}`} stroke="#00cc66" opacity=".32" />)}
      <rect x="250" y="32" width="140" height="28" fill="#174b34" stroke="#00ff88" />
      {seats.map((s) => <rect key={`${s.x}-${s.y}`} x={s.x - 13} y={s.y - 8} width="26" height="16" fill={s.on ? "#00ff88" : "#0a100d"} stroke={s.on ? "#00ff88" : "#2a6b4c"} />)}
    </>
  );
}

function Booking() {
  const tables = [
    { x: 118, y: 84, w: 68, h: 42, seats: 2, active: true },
    { x: 226, y: 84, w: 86, h: 42, seats: 4, active: false },
    { x: 352, y: 84, w: 86, h: 42, seats: 4, active: true },
    { x: 478, y: 84, w: 68, h: 42, seats: 2, active: false },
    { x: 118, y: 170, w: 96, h: 48, seats: 6, active: true },
    { x: 254, y: 170, w: 132, h: 48, seats: 8, active: false },
    { x: 426, y: 170, w: 120, h: 48, seats: 6, active: true },
  ];
  return (
    <>
      <rect x="64" y="42" width="512" height="214" fill="none" stroke="#174b34" strokeDasharray="3 5" />
      {tables.map((t) => (
        <g key={`${t.x}-${t.y}`}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={t.active ? "#174b34" : "#050807"} stroke={t.active ? "#00ff88" : "#2a6b4c"} />
          <text x={t.x + t.w / 2} y={t.y + t.h / 2 + 4} textAnchor="middle" fill={t.active ? "#e8f5ed" : "#8a9c90"} {...mono}>
            {`${t.seats}P`}
          </text>
        </g>
      ))}
      {["SEARCH", "SLOT", "LOCK", "CONFIRM"].map((step, i) => (
        <g key={step}>
          <rect x={74 + i * 126} y="294" width="112" height="28" fill={i === 2 ? "#174b34" : "none"} stroke={i === 2 ? "#00f0ff" : "#174b34"} />
          <text x={130 + i * 126} y="312" textAnchor="middle" fill={i === 2 ? "#e8f5ed" : "#8a9c90"} {...mono}>{step}</text>
        </g>
      ))}
    </>
  );
}

function Resort() {
  const villas = [
    { x: 96, y: 74, w: 120, h: 66, label: "ISLAND", active: true },
    { x: 260, y: 74, w: 120, h: 66, label: "RIVER", active: false },
    { x: 424, y: 74, w: 120, h: 66, label: "HERITAGE", active: true },
    { x: 96, y: 164, w: 120, h: 66, label: "JUNGLE", active: false },
    { x: 260, y: 164, w: 120, h: 66, label: "VILLA", active: true },
    { x: 424, y: 164, w: 120, h: 66, label: "HIGHLAND", active: false },
  ];
  return (
    <>
      <rect x="64" y="42" width="512" height="214" fill="none" stroke="#174b34" strokeDasharray="3 5" />
      {villas.map((v) => (
        <g key={v.label}>
          <rect x={v.x} y={v.y} width={v.w} height={v.h} fill={v.active ? "#174b34" : "#050807"} stroke={v.active ? "#00ff88" : "#2a6b4c"} />
          <path d={`M${v.x + 12} ${v.y + 20}h${v.w - 24}`} stroke={v.active ? "#00f0ff" : "#174b34"} opacity=".7" />
          <text x={v.x + v.w / 2} y={v.y + 44} textAnchor="middle" fill={v.active ? "#e8f5ed" : "#8a9c90"} {...mono}>{v.label}</text>
        </g>
      ))}
      {["SEARCH", "FILTER", "DETAILS", "RESERVE"].map((step, i) => (
        <g key={step}>
          <rect x={74 + i * 126} y="294" width="112" height="28" fill={i === 1 ? "#174b34" : "none"} stroke={i === 1 ? "#00f0ff" : "#174b34"} />
          <text x={130 + i * 126} y="312" textAnchor="middle" fill={i === 1 ? "#e8f5ed" : "#8a9c90"} {...mono}>{step}</text>
        </g>
      ))}
    </>
  );
}

function Career() {
  const stages = ["DISCOVER", "PREPARE", "APPLY", "TRACK", "HIRED"];
  return (
    <>
      <path d="M96 164h448" stroke="#174b34" strokeWidth="2" />
      {stages.map((label, i) => {
        const cx = 104 + i * 108;
        const active = i <= 2;
        return (
          <g key={label}>
            <circle cx={cx} cy="164" r="24" fill={active ? "#174b34" : "#050807"} stroke={i === 2 ? "#00f0ff" : active ? "#00ff88" : "#2a6b4c"} />
            <text x={cx} y="168" textAnchor="middle" fill={active ? "#e8f5ed" : "#8a9c90"} {...mono}>{`0${i + 1}`}</text>
            <text x={cx} y="212" textAnchor="middle" fill={active ? "#00ff88" : "#8a9c90"} {...mono}>{label}</text>
          </g>
        );
      })}
      {[84, 210, 336, 462].map((x, i) => (
        <g key={x}>
          <rect x={x} y="64" width="96" height="40" fill={i % 2 === 0 ? "#0a100d" : "#174b34"} stroke={i === 0 ? "#00f0ff" : "#2a6b4c"} />
          <path d={`M${x + 14} 80h46M${x + 14} 92h64`} stroke={i % 2 === 0 ? "#2a6b4c" : "#00cc66"} />
        </g>
      ))}
      <rect x="148" y="264" width="344" height="42" fill="#050807" stroke="#174b34" strokeDasharray="3 4" />
      <text x="320" y="289" textAnchor="middle" fill="#8a9c90" {...mono}>CV · TELEGRAM HR · ANALYTICS · VERIFIED</text>
    </>
  );
}

function Wedding() {
  return (
    <>
      <rect x="176" y="34" width="288" height="232" fill="#050807" stroke="#00ff88" />
      <rect x="190" y="48" width="260" height="204" fill="none" stroke="#174b34" strokeDasharray="4 4" />
      <path d="M176 58h24v-24M464 58h-24v-24M176 242h24v24M464 242h-24v24" fill="none" stroke="#00f0ff" />
      <polygon points="320,76 340,96 320,116 300,96" fill="#174b34" stroke="#00ff88" />
      <text x="320" y="146" textAnchor="middle" fill="#e8f5ed" {...mono}>/w/&#123;slug&#125;</text>
      <path d="M236 164h168M256 182h128" stroke="#2a6b4c" />
      <rect x="244" y="200" width="152" height="32" fill="#174b34" stroke="#00cc66" />
      <text x="320" y="220" textAnchor="middle" fill="#e8f5ed" {...mono}>RSVP · QR TOKEN</text>
      {["LUXURY", "KHMER", "MINIMAL"].map((tpl, i) => (
        <g key={tpl}>
          <rect x={112 + i * 144} y="296" width="128" height="28" fill={i === 1 ? "#174b34" : "none"} stroke={i === 1 ? "#00f0ff" : "#174b34"} />
          <text x={176 + i * 144} y="314" textAnchor="middle" fill={i === 1 ? "#e8f5ed" : "#8a9c90"} {...mono}>{tpl}</text>
        </g>
      ))}
    </>
  );
}

function Translator() {
  const bars = [22, 38, 16, 48, 30, 56, 28, 42, 18, 52, 36, 44, 24, 58, 32, 46, 20, 40, 26, 50, 34, 42, 18, 30];
  return (
    <>
      <rect x="64" y="42" width="512" height="92" fill="#050807" stroke="#174b34" />
      {bars.map((h, i) => (
        <rect key={i} x={84 + i * 20} y={88 - h / 2} width="10" height={h} fill={i > 7 && i < 16 ? "#00ff88" : "#2a6b4c"} opacity={i > 7 && i < 16 ? ".9" : ".7"} />
      ))}
      <rect x="64" y="156" width="512" height="36" fill="#0a100d" stroke="#2a6b4c" />
      <text x="80" y="178" fill="#8a9c90" {...mono}>ZH</text>
      <rect x="116" y="164" width="144" height="20" fill="#174b34" stroke="#2a6b4c" />
      <rect x="276" y="164" width="192" height="20" fill="#174b34" stroke="#2a6b4c" />
      <rect x="484" y="164" width="76" height="20" fill="#174b34" stroke="#2a6b4c" />
      <rect x="64" y="206" width="512" height="36" fill="#0a100d" stroke="#00ff88" />
      <text x="80" y="228" fill="#00ff88" {...mono}>KM</text>
      <rect x="116" y="214" width="160" height="20" fill="#174b34" stroke="#00ff88" />
      <rect x="292" y="214" width="180" height="20" fill="#174b34" stroke="#00f0ff" />
      <rect x="488" y="214" width="72" height="20" fill="#174b34" stroke="#00ff88" />
      {["ASR", "OCR", "LLM", "DUB/BURN"].map((step, i) => (
        <g key={step}>
          <rect x={74 + i * 126} y="294" width="112" height="28" fill={i === 2 ? "#174b34" : "none"} stroke={i === 2 ? "#00f0ff" : "#174b34"} />
          <text x={130 + i * 126} y="312" textAnchor="middle" fill={i === 2 ? "#e8f5ed" : "#8a9c90"} {...mono}>{step}</text>
        </g>
      ))}
    </>
  );
}

function Korean() {
  const cards = [
    { x: 90, y: 66, top: "ㄱ + ㅏ", bot: "ga", active: true },
    { x: 244, y: 66, top: "ㅎ + ㅏ + ㄴ", bot: "han", active: false },
    { x: 398, y: 66, top: "ㄱ + ㅜ + ㄱ", bot: "guk", active: true },
  ];
  return (
    <>
      {cards.map((c) => (
        <g key={c.bot}>
          <rect x={c.x} y={c.y} width="152" height="118" fill={c.active ? "#174b34" : "#050807"} stroke={c.active ? "#00ff88" : "#2a6b4c"} />
          <text x={c.x + 76} y={c.y + 52} textAnchor="middle" fill="#e8f5ed" style={{ fontFamily: "var(--font-mono)", fontSize: 18 }}>{c.top}</text>
          <path d={`M${c.x + 28} ${c.y + 74}h96`} stroke={c.active ? "#00f0ff" : "#174b34"} />
          <text x={c.x + 76} y={c.y + 98} textAnchor="middle" fill={c.active ? "#00ff88" : "#8a9c90"} {...mono}>{c.bot.toUpperCase()}</text>
        </g>
      ))}
      <rect x="90" y="212" width="460" height="44" fill="#050807" stroke="#174b34" />
      <text x="320" y="238" textAnchor="middle" fill="#00f0ff" {...mono}>SM-2 SRS · TTS · GEMINI AI TUTOR</text>
      {["HANGUL", "VOCAB", "TOPIK", "SPEAKING"].map((step, i) => (
        <g key={step}>
          <rect x={74 + i * 126} y="294" width="112" height="28" fill={i === 2 ? "#174b34" : "none"} stroke={i === 2 ? "#00ff88" : "#174b34"} />
          <text x={130 + i * 126} y="312" textAnchor="middle" fill={i === 2 ? "#e8f5ed" : "#8a9c90"} {...mono}>{step}</text>
        </g>
      ))}
    </>
  );
}

const art = { recon: Recon, scanner: Scanner, classroom: Classroom, booking: Booking, resort: Resort, career: Career, wedding: Wedding, translator: Translator, korean: Korean };

export function ProjectArt({ name, label }: { name: ProjectArtName; label: string }) {
  const Art = art[name];
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" className="size-full">
      <Art />
    </svg>
  );
}
