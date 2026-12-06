"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ZONES, type ZoneId } from "./layout";
import { City, WorldClock } from "./scene/City";

const FOG = "#020805";

/** A camera framing: what it looks at, and from which direction, distance and height. */
interface Pose {
  tx: number;
  ty: number;
  tz: number;
  angle: number;
  radius: number;
  height: number;
}

const OVERVIEW: Pose = { tx: 0, ty: 6, tz: 0, angle: 0.6, radius: 78, height: 24 };
const HIGH: Pose = { tx: 0, ty: 0, tz: 0, angle: 2.4, radius: 105, height: 62 };

/** A view of a zone from the plaza side, so its beacon and exhibits face the camera. */
function zonePose(id: ZoneId, radius = 26, height = 12, turn = 0): Pose {
  const z = ZONES.find((x) => x.id === id)!;
  const angle = id === "home" ? 0 : Math.atan2(-z.x, -z.z);
  return { tx: z.x, ty: 3, tz: z.z, angle: angle + turn, radius, height };
}

/** Each portfolio section flies the camera to its zone in the city. */
const POSES: Record<string, Pose> = {
  home: OVERVIEW,
  identity: zonePose("home", 20, 7, 0.5),
  about: zonePose("home", 22, 9, -0.7),
  skills: zonePose("skills"),
  projects: zonePose("projects"),
  experience: zonePose("experience"),
  education: zonePose("education", 30, 14),
  certificates: zonePose("certificates", 28, 11),
  focus: HIGH,
  contact: zonePose("contact"),
  footer: OVERVIEW,
};
const ORDER = Object.keys(POSES);

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerpAngle = (a: number, b: number, t: number) => {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
};

/** Reads the page's scroll position as "which section, and how far through it". */
function scrollPose(): Pose {
  const marks: { pose: Pose; top: number }[] = [];
  for (const id of ORDER) {
    const el = id === "footer" ? document.querySelector("footer") : document.getElementById(id);
    if (el) marks.push({ pose: POSES[id]!, top: el.getBoundingClientRect().top + scrollY });
  }
  if (marks.length === 0) return OVERVIEW;
  marks.sort((a, b) => a.top - b.top);
  const focus = scrollY + innerHeight * 0.45;
  let i = 0;
  while (i < marks.length - 1 && marks[i + 1]!.top <= focus) i++;
  const from = marks[i]!;
  const to = marks[i + 1];
  if (!to) return from.pose;
  // Hold on a section's zone while it is being read, then fly to the next one near the boundary.
  const t = smooth(0.55, 1, (focus - from.top) / Math.max(1, to.top - from.top));
  const a = from.pose;
  const b = to.pose;
  return {
    tx: a.tx + (b.tx - a.tx) * t,
    ty: a.ty + (b.ty - a.ty) * t,
    tz: a.tz + (b.tz - a.tz) * t,
    angle: lerpAngle(a.angle, b.angle, t),
    radius: a.radius + (b.radius - a.radius) * t,
    height: a.height + (b.height - a.height) * t,
  };
}

/** Moves the camera toward the scroll pose, with a slow drift and a lean toward the pointer. */
function ScrollCamera({ fps }: { fps: number }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const goal = useRef<Pose>(OVERVIEW);
  const now = useRef<Pose>({ ...OVERVIEW });
  const pointer = useRef({ x: 0, y: 0 });
  const busyUntil = useRef(0);
  const target = useRef(new THREE.Vector3());

  useEffect(() => {
    const update = () => {
      goal.current = scrollPose();
      busyUntil.current = performance.now() + 1500;
    };
    const move = (e: PointerEvent) => {
      pointer.current.x = e.clientX / innerWidth - 0.5;
      pointer.current.y = e.clientY / innerHeight - 0.5;
    };
    update();
    Object.assign(now.current, goal.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    // Sections can change height after load (images, fonts, "show all"): re-measure now and then.
    const id = setInterval(update, 2000);

    // Renders on demand: full rate while the camera is travelling, a calm ambient rate otherwise.
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      const busy = t < busyUntil.current;
      if (busy || t - last >= 1000 / fps) {
        last = t;
        invalidate();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", move);
      clearInterval(id);
      cancelAnimationFrame(raf);
    };
  }, [fps, invalidate]);

  useFrame((state, delta) => {
    const k = 1 - Math.exp(-Math.min(delta, 0.1) * 1.8);
    const n = now.current;
    const g = goal.current;
    n.tx += (g.tx - n.tx) * k;
    n.ty += (g.ty - n.ty) * k;
    n.tz += (g.tz - n.tz) * k;
    n.angle = lerpAngle(n.angle, g.angle, k);
    n.radius += (g.radius - n.radius) * k;
    n.height += (g.height - n.height) * k;

    const time = state.clock.elapsedTime;
    const a = n.angle + Math.sin(time * 0.05) * 0.35 + pointer.current.x * 0.18;
    camera.position.set(n.tx + Math.sin(a) * n.radius, n.height + Math.sin(time * 0.11) * 1.5 - pointer.current.y * 4, n.tz + Math.cos(a) * n.radius);
    target.current.set(n.tx, n.ty, n.tz);
    camera.lookAt(target.current);
  });
  return null;
}

/**
 * The portfolio's background: the explorable city, seen from a camera that follows the visitor's
 * scroll from zone to zone. Paused while hidden or while the full world is open.
 */
export default function CityBackdrop({ labels, paused, light }: { labels: Record<string, string>; paused: boolean; light: boolean }) {
  return (
    <Canvas
      frameloop={paused ? "never" : "demand"}
      dpr={light ? 1 : [1, 1.5]}
      gl={{ antialias: !light, powerPreference: light ? "low-power" : "default", stencil: false }}
      camera={{ fov: 55, near: 0.5, far: 600, position: [0, 24, 78] }}
      onCreated={({ gl }) => gl.domElement.setAttribute("aria-hidden", "true")}
    >
      <color attach="background" args={[FOG]} />
      <fogExp2 attach="fog" args={[FOG, 0.0105]} />
      <hemisphereLight args={["#1c5a40", "#000000", 0.8]} />
      <directionalLight position={[60, 90, 40]} intensity={1} color="#a8ffd8" />
      <WorldClock />
      <City quality="low" labels={labels} lite />
      <ScrollCamera fps={light ? 24 : 40} />
    </Canvas>
  );
}
