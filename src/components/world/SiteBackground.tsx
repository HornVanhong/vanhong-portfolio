"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMatrix } from "@/lib/matrix-store";
import type { Locale } from "@/types";
import { worldStrings } from "./strings";
import { useWorldOpen } from "./WorldLauncher";

const CityBackdrop = dynamic(() => import("./CityBackdrop"), { ssr: false });

/**
 * Fixed 3D city behind the whole portfolio. It loads once the page is idle (never delaying first paint),
 * renders lighter on phones and modest hardware, and is skipped with reduced motion or when switched off.
 * A shade on top keeps every section readable.
 */
export function SiteBackground({ lang }: { lang: Locale }) {
  const enabled = useMatrix();
  const reduced = useReducedMotion();
  const worldOpen = useWorldOpen();
  const [idle, setIdle] = useState(false);
  const [light, setLight] = useState(true);

  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak = matchMedia("(max-width: 47.99rem), (pointer: coarse)").matches || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    const done = () => {
      setLight(weak);
      setIdle(true);
    };
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(done, { timeout: 2500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(done, 1200);
    return () => clearTimeout(id);
  }, []);

  const show = enabled && !reduced && idle;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {show && <CityBackdrop labels={worldStrings[lang].zones} paused={worldOpen} light={light} />}
      {/* Shade: darker at the left where text starts, lighter at the right so the city shows. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,4,3,.72)_0%,rgba(2,4,3,.45)_45%,rgba(2,4,3,.2)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,.55))]" />
    </div>
  );
}
