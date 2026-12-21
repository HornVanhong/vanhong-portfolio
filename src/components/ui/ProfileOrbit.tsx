import Image from "next/image";
import type { CSSProperties } from "react";
import { toolIcons } from "@/data/tools";
import { cn } from "@/lib/utils";

/**
 * Transparent WebP cutout of the profile portrait (hair-to-chest square crop).
 * The circle's own dark neon backdrop shows through. Used in the orbit, world HUD, and 3D avatar; profile.photo is the full portrait.
 */
const ORBIT_PHOTO = "/images/profle/VH_Profile_cutout_full.webp";
const HERO_PHOTO = "/images/profle/VH_Profile_hero_cutout.webp";

/** No Node.js mark ships in public/images/tools, so it is drawn inline. */
const NodeMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-full">
    <path d="M12 1.5 21.1 6.75v10.5L12 22.5l-9.1-5.25V6.75z" fill="#5fa04e" />
    <text x="12" y="15.6" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="ui-monospace,monospace" fill="#fff">JS</text>
  </svg>
);

// One ring keeps the centre free for a large photo; sixteen marks still have room between them.
const stack = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python", "Java", "Spring Boot",
  "PostgreSQL", "Docker", "Linux", "Kali Linux", "Git", "GitHub", "Burp Suite", "Wireshark",
];

function Ring({ names }: { names: string[] }) {
  return (
    <ul className="orbit-ring">
      {names.map((name, i) => {
        const src = toolIcons[name];
        return (
        <li key={name} className="orbit-slot" style={{ "--a": `${(360 / names.length) * i}deg` } as CSSProperties}>
          <span className="orbit-chip" title={name} data-sound="ping">
            {src ? (
              <Image src={src} alt={name} width={96} height={96} unoptimized className="size-full object-contain" />
            ) : (
              <span role="img" aria-label={name} className="block size-full"><NodeMark /></span>
            )}
          </span>
        </li>
        );
      })}
    </ul>
  );
}

/** Scanner ticks just outside the photo: every 5°, with a longer mark every 30°. */
const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180;
  const [r1, r2] = i % 6 === 0 ? [36.6, 38.2] : [37, 37.8];
  const p = (r: number) => `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  return `M${p(r1)}L${p(r2)}`;
}).join("");

const corner = "M2 12V2h10";

/** "hud": sweeping arc, tick ring and corner brackets. "radar": radar sweep, range rings and squircle chips. */
export type OrbitVariant = "hud" | "radar" | "orbit3d";

/** Two tilted elliptical orbits. Icons on the lower half pass in front of the photo, the upper half behind it. */
const tilted = [
  { tilt: -16, dur: "24s", dir: "normal", names: stack.slice(0, 8) },
  { tilt: 16, dur: "28s", dir: "reverse", names: stack.slice(8) },
] as const;
const CY = 62; // the orbits cross the chest/arms cleanly below the face
const arc = (front: boolean) => (front ? `M96 ${CY}A46 17 0 0 1 4 ${CY}` : `M4 ${CY}A46 17 0 0 1 96 ${CY}`);

function TiltArcs({ front }: { front: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={cn("absolute inset-0 size-full overflow-visible", front ? "z-[3]" : "z-[1]")}>
      {tilted.map(({ tilt }) => (
        <g key={tilt} transform={`rotate(${tilt} 50 ${CY})`} fill="none" stroke="#00ff88">
          <path d={arc(front)} strokeOpacity={front ? ".6" : ".25"} strokeWidth={front ? ".4" : ".3"} />
          {front && <path d={arc(front)} strokeOpacity=".9" strokeWidth=".6" strokeDasharray="0.5 6" className="orbit-flow" />}
        </g>
      ))}
    </svg>
  );
}

function TiltedRings() {
  return (
    <>
      {tilted.map(({ tilt, dur, dir, names }) => (
        <ul key={tilt} className="tilt-ring" style={{ "--tilt": `${tilt}deg`, "--dur": dur, "--dir": dir } as CSSProperties}>
          {names.map((name, i) => {
            const src = toolIcons[name];
            return (
              <li key={name} className="tilt-item" style={{ "--a": `${(360 / names.length) * i}deg` } as CSSProperties}>
                <span className="orbit-chip" title={name} data-sound="ping">
                  {src ? (
                    <Image src={src} alt={name} width={96} height={96} unoptimized className="size-full object-contain" />
                  ) : (
                    <span role="img" aria-label={name} className="block size-full"><NodeMark /></span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      ))}
    </>
  );
}

function HudBackdrop() {
  return (
    <>
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id="orbit-core">
            <stop offset="55%" stopColor="#00ff88" stopOpacity=".16" />
            <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#orbit-core)" />
        <g stroke="#00ff88" fill="none">
          <circle cx="50" cy="50" r="43" strokeOpacity=".2" strokeWidth=".25" />
          <circle cx="50" cy="50" r="43" strokeOpacity=".55" strokeWidth=".35" strokeDasharray="0.6 3.2" className="orbit-dash" />
          <path d={ticks} strokeOpacity=".4" strokeWidth=".3" className="orbit-ticks" />
          <g strokeOpacity=".7" strokeWidth=".5">
            <path d={corner} />
            <path d={corner} transform="rotate(90 50 50)" />
            <path d={corner} transform="rotate(180 50 50)" />
            <path d={corner} transform="rotate(270 50 50)" />
          </g>
        </g>
      </svg>
      <span aria-hidden className="photo-halo" />
    </>
  );
}

const blips = [
  { x: 14, y: 30, d: "0s" },
  { x: 84, y: 64, d: "1.3s" },
  { x: 62, y: 91, d: "2.6s" },
];

function RadarBackdrop() {
  return (
    <>
      <span aria-hidden className="radar-disc" />
      <span aria-hidden className="radar-sweep" />
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
        <g stroke="#00ff88" fill="none">
          <circle cx="50" cy="50" r="49" strokeOpacity=".35" strokeWidth=".3" />
          <circle cx="50" cy="50" r="43" strokeOpacity=".25" strokeWidth=".25" strokeDasharray="1 1.5" />
          <circle cx="50" cy="50" r="38" strokeOpacity=".2" strokeWidth=".25" />
          <path d="M1 50h14M85 50h14M50 1v14M50 85v14" strokeOpacity=".35" strokeWidth=".25" />
        </g>
        <g fill="#00ff88" fontFamily="var(--font-mono)" fontSize="2.3" opacity=".75">
          <text x="50" y="-1.2" textAnchor="middle">000</text>
          <text x="101.5" y="50.8">090</text>
          <text x="50" y="103.2" textAnchor="middle">180</text>
          <text x="-1.5" y="50.8" textAnchor="end">270</text>
          <text x="0" y="3">SCAN://VH</text>
          <text x="100" y="99" textAnchor="end">11.55°N 104.92°E</text>
        </g>
        {blips.map((b) => (
          <circle key={b.x} cx={b.x} cy={b.y} r=".9" fill="#00ff88" className="radar-blip" style={{ animationDelay: b.d }} />
        ))}
      </svg>
    </>
  );
}

/** Profile photo in a neon ring, with the tech stack orbiting around it. The photo itself never moves. */
export function ProfileOrbit({ alt, label, status, variant = "hud", className }: { alt: string; label: string; status?: string; variant?: OrbitVariant; className?: string }) {
  return (
    <figure aria-label={label} data-variant={variant} className={cn("profile-orbit group", className)}>
      {variant === "radar" ? <RadarBackdrop /> : variant === "orbit3d" ? <span aria-hidden className="orbit3d-glow" /> : <HudBackdrop />}
      {variant === "orbit3d" && <TiltArcs front={false} />}

      <div className="profile-photo">
        {variant === "orbit3d" ? (
          <Image
            src={HERO_PHOTO}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 36rem, 85vw"
            className="object-contain object-bottom drop-shadow-[0_0_28px_rgba(0,255,136,0.18)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <>
            <Image src={ORBIT_PHOTO} alt={alt} fill priority sizes="(min-width: 1024px) 20rem, 75vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span aria-hidden className="photo-scan" />
            <span aria-hidden className="absolute inset-0 rounded-full bg-linear-to-t from-bg/70 via-transparent to-transparent" />
            <span aria-hidden className="absolute inset-0 rounded-full bg-linear-to-t from-neon/10 via-transparent to-transparent" />
          </>
        )}
      </div>
      {status && (
        <p className="orbit-status"><span aria-hidden className="ping size-[0.55em] shrink-0 rounded-full bg-neon shadow-[0_0_8px_#00ff88]" />{status}</p>
      )}

      {variant === "orbit3d" ? (
        <>
          <TiltedRings />
          <TiltArcs front />
        </>
      ) : (
        <Ring names={stack} />
      )}
    </figure>
  );
}
