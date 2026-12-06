"use client";
import { useEffect } from "react";
import { profile } from "@/data/profile";
import { playClip, playSequence, playSound, preloadClip, setSound, speak, type SoundKind } from "@/lib/sound";

/** Must match the key read by the inline script in app/layout.tsx. */
export const BOOT_KEY = "vh-booted";

const BOOT_LINES = 5; // lines in <BootScreen>
const EXIT_MS = 2800; // html.boot-go fades the screen out at 2.3s + 0.5s

/**
 * The spoken welcome: "Access granted. Welcome to Horn Vanhong's portfolio." in an alien voice,
 * pre-rendered into public/sounds (alien-1, -2 and -3 are different takes; swap the number to choose).
 */
const WELCOME_CLIP = "/sounds/welcome-alien-1.mp3";
const WELCOME_TEXT = `Access granted. Welcome to ${profile.displayName.en}'s portfolio.`;

function finish() {
  const html = document.documentElement;
  html.classList.remove("boot-wait", "boot-go");
  html.classList.add("booted");
  try {
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch {
    // Storage blocked (private mode etc.): the intro simply plays again next load.
  }
}

/**
 * Lives in the root layout, which stays mounted across language switches.
 *
 * First visit (html.boot-wait, set by the inline script): the boot screen waits for a click or key press,
 * which is also the gesture browsers need before playing audio. Entering plays the boot sound, a beep per
 * line, the ACCESS GRANTED chime and a spoken welcome. "M" enters muted.
 *
 * Otherwise it just marks the intro as seen once it has played, so refreshes and language switches skip it.
 */
export function BootOnce() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("booted")) return;

    // Pages without a boot screen, or reduced motion: nothing to wait for.
    if (!html.classList.contains("boot-wait") || !document.querySelector(".boot-screen")) {
      html.classList.remove("boot-wait");
      const id = window.setTimeout(finish, 3000);
      return () => window.clearTimeout(id);
    }

    preloadClip(WELCOME_CLIP);
    let timer = 0;
    let cancelSounds: (() => void) | undefined;

    const enter = (withSound: boolean) => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      html.classList.remove("boot-wait");
      html.classList.add("boot-go");
      setSound(withSound, withSound); // turning on plays the power-up sound
      if (withSound) {
        cancelSounds = playSequence([
          ...Array.from({ length: BOOT_LINES }, (_, i) => [0.35 + i * 0.09, "beep"] as [number, SoundKind]),
          [0.8, "data"],
          [0.95, "granted"],
        ]);
        window.setTimeout(() => playSound("alien"), 1100);
        window.setTimeout(() => {
          // Fall back to the browser's own voice if the recording cannot be played.
          void playClip(WELCOME_CLIP).then((ok) => ok || speak(WELCOME_TEXT));
        }, 1650);
      }
      timer = window.setTimeout(finish, EXIT_MS);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key === "Tab" || e.key === "Shift") return;
      e.preventDefault();
      enter(e.key.toLowerCase() !== "m");
    };
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest(".boot-screen")) return;
      e.preventDefault();
      enter(true);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      window.clearTimeout(timer);
      cancelSounds?.();
    };
  }, []);
  return null;
}
