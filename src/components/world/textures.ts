"use client";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { assetDone, assetStart } from "./store";

/* ---------------------------------------------------------------------------------------------
 * Text and images become textures through a 2D canvas. Text uses the site's own fonts (loaded by
 * next/font), so 3D signage matches the portfolio. No font files or text workers are fetched.
 * ------------------------------------------------------------------------------------------- */

function fontVar(name: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value ? `${value}, ${fallback}` : fallback;
}

export const fonts = {
  get display() {
    return fontVar("--font-chakra", "system-ui, sans-serif");
  },
  get mono() {
    return fontVar("--font-jetbrains", "ui-monospace, monospace");
  },
  get sans() {
    return fontVar("--font-inter", "system-ui, sans-serif");
  },
};

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

/** Wraps text to a width; returns the lines. */
export function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines = 99) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    } else line = next;
  }
  if (lines.length < maxLines && line) lines.push(line);
  if (lines.length === maxLines && words.join(" ").length > lines.join(" ").length) {
    lines[maxLines - 1] = lines[maxLines - 1]!.replace(/.{0,2}$/, "…");
  }
  return lines;
}

/** Cut-corner frame used by every panel, matching the site's .cut panels. */
export function panelFrame(ctx: CanvasRenderingContext2D, w: number, h: number, color = "#00ff88", fill = "rgba(2, 12, 7, 0.78)") {
  const c = Math.min(w, h) * 0.06;
  ctx.beginPath();
  ctx.moveTo(c, 4);
  ctx.lineTo(w - 4, 4);
  ctx.lineTo(w - 4, h - c);
  ctx.lineTo(w - c, h - 4);
  ctx.lineTo(4, h - 4);
  ctx.lineTo(4, c);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.shadowBlur = 0;
  // Corner ticks.
  ctx.fillStyle = color;
  ctx.fillRect(w - 70, 14, 50, 6);
  ctx.fillRect(20, h - 20, 50, 6);
}

/**
 * A texture drawn on a canvas. It is drawn once at once, and again when the web fonts finish loading,
 * so it never stays in a fallback font. `deps` re-draws it when its content changes.
 */
export function useCanvasTexture(draw: Draw, width: number, height: number, deps: unknown[]) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [width, height]);

  useEffect(() => {
    let alive = true;
    const paint = () => {
      if (!alive) return;
      const canvas = texture.image as HTMLCanvasElement;
      const ctx = canvas.getContext("2d")!;
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = "top";
      draw(ctx, width, height);
      texture.needsUpdate = true;
    };
    paint();
    void document.fonts?.ready.then(paint);
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture, ...deps]);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

/** Simple centred label: one or two lines of glowing text on a transparent background. */
export function drawLabel(title: string, sub?: string, color = "#00ff88"): Draw {
  return (ctx, w, h) => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#e8fff2";
    let size = Math.round(h * (sub ? 0.4 : 0.6));
    ctx.font = `700 ${size}px ${fonts.display}`;
    while (ctx.measureText(title).width > w * 0.94 && size > 10) {
      size -= 2;
      ctx.font = `700 ${size}px ${fonts.display}`;
    }
    ctx.fillText(title, w / 2, sub ? h * 0.36 : h / 2);
    if (sub) {
      ctx.shadowBlur = 8;
      ctx.fillStyle = color;
      ctx.font = `500 ${Math.round(h * 0.2)}px ${fonts.mono}`;
      ctx.fillText(sub, w / 2, h * 0.76);
    }
    ctx.shadowBlur = 0;
  };
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();

function loadImage(url: string) {
  let p = imageCache.get(url);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
    imageCache.set(url, p);
  }
  return p;
}

/**
 * An image as a texture, scaled down to `maxWidth` first: the certificates and screenshots are far
 * larger than they ever appear in the world, and smaller textures keep GPU memory low.
 * Counted in the loading bar.
 */
export function useImageTexture(url: string | null, maxWidth = 1024) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    let made: THREE.Texture | null = null;
    assetStart();
    loadImage(url)
      .then((img) => {
        if (!alive) return;
        const scale = Math.min(1, maxWidth / img.naturalWidth);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
        made = new THREE.CanvasTexture(canvas);
        made.colorSpace = THREE.SRGBColorSpace;
        made.anisotropy = 4;
        setTexture(made);
      })
      .catch(() => {
        // A missing image leaves its frame empty rather than breaking the world.
      })
      .finally(assetDone);
    return () => {
      alive = false;
      made?.dispose();
    };
  }, [url, maxWidth]);
  return texture;
}

/** Draws an image (already loaded) into a canvas texture's draw function, contained in a box. */
export function useLoadedImage(url: string | null) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    assetStart();
    loadImage(url)
      .then((i) => alive && setImg(i))
      .catch(() => {})
      .finally(assetDone);
    return () => {
      alive = false;
    };
  }, [url]);
  return img;
}

export function drawContained(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
