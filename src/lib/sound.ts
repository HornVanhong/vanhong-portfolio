"use client";
import { useSyncExternalStore } from "react";

/**
 * Cyber / hacking interface sounds, synthesised with the Web Audio API (no audio files to load).
 * Off by default and remembered per browser; the AudioContext is only created after a user gesture,
 * which browsers require before any audio plays.
 *
 * Any element can pick its sounds declaratively: data-sound="ping" (hover) and data-sound-click="glitch".
 */

export const SOUNDS = [
  "hover", // soft digital blip
  "nav", // menu chirp
  "click", // two-tone confirm
  "confirm", // primary action: bright double beep
  "ping", // sonar ping
  "data", // burst of data chatter
  "glitch", // bit-crushed stutter
  "scan", // scanner sweep (section change)
  "open", // terminal window opening
  "close", // terminal window closing
  "type", // mechanical key tick
  "enter", // heavier return key
  "beep", // single terminal line beep
  "granted", // access granted chime
  "denied", // access denied buzz
  "boot", // system power-up
  "shutdown", // power-down
  "alien", // warbling alien transmission
] as const;
export type SoundKind = (typeof SOUNDS)[number];

const KEY = "vh-sound";
let enabled = false;
let loaded = false;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
const listeners = new Set<() => void>();
const lastPlayed: Partial<Record<SoundKind, number>> = {};

// Minimum gap between repeats, so sweeping the pointer across a menu does not chatter.
const GAP: Partial<Record<SoundKind, number>> = { hover: 70, nav: 70, ping: 120, type: 30, beep: 40, data: 150, glitch: 150, scan: 400, click: 40 };

const isSound = (v: string | null | undefined): v is SoundKind => !!v && (SOUNDS as readonly string[]).includes(v);
/** The sound named by a data-sound attribute: null for "none", the fallback when unset or unknown. */
export const asSound = (v: string | null | undefined, fallback: SoundKind): SoundKind | null => (v === "none" ? null : isSound(v) ? v : fallback);

function read() {
  if (!loaded) {
    loaded = true;
    try {
      enabled = localStorage.getItem(KEY) === "on";
    } catch {
      // Storage blocked: stay silent.
    }
  }
  return enabled;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True once audio can actually play: sound is on and the visitor has interacted with the page. */
export function canPlay() {
  if (!read() || typeof window === "undefined") return false;
  if (ctx?.state === "running") return true;
  return navigator.userActivation?.hasBeenActive ?? false;
}

function audio() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.55;
    // A gentle compressor keeps stacked sounds from clipping.
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** One enveloped oscillator note; the pitch glides from `from` to `to`. */
function tone(type: OscillatorType, from: number, to: number, start: number, dur: number, peak: number, attack = 0.005) {
  const a = ctx!;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(to, 1), start + dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(master!);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

/** Filtered white noise: key clicks, static and sweeps. */
function noise(start: number, dur: number, peak: number, filter: BiquadFilterType, from: number, to = from, q = 1) {
  const a = ctx!;
  const src = a.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  const f = a.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(from, start);
  f.frequency.exponentialRampToValueAtTime(to, start + dur);
  const gain = a.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(f).connect(gain).connect(master!);
  src.start(start, Math.random() * 0.5);
  src.stop(start + dur + 0.02);
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const RECIPES: Record<SoundKind, (t: number) => void> = {
  hover: (t) => tone("sine", 1900, 2400, t, 0.04, 0.03),
  nav: (t) => {
    tone("square", 1200, 1200, t, 0.025, 0.018);
    tone("square", 1800, 1800, t + 0.03, 0.03, 0.015);
  },
  click: (t) => {
    tone("square", 520, 980, t, 0.05, 0.04);
    tone("sine", 1560, 1560, t + 0.04, 0.05, 0.035);
  },
  confirm: (t) => {
    tone("square", 880, 880, t, 0.06, 0.04);
    tone("square", 1320, 1320, t + 0.07, 0.09, 0.04);
    noise(t, 0.05, 0.03, "highpass", 6000);
  },
  ping: (t) => {
    tone("sine", 1450, 1380, t, 0.6, 0.06, 0.003);
    tone("sine", 1450, 1380, t + 0.18, 0.4, 0.015, 0.003); // echo
  },
  data: (t) => {
    for (let i = 0; i < 9; i++) tone("square", rand(900, 3200), rand(900, 3200), t + i * 0.028, 0.022, 0.018);
  },
  glitch: (t) => {
    for (let i = 0; i < 6; i++) {
      const s = t + i * rand(0.018, 0.04);
      noise(s, 0.025, 0.08, "bandpass", rand(400, 4000), rand(400, 4000), 4);
      if (i % 2) tone("sawtooth", rand(60, 220), rand(60, 220), s, 0.03, 0.03);
    }
  },
  scan: (t) => {
    noise(t, 0.45, 0.045, "bandpass", 500, 6000, 6);
    tone("sine", 300, 1600, t, 0.45, 0.02, 0.05);
  },
  open: (t) => {
    noise(t, 0.22, 0.05, "lowpass", 400, 5000, 2);
    tone("triangle", 400, 1200, t, 0.18, 0.05);
    tone("square", 1600, 1600, t + 0.17, 0.04, 0.03);
  },
  close: (t) => {
    tone("triangle", 1200, 300, t, 0.2, 0.05);
    noise(t, 0.18, 0.04, "lowpass", 5000, 300, 2);
  },
  type: (t) => noise(t, 0.028, 0.2, "bandpass", rand(2800, 4400), undefined, 2),
  enter: (t) => {
    noise(t, 0.05, 0.28, "bandpass", 1800, undefined, 1.5);
    tone("sine", 160, 90, t, 0.07, 0.08);
  },
  beep: (t) => {
    const f = rand(1500, 2100);
    tone("square", f, f, t, 0.035, 0.022);
  },
  granted: (t) => {
    [523, 659, 784, 1047].forEach((f, i) => tone("triangle", f, f, t + i * 0.075, 0.16, 0.07));
    tone("sine", 2093, 2093, t + 0.3, 0.35, 0.03);
  },
  denied: (t) => {
    tone("sawtooth", 140, 120, t, 0.16, 0.07);
    tone("sawtooth", 140, 110, t + 0.2, 0.22, 0.07);
    noise(t, 0.4, 0.02, "lowpass", 900);
  },
  boot: (t) => {
    tone("sine", 55, 220, t, 0.7, 0.08, 0.15); // power-up hum
    noise(t, 0.6, 0.03, "bandpass", 200, 8000, 3);
    for (let i = 0; i < 6; i++) tone("square", rand(1200, 2600), rand(1200, 2600), t + 0.35 + i * 0.035, 0.025, 0.02);
    [660, 990, 1320].forEach((f, i) => tone("triangle", f, f, t + 0.6 + i * 0.07, 0.1, 0.06));
  },
  alien: (t) => {
    // Gliding, wobbling tones like an incoming transmission, over a little static.
    noise(t, 0.7, 0.025, "bandpass", 1200, 3000, 3);
    for (let i = 0; i < 7; i++) {
      const s = t + i * 0.09;
      tone("sine", rand(300, 1400), rand(300, 1400), s, 0.12, 0.05);
      tone("triangle", rand(2000, 3200), rand(600, 1800), s + 0.04, 0.08, 0.02);
    }
  },
  shutdown: (t) => {
    tone("sine", 660, 60, t, 0.5, 0.07);
    noise(t, 0.4, 0.03, "lowpass", 6000, 150, 2);
  },
};

export function playSound(kind: SoundKind, force = false) {
  if (typeof window === "undefined" || document.hidden) return;
  if (!force && !read()) return;
  const now = performance.now();
  if (now - (lastPlayed[kind] ?? 0) < (GAP[kind] ?? 0)) return;
  lastPlayed[kind] = now;
  const a = audio();
  if (!a) return;
  RECIPES[kind](a.currentTime + 0.01);
}

/** Plays several sounds on a timeline, in seconds from now. Returns a cancel function. */
export function playSequence(steps: [number, SoundKind][]) {
  const timers = steps.map(([at, kind]) => window.setTimeout(() => playSound(kind), at * 1000));
  return () => timers.forEach(clearTimeout);
}

const clips = new Map<string, Promise<ArrayBuffer | null>>();

/** Starts downloading an audio clip so it is ready the moment it is needed. */
export function preloadClip(url: string) {
  if (!clips.has(url)) clips.set(url, fetch(url).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null));
}

/** Plays a pre-recorded clip through the sound engine. Resolves false if it could not be played. */
export async function playClip(url: string, force = false): Promise<boolean> {
  if (typeof window === "undefined" || (!force && !read())) return false;
  preloadClip(url);
  const data = await clips.get(url);
  const a = audio();
  if (!data || !a) return false;
  try {
    // decodeAudioData detaches its input, so decode a copy and keep the original for replays.
    const buffer = await a.decodeAudioData(data.slice(0));
    const src = a.createBufferSource();
    src.buffer = buffer;
    const gain = a.createGain();
    gain.gain.value = 1.6;
    src.connect(gain).connect(master!);
    src.start();
    return true;
  } catch {
    return false;
  }
}

/** Speak a line with the browser's built-in voice, tuned lower and slower for a "system" feel. */
export function speak(text: string, force = false) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  if (!force && !read()) return;
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices().filter((v) => v.lang.startsWith("en"));
  // Prefer clear, neutral English voices where the OS offers them.
  const preferred = ["Google UK English Male", "Daniel", "Alex", "Google US English", "Samantha", "Microsoft Guy", "Microsoft David"];
  utter.voice = preferred.map((n) => voices.find((v) => v.name.includes(n))).find(Boolean) ?? voices[0] ?? null;
  utter.lang = utter.voice?.lang ?? "en-US";
  utter.rate = 0.92;
  utter.pitch = 0.75;
  utter.volume = 0.9;
  synth.cancel();
  synth.speak(utter);
}

/** Turns sound on or off and remembers it. `chime` plays the boot / shutdown sound as feedback. */
export function setSound(next: boolean, chime = true) {
  enabled = next;
  loaded = true;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    // The preference will not persist.
  }
  // Played even when turning off, so the click gets feedback either way.
  if (chime) playSound(next ? "boot" : "shutdown", true);
  listeners.forEach((l) => l());
}

export const useSound = () => useSyncExternalStore(subscribe, read, () => false);
