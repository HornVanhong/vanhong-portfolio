"use client";
import { useSyncExternalStore } from "react";
import type { ZoneId } from "./layout";

/* ---------------------------------------------------------------------------------------------
 * Shared world state. React-visible state lives in a tiny external store; values that change every
 * frame (player position, input) are plain mutable objects so they never cause a re-render.
 * ------------------------------------------------------------------------------------------- */

export type Quality = "high" | "low";
export type Phase = "loading" | "ready" | "intro" | "playing";

export interface WorldState {
  phase: Phase;
  /** Assets still loading / loaded so far, for the loading bar. */
  pending: number;
  loaded: number;
  /** The interactable the player is looking at and close enough to use. */
  nearby: string | null;
  /** The interactable whose information panel is open. */
  panel: string | null;
  zone: ZoneId | "city";
  /** Pointer lock is held (desktop). */
  locked: boolean;
  quality: Quality;
  help: boolean;
  map: boolean;
  touch: boolean;
  toast: string | null;
}

const QUALITY_KEY = "vh-world-quality";

function initialQuality(): Quality {
  if (typeof window === "undefined") return "high";
  try {
    const saved = localStorage.getItem(QUALITY_KEY);
    if (saved === "high" || saved === "low") return saved;
  } catch {
    // Storage blocked: detect instead.
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  return coarse || weak ? "low" : "high";
}

let state: WorldState = {
  phase: "loading",
  pending: 0,
  loaded: 0,
  nearby: null,
  panel: null,
  zone: "home",
  locked: false,
  quality: "high",
  help: false,
  map: true,
  touch: false,
  toast: null,
};
const listeners = new Set<() => void>();

export const getWorld = () => state;

export function setWorld(patch: Partial<WorldState>) {
  let changed = false;
  for (const k in patch) {
    const key = k as keyof WorldState;
    if (state[key] !== patch[key]) {
      changed = true;
      break;
    }
  }
  if (!changed) return;
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function setQuality(quality: Quality) {
  setWorld({ quality });
  try {
    localStorage.setItem(QUALITY_KEY, quality);
  } catch {
    // Not remembered.
  }
}

/** Resets the store for a fresh visit to the world. */
export function resetWorld() {
  state = {
    ...state,
    phase: "loading",
    pending: 0,
    loaded: 0,
    nearby: null,
    panel: null,
    zone: "home",
    locked: false,
    help: false,
    toast: null,
    quality: initialQuality(),
    touch: typeof window !== "undefined" && matchMedia("(pointer: coarse)").matches,
  };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useWorld<T>(select: (s: WorldState) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(state));
}

/** Counts an asset in and out of the loading bar. */
export const assetStart = () => setWorld({ pending: state.pending + 1 });
export const assetDone = () => setWorld({ pending: Math.max(0, state.pending - 1), loaded: state.loaded + 1 });

/* --------------------------------------------------------------------------------------------- */

/** Player pose, written by the controller every frame and read by the minimap. */
export const player = { x: 0, y: 0, z: 15, yaw: 0, pitch: 0 };

/** Raw input, written by event handlers and consumed by the controller each frame. */
export const input = {
  keys: new Set<string>(),
  lookX: 0,
  lookY: 0,
  joyX: 0,
  joyY: 0,
  jump: false,
  /** True while a scripted camera move (intro, fast travel) owns the camera. */
  cinematic: false,
};

/** The world's canvas, for pointer lock requests from the HUD. */
export const dom = { canvas: null as HTMLCanvasElement | null };

/** Fast-travel requests from the HUD, handled by the controller. */
export const travel = { target: null as ZoneId | null };
