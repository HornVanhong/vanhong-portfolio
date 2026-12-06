"use client";
import { Box } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { resetWorld } from "./store";
import { worldStrings } from "./strings";
import type { WorldProps } from "./WorldExperience";

// Nothing of the world (React Three Fiber, Three.js, GSAP) is downloaded until it is opened.
const WorldExperience = dynamic(() => import("./WorldExperience"), { ssr: false });

let open = false;
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const setOpen = (next: boolean) => {
  open = next;
  listeners.forEach((l) => l());
};
/** True while the 3D world is open over the page. */
export const useWorldOpen = () => useSyncExternalStore(subscribe, () => open, () => false);

export function openWorld() {
  if (open) return;
  resetWorld();
  setOpen(true);
}

/** Warms the world's code while the visitor hovers the button, so it opens faster. */
const prefetch = () => void import("./WorldExperience");

/** "Enter 3D World" call to action, usable anywhere on the page. */
export function EnterWorldButton({ lang, className, compact = false }: { lang: Locale; className?: string; compact?: boolean }) {
  const t = worldStrings[lang];
  return (
    <button
      type="button"
      onClick={openWorld}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      data-sound-click="granted"
      title={t.enterWorldHint}
      className={cn("btn", className)}
    >
      <Box size={compact ? 15 : 18} aria-hidden /> {compact ? <span className="hidden sm:inline">3D</span> : t.enterWorld}
      {compact && <span className="sr-only sm:hidden">{t.enterWorld}</span>}
    </button>
  );
}

/** Mounts the world over the page while it is open. Opening the page at #world enters directly. */
export function WorldLauncher(props: Omit<WorldProps, "onExit">) {
  const isOpen = useWorldOpen();

  useEffect(() => {
    if (location.hash === "#world") openWorld();
  }, []);

  const exit = (section?: string) => {
    setOpen(false);
    if (location.hash === "#world") history.replaceState(null, "", location.pathname + location.search);
    if (section) {
      // Wait for the overlay to unmount and scrolling to be restored.
      requestAnimationFrame(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${section}`);
      });
    }
  };

  return isOpen ? <WorldExperience {...props} onExit={exit} /> : null;
}
