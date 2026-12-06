"use client";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { setMatrix, useMatrix } from "@/lib/matrix-store";

export function MatrixToggle({ on, off }: { on: string; off: string }) {
  const enabled = useMatrix();
  const reduced = useReducedMotion();
  // The 3D background never runs with reduced motion, so there is nothing to control.
  if (reduced) return null;
  const label = enabled ? off : on;
  const Icon = enabled ? Pause : Play;
  return (
    <button type="button" data-sound-click="data" onClick={() => setMatrix(!enabled)} aria-label={label} title={label} className="grid size-11 place-items-center text-dim transition-colors hover:text-neon">
      <Icon size={16} aria-hidden />
    </button>
  );
}
