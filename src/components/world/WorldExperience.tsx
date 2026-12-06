"use client";
import dynamic from "next/dynamic";
import { LogOut } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/types";
import { Hud } from "./hud/Hud";
import { InfoPanel } from "./hud/InfoPanel";
import { setWorld, useWorld } from "./store";
import { worldStrings } from "./strings";

// Three.js and the scene load only when the visitor enters the world.
const WorldCanvas = dynamic(() => import("./scene/WorldCanvas"), { ssr: false });

export interface WorldProps {
  lang: Locale;
  hero: { hello: string; role1: string; role2: string; headline: string; description: string };
  common: { soundOn: string; soundOff: string; newTab: string; pending: string };
  /** Leaves the world; with a section id, the portfolio scrolls there. */
  onExit: (section?: string) => void;
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!canvas.getContext("webgl2");
  } catch {
    return false;
  }
}

/** The full-screen 3D portfolio: canvas, HUD and information panels. */
export default function WorldExperience({ lang, hero, common, onExit }: WorldProps) {
  const t = worldStrings[lang];
  const panel = useWorld((s) => s.panel);
  const [supported] = useState(hasWebGL);
  const labels = useMemo(() => t.zones, [t]);
  const text = useMemo(() => ({ lang, t, hero }), [lang, t, hero]);

  useEffect(() => {
    // The store was reset by openWorld() before this mounted; resetting here would forget assets already loading.
    // The page behind must not scroll while the world is open.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    root.classList.add("world-open");
    return () => {
      root.style.overflow = previous;
      root.classList.remove("world-open");
      if (document.pointerLockElement) document.exitPointerLock();
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      setWorld({ phase: "loading", panel: null });
    };
  }, []);

  return (
    <div role="application" aria-label={t.title} className="fixed inset-0 z-[90] overflow-hidden bg-[#020805] text-ink">
      {supported ? (
        <>
          <WorldCanvas text={text} labels={labels} />
          <Hud t={t} sound={{ on: common.soundOn, off: common.soundOff }} onExit={() => onExit()} />
          {panel && <InfoPanel id={panel} lang={lang} t={t} hero={hero} newTab={common.newTab} pending={common.pending} onSection={(s) => onExit(s)} />}
        </>
      ) : (
        <div className="grid size-full place-items-center p-6 text-center">
          <div className="max-w-md">
            <p className="text-ink">{t.noWebgl}</p>
            <button type="button" onClick={() => onExit()} className="btn btn-primary mt-6 min-h-11">
              <LogOut size={16} aria-hidden /> {t.backToPortfolio}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
