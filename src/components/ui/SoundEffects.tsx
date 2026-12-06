"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { asSound, canPlay, playSequence, playSound, setSound, useSound, type SoundKind } from "@/lib/sound";

const INTERACTIVE = "a[href], button, [role='button'], summary, label, select, [data-sound]";

/**
 * Page-wide listeners. Hover and click sounds come from the nearest control: its data-sound (hover) and
 * data-sound-click attributes pick a sound, otherwise the defaults below are used. Typing ticks in fields.
 */
export function SoundEffects() {
  const enabled = useSound();

  useEffect(() => {
    if (!enabled) return;
    let current: Element | null = null;

    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element | null)?.closest(INTERACTIVE) ?? null;
      if (target && target !== current) {
        const kind = asSound(target.getAttribute("data-sound"), "hover");
        if (kind) playSound(kind);
      }
      current = target;
    };
    const click = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest(INTERACTIVE);
      // The sound toggle plays its own boot / shutdown sound.
      if (!target || target.closest("[data-sound-toggle]")) return;
      const kind = asSound(target.getAttribute("data-sound-click"), "click");
      if (kind) playSound(kind);
    };
    const key = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el?.isContentEditable || el?.tagName === "INPUT" || el?.tagName === "TEXTAREA";
      if (!typing || e.metaKey || e.ctrlKey) return;
      if (e.key === "Enter") playSound("enter");
      else if (e.key.length === 1 || e.key === "Backspace") playSound("type");
    };

    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("click", click, { passive: true });
    document.addEventListener("keydown", key, { passive: true });
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, [enabled]);

  return null;
}

/**
 * The hacking session's soundtrack: line beeps, data chatter for the counters, then "access granted".
 * Plays once, the first time the panel is on screen while sound is on (including right after turning it on).
 */
export function SessionSounds({ lines }: { lines: number }) {
  const enabled = useSound();
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);

  useEffect(() => {
    const panel = ref.current?.parentElement;
    if (!enabled || played.current || !panel) return;
    let cancel: (() => void) | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || played.current || !canPlay()) return;
      played.current = true;
      io.disconnect();
      // Wait for the boot sound, or for the boot screen's chime and spoken welcome when entering the site.
      const start = document.documentElement.classList.contains("boot-go") ? 3.6 : 0.9;
      cancel = playSequence([
        [start, "scan"],
        ...Array.from({ length: lines }, (_, i) => [start + 0.45 + i * 0.16, "beep"] as [number, SoundKind]),
        [start + 0.5 + lines * 0.16, "data"],
        [start + 0.75 + lines * 0.16, "granted"],
      ]);
    }, { threshold: 0.4 });
    io.observe(panel);
    return () => {
      io.disconnect();
      cancel?.();
    };
  }, [enabled, lines]);

  return <span ref={ref} hidden />;
}

export function SoundToggle({ on, off, className }: { on: string; off: string; className?: string }) {
  const enabled = useSound();
  const label = enabled ? off : on;
  const Icon = enabled ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      data-sound-toggle
      onClick={() => setSound(!enabled)}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-md border transition-colors",
        enabled ? "border-neon/60 bg-neon/10 text-neon shadow-[0_0_12px_rgba(0,255,136,.35)]" : "border-line text-dim hover:border-neon/50 hover:text-neon",
        className,
      )}
    >
      <Icon size={17} aria-hidden />
    </button>
  );
}
