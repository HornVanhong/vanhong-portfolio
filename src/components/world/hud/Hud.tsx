"use client";
import gsap from "gsap";
import { Gauge, HelpCircle, LogOut, Map as MapIcon, Maximize, Minimize, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SoundToggle } from "@/components/ui/SoundEffects";
import { profile } from "@/data/profile";
import { canPlay, playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { interactableById, WORLD_RADIUS, ZONES } from "../layout";
import { interact, lockPointer, requestTravel } from "../scene/Player";
import { dom, input, player, setQuality, setWorld, useWorld } from "../store";
import type { WorldStrings } from "../strings";

interface HudProps {
  t: WorldStrings;
  sound: { on: string; off: string };
  onExit: () => void;
}

const iconButton =
  "grid size-10 shrink-0 place-items-center rounded-md border border-line bg-bg/70 text-ink backdrop-blur transition-colors hover:border-neon/60 hover:text-neon";

/* ------------------------------------------ loading ------------------------------------------ */

function Controls({ t, touch }: { t: WorldStrings; touch: boolean }) {
  const rows = touch ? t.touchControls : t.desktopControls;
  return (
    <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 text-sm">
      {rows.map(([key, action]) => (
        <div key={key} className="contents">
          <dt>
            <kbd className="inline-flex min-w-10 justify-center rounded border border-neon/50 bg-neon/10 px-2 py-0.5 font-mono text-xs text-neon">{key}</kbd>
          </dt>
          <dd className="text-ink">{action}</dd>
        </div>
      ))}
    </dl>
  );
}

function LoadingScreen({ t, onExit }: { t: WorldStrings; onExit: () => void }) {
  const phase = useWorld((s) => s.phase);
  const touch = useWorld((s) => s.touch);
  const loaded = useWorld((s) => s.loaded);
  const pending = useWorld((s) => s.pending);
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const ready = phase === "ready";
  const real = loaded + pending === 0 ? 0 : loaded / (loaded + pending);
  // Shader compiling has no progress events: hold at 92% until the world reports ready.
  const progress = ready ? 1 : Math.min(0.92, 0.15 + real * 0.77);

  useEffect(() => {
    const id = setInterval(() => setShown((n) => Math.min(t.boot.length, n + 1)), 420);
    return () => clearInterval(id);
  }, [t.boot.length]);

  const enter = () => {
    if (canPlay()) playSound("granted");
    if (dom.canvas) lockPointer(dom.canvas);
    gsap.to(ref.current, { opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => setWorld({ phase: "intro" }) });
  };

  if (phase !== "loading" && phase !== "ready") return null;
  return (
    <div ref={ref} className="absolute inset-0 z-40 grid place-items-center overflow-y-auto bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,.12),#020805_65%)] p-5">
      <div aria-hidden className="crt pointer-events-none" />
      <div className="relative w-full max-w-xl">
        <div className="flex items-center gap-3">
          <Image src="/images/art/shield.webp" alt="" width={124} height={144} unoptimized className="h-12 w-auto" />
          <div>
            <p className="font-display text-xl font-bold text-neon">{profile.brand}</p>
            <p className="font-mono text-xs tracking-[0.3em] text-dim">{t.title}</p>
          </div>
        </div>

        <ul className="mt-8 min-h-36 space-y-1 font-mono text-sm" aria-live="polite">
          {t.boot.slice(0, shown).map((line, i) => (
            <li key={line} className="text-ink">
              <span className="text-neon">[{i < shown - 1 || ready ? " OK " : " .. "}]</span> {line}
            </li>
          ))}
        </ul>

        <div className="mt-4" role="progressbar" aria-label={t.loading} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <div className="flex justify-between font-mono text-xs text-dim">
            <span>{ready ? t.ready : t.loading}</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded bg-neon/10">
            <div className="h-full bg-neon shadow-[0_0_14px_#00ff88] transition-[width] duration-500" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-line bg-bg/70 p-5 backdrop-blur">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-neon">{t.controlsTitle}</h2>
          <Controls t={t} touch={touch} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={enter} disabled={!ready} data-sound-click="none" className="btn btn-primary min-h-12 flex-1 disabled:cursor-wait disabled:opacity-50">
            <Sparkles size={18} aria-hidden /> {ready ? t.enter : `${t.loading}…`}
          </button>
          <button type="button" onClick={onExit} className="btn btn-neon min-h-12">
            <LogOut size={16} aria-hidden /> {t.exit}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------- HUD -------------------------------------------- */

function useFullscreen() {
  const [full, setFull] = useState(false);
  useEffect(() => {
    const change = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  const toggle = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  };
  const supported = typeof document !== "undefined" && !!document.documentElement.requestFullscreen;
  return { full, toggle, supported };
}

function TopBar({ t, sound, onExit }: HudProps) {
  const zone = useWorld((s) => s.zone);
  const quality = useWorld((s) => s.quality);
  const map = useWorld((s) => s.map);
  const touch = useWorld((s) => s.touch);
  const { full, toggle, supported } = useFullscreen();
  const current = ZONES.find((z) => z.id === zone);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 md:p-4">
      <div className="pointer-events-auto flex items-center gap-3 rounded-lg border border-line bg-bg/70 px-3 py-2 backdrop-blur">
        <Image src="/images/art/shield.webp" alt="" width={124} height={144} unoptimized className="h-8 w-auto" />
        <div className="leading-tight">
          <p className="font-display text-sm font-bold text-neon">{profile.brand}</p>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-dim">
            {current ? `${String(current.index).padStart(2, "0")} // ${t.zones[current.id]}` : t.zones.city}
          </p>
        </div>
      </div>

      <div className="pointer-events-auto flex flex-wrap justify-end gap-2">
        {!touch && (
          <button type="button" className={cn(iconButton, map && "border-neon/60 text-neon")} onClick={() => setWorld({ map: !map })} aria-pressed={map} aria-label={t.map} title={t.map}>
            <MapIcon size={17} aria-hidden />
          </button>
        )}
        <button type="button" className={iconButton} onClick={() => setWorld({ help: true })} aria-label={t.help} title={t.help}>
          <HelpCircle size={17} aria-hidden />
        </button>
        <button
          type="button"
          className={cn(iconButton, "w-auto gap-1.5 px-2.5 font-mono text-xs", quality === "low" && "text-dim")}
          onClick={() => setQuality(quality === "high" ? "low" : "high")}
          aria-label={`${t.graphics}: ${quality === "high" ? t.high : t.low}`}
          title={`${t.graphics}: ${quality === "high" ? t.high : t.low}`}
        >
          <Gauge size={16} aria-hidden /> <span className="hidden sm:inline">{quality === "high" ? t.high : t.low}</span>
        </button>
        <SoundToggle on={sound.on} off={sound.off} className="bg-bg/70 backdrop-blur" />
        {supported && (
          <button type="button" className={iconButton} onClick={toggle} aria-label={full ? t.exitFullscreen : t.fullscreen} title={full ? t.exitFullscreen : t.fullscreen}>
            {full ? <Minimize size={17} aria-hidden /> : <Maximize size={17} aria-hidden />}
          </button>
        )}
        <button type="button" className={cn(iconButton, "w-auto gap-2 px-3 text-sm")} onClick={onExit} title={t.exit}>
          <LogOut size={16} aria-hidden /> <span className="hidden md:inline">{t.exit}</span>
          <span className="sr-only md:hidden">{t.exit}</span>
        </button>
      </div>
    </div>
  );
}

function ZoneNav({ t }: { t: WorldStrings }) {
  const zone = useWorld((s) => s.zone);
  return (
    <nav aria-label={t.fastTravel} className="pointer-events-auto absolute inset-x-0 top-[4.25rem] z-20 mx-auto w-max max-w-[calc(100%-1.5rem)] overflow-x-auto xl:top-4">
      <ul className="flex gap-1 rounded-lg border border-line bg-bg/70 p-1 backdrop-blur">
        {ZONES.map((z) => (
          <li key={z.id}>
            <button
              type="button"
              onClick={() => requestTravel(z.id)}
              data-sound="nav"
              aria-current={zone === z.id ? "location" : undefined}
              className={cn(
                "flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded px-2.5 font-display text-xs font-medium transition-colors md:text-sm",
                zone === z.id ? "bg-neon/15 text-neon" : "text-ink hover:text-neon",
              )}
            >
              <span className="hidden font-mono text-[0.65rem] text-dim lg:inline">{z.index}</span>
              {t.zones[z.id]}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Live overhead map; drawn straight to the DOM every frame instead of through React. */
function Minimap({ t }: { t: WorldStrings }) {
  const map = useWorld((s) => s.map);
  const touch = useWorld((s) => s.touch);
  const arrow = useRef<SVGGElement>(null);
  useEffect(() => {
    let id = 0;
    const loop = () => {
      arrow.current?.setAttribute("transform", `translate(${player.x} ${player.z}) rotate(${(-player.yaw * 180) / Math.PI})`);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);
  if (!map || touch) return null;
  const R = WORLD_RADIUS + 4;
  return (
    <div className="pointer-events-auto absolute bottom-4 right-4 z-20 hidden size-48 rounded-full border border-neon/40 bg-bg/75 p-1 shadow-[0_0_30px_rgba(0,255,136,.15)] backdrop-blur md:block">
      <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} className="size-full" role="group" aria-label={t.map}>
        <circle r={WORLD_RADIUS} fill="none" stroke="rgba(0,255,136,.35)" strokeWidth={1.2} strokeDasharray="4 4" />
        {ZONES.filter((z) => z.id !== "home").map((z) => (
          <line key={z.id} x1={0} y1={0} x2={z.x} y2={z.z} stroke="rgba(0,255,136,.25)" strokeWidth={3} />
        ))}
        {ZONES.map((z) => (
          <g key={z.id} transform={`translate(${z.x} ${z.z})`} className="cursor-pointer" onClick={() => requestTravel(z.id)}>
            <title>{t.zones[z.id]}</title>
            <circle r={14} fill="rgba(0,255,136,.1)" stroke={z.color} strokeWidth={1.5} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={13} fill={z.color} fontFamily="var(--font-jetbrains)">
              {z.index}
            </text>
          </g>
        ))}
        <g ref={arrow}>
          <path d="M0 -9 L6 7 L0 3 L-6 7 Z" fill="#e8fff2" stroke="#00ff88" strokeWidth={1.5} />
        </g>
      </svg>
    </div>
  );
}

function Prompt({ t }: { t: WorldStrings }) {
  const nearby = useWorld((s) => s.nearby);
  const panel = useWorld((s) => s.panel);
  const touch = useWorld((s) => s.touch);
  const item = nearby ? interactableById(nearby) : null;
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <span className={cn("block size-1.5 rounded-full transition-all", item ? "scale-[2.2] bg-neon shadow-[0_0_10px_#00ff88]" : "bg-ink/70")} />
      </div>
      {item && !panel && (
        <div className="pointer-events-none absolute left-1/2 top-[58%] z-10 -translate-x-1/2 text-center" role="status">
          <p className="world-prompt inline-flex items-center gap-2.5 rounded-md border border-neon/50 bg-bg/80 px-4 py-2 font-mono text-sm text-ink shadow-[0_0_24px_rgba(0,255,136,.25)] backdrop-blur">
            {!touch && <kbd className="rounded border border-neon bg-neon/15 px-2 py-0.5 text-neon">E</kbd>}
            <span>{touch ? t.exploreTouch : t.explore}</span>
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-neon [text-shadow:0_0_14px_rgba(0,255,136,.6)]">{item.label}</p>
        </div>
      )}
    </>
  );
}

function ZoneToast({ t }: { t: WorldStrings }) {
  const zone = useWorld((s) => s.zone);
  const phase = useWorld((s) => s.phase);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || zone === "city" || phase !== "playing") return;
    const tl = gsap.timeline();
    tl.fromTo(el, { opacity: 0, y: -12, letterSpacing: "0.6em" }, { opacity: 1, y: 0, letterSpacing: "0.25em", duration: 0.5, ease: "power3.out" }).to(el, { opacity: 0, duration: 0.6, delay: 1.6 });
    return () => {
      tl.kill();
    };
  }, [zone, phase]);
  const z = ZONES.find((x) => x.id === zone);
  return (
    <div ref={ref} aria-live="polite" className="pointer-events-none absolute inset-x-0 top-[30%] z-10 text-center opacity-0">
      {z && (
        <>
          <p className="font-mono text-xs text-neon">ZONE {String(z.index).padStart(2, "0")}</p>
          <p className="font-display text-3xl font-bold uppercase text-ink [text-shadow:0_0_24px_rgba(0,255,136,.7)] md:text-5xl">{t.zones[z.id]}</p>
        </>
      )}
    </div>
  );
}

function Toast({ t }: { t: WorldStrings }) {
  const toast = useWorld((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setWorld({ toast: null }), 3500);
    return () => clearTimeout(id);
  }, [toast]);
  if (!toast) return null;
  return (
    <p role="status" className="pointer-events-none absolute bottom-24 left-1/2 z-20 -translate-x-1/2 rounded-md border border-line bg-bg/85 px-4 py-2 font-mono text-xs text-ink backdrop-blur">
      {toast === "lowered" ? t.lowered : toast}
    </p>
  );
}

/** Desktop: shown when the mouse is released, so the visitor knows how to get back in. */
function PauseHint({ t }: { t: WorldStrings }) {
  const phase = useWorld((s) => s.phase);
  const locked = useWorld((s) => s.locked);
  const panel = useWorld((s) => s.panel);
  const help = useWorld((s) => s.help);
  const touch = useWorld((s) => s.touch);
  if (phase !== "playing" || locked || panel || help || touch) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-20 z-10 flex justify-center md:bottom-8">
      <button
        type="button"
        onClick={() => dom.canvas && lockPointer(dom.canvas)}
        className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-md border border-neon/50 bg-bg/80 px-4 font-mono text-sm text-ink backdrop-blur hover:text-neon"
      >
        <span className="size-2 animate-pulse rounded-full bg-neon" aria-hidden /> {t.clickToLook} · {t.resume}
      </button>
    </div>
  );
}

function Modal({ title, onClose, children, closeLabel }: { title: string; onClose: () => void; children: ReactNode; closeLabel: string }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => close.current?.focus({ preventScroll: true }), []);
  return (
    <div className="absolute inset-0 z-30 grid place-items-center bg-bg/60 p-4 backdrop-blur-[2px]" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className="relative w-full max-w-md rounded-xl border border-neon/40 bg-[#020a06]/95 p-6 shadow-[0_0_60px_rgba(0,255,136,.18)]">
        <button ref={close} type="button" onClick={onClose} aria-label={closeLabel} className="absolute right-3 top-3 grid size-10 place-items-center rounded-md border border-line text-ink hover:border-neon hover:text-neon">
          <X size={17} aria-hidden />
        </button>
        <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-neon">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function Help({ t }: { t: WorldStrings }) {
  const help = useWorld((s) => s.help);
  const touch = useWorld((s) => s.touch);
  useEffect(() => {
    if (help && document.pointerLockElement) document.exitPointerLock();
  }, [help]);
  if (!help) return null;
  return (
    <Modal title={t.controlsTitle} onClose={() => setWorld({ help: false })} closeLabel={t.close}>
      <Controls t={t} touch={touch} />
    </Modal>
  );
}

/* ------------------------------------------- touch ------------------------------------------- */

function Joystick() {
  const base = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const id = useRef<number | null>(null);

  const update = (e: React.PointerEvent) => {
    const rect = base.current!.getBoundingClientRect();
    const r = rect.width / 2;
    let dx = (e.clientX - (rect.left + r)) / r;
    let dy = (e.clientY - (rect.top + r)) / r;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    input.joyX = dx;
    input.joyY = dy;
    knob.current!.style.transform = `translate(${dx * r * 0.6}px, ${dy * r * 0.6}px)`;
  };
  const end = () => {
    id.current = null;
    input.joyX = input.joyY = 0;
    if (knob.current) knob.current.style.transform = "";
  };

  return (
    <div
      ref={base}
      className="pointer-events-auto absolute bottom-6 left-6 z-20 grid size-32 touch-none select-none place-items-center rounded-full border border-neon/40 bg-bg/40 backdrop-blur"
      onPointerDown={(e) => {
        e.stopPropagation();
        id.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e);
      }}
      onPointerMove={(e) => e.pointerId === id.current && update(e)}
      onPointerUp={end}
      onPointerCancel={end}
      aria-hidden
    >
      <div ref={knob} className="size-14 rounded-full border border-neon bg-neon/25 shadow-[0_0_18px_rgba(0,255,136,.5)]" />
    </div>
  );
}

function TouchControls({ t }: { t: WorldStrings }) {
  const touch = useWorld((s) => s.touch);
  const phase = useWorld((s) => s.phase);
  const panel = useWorld((s) => s.panel);
  const nearby = useWorld((s) => s.nearby);
  useEffect(() => () => void (input.joyX = input.joyY = 0), []);
  if (!touch || phase !== "playing" || panel) return null;
  return (
    <>
      <Joystick />
      <p className="pointer-events-none absolute bottom-40 left-6 z-20 font-mono text-[0.65rem] text-dim">{t.dragToLook}</p>
      <div className="absolute bottom-6 right-6 z-20 flex items-end gap-3">
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            input.jump = true;
          }}
          className="pointer-events-auto grid size-16 touch-none select-none place-items-center rounded-full border border-neon/50 bg-bg/60 font-mono text-xs text-ink backdrop-blur active:bg-neon/20"
        >
          {t.jump}
        </button>
        <button
          type="button"
          onClick={interact}
          disabled={!nearby}
          className="pointer-events-auto grid size-20 touch-none select-none place-items-center rounded-full border-2 border-neon bg-neon/20 font-mono text-sm font-bold text-neon shadow-[0_0_24px_rgba(0,255,136,.45)] backdrop-blur transition-opacity disabled:opacity-35"
        >
          {t.exploreTouch}
        </button>
      </div>
    </>
  );
}

/* --------------------------------------------------------------------------------------------- */

export function Hud(props: HudProps) {
  const phase = useWorld((s) => s.phase);
  const playing = phase === "playing" || phase === "intro";
  return (
    <>
      <LoadingScreen t={props.t} onExit={props.onExit} />
      {playing && (
        <>
          <TopBar {...props} />
          <ZoneNav t={props.t} />
          <Prompt t={props.t} />
          <Minimap t={props.t} />
          <ZoneToast t={props.t} />
          <PauseHint t={props.t} />
          <TouchControls t={props.t} />
          <Help t={props.t} />
          <Toast t={props.t} />
        </>
      )}
    </>
  );
}

