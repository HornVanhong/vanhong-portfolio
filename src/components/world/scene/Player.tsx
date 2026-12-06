"use client";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { canPlay, playSound } from "@/lib/sound";
import { EYE_HEIGHT, layout, PLAYER_RADIUS, ZONE_RADIUS, ZONES, zoneSpawn, type ZoneId } from "../layout";
import { resolve } from "../physics";
import { getWorld, input, player, setWorld, travel } from "../store";

const WALK = 5.5;
const SPRINT = 10.5;
const JUMP = 6.4;
const GRAVITY = 20;
const MOUSE = 0.0022;
const TOUCH = 0.005;
const PITCH_LIMIT = 1.45;
const BASE_FOV = 70;

/** Where the camera wants to look; mouse and touch move these, the camera eases toward them. */
const look = { yaw: 0, pitch: 0 };

const typing = (el: EventTarget | null) => {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
};

/** Opens the panel for whatever the player is near. */
export function interact() {
  const s = getWorld();
  if (s.phase !== "playing" || s.panel || !s.nearby) return;
  setWorld({ panel: s.nearby, help: false });
  if (document.pointerLockElement) document.exitPointerLock();
  if (canPlay()) playSound("open");
}

export function closePanel() {
  if (!getWorld().panel) return;
  setWorld({ panel: null });
  if (canPlay()) playSound("close");
}

export function requestTravel(zone: ZoneId) {
  const s = getWorld();
  if (s.phase !== "playing" || input.cinematic) return;
  setWorld({ panel: null, help: false });
  travel.target = zone;
}

/** Locks the mouse to the canvas for free look; ignored where pointer lock is unsupported. */
export function lockPointer(el: HTMLElement) {
  if (getWorld().touch || !el.requestPointerLock) return;
  try {
    const result = el.requestPointerLock() as unknown as Promise<void> | undefined;
    result?.catch?.(() => {});
  } catch {
    // Not allowed here (e.g. inside a frame): drag-to-look still works.
  }
}

const shortAngle = (from: number, to: number) => {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

export function Player() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const gl = useThree((s) => s.gl);
  const vel = useRef(new THREE.Vector2());
  const vy = useRef(0);
  const grounded = useRef(true);
  const bob = useRef(0);
  const frame = useRef(0);
  const phase = useRef(getWorld().phase);

  // Start pose.
  useEffect(() => {
    const spawn = zoneSpawn("home");
    Object.assign(player, { x: spawn.x, z: spawn.z, y: 0, yaw: spawn.yaw, pitch: 0 });
    look.yaw = spawn.yaw;
    look.pitch = 0;
  }, []);

  // Keyboard, mouse and touch.
  useEffect(() => {
    const el = gl.domElement;

    const down = (e: KeyboardEvent) => {
      if (typing(e.target)) return;
      const s = getWorld();
      if (e.code === "Escape") {
        if (s.panel) closePanel();
        else if (s.help) setWorld({ help: false });
        return;
      }
      if (e.code === "KeyE" || e.code === "Enter") {
        if (s.panel && e.code === "KeyE") closePanel();
        else if (!s.panel && e.code === "KeyE") interact();
        return;
      }
      if (s.panel) return;
      if (/^Digit[1-7]$/.test(e.code)) {
        requestTravel(ZONES[Number(e.code.slice(5)) - 1]!.id);
        return;
      }
      if (e.code === "Space") {
        input.jump = true;
        e.preventDefault();
      }
      if (e.code.startsWith("Arrow")) e.preventDefault();
      input.keys.add(e.code);
    };
    const up = (e: KeyboardEvent) => input.keys.delete(e.code);
    const blur = () => input.keys.clear();

    const mouse = (e: MouseEvent) => {
      if (document.pointerLockElement !== el) return;
      // Some browsers report a large jump on the first event after locking.
      if (Math.abs(e.movementX) > 300 || Math.abs(e.movementY) > 300) return;
      input.lookX += e.movementX * MOUSE;
      input.lookY += e.movementY * MOUSE;
    };
    const lockChange = () => setWorld({ locked: document.pointerLockElement === el });

    // Drag to look: touch everywhere, and the mouse when the pointer is not locked.
    let dragId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    const pdown = (e: PointerEvent) => {
      const s = getWorld();
      if (s.phase !== "playing" || s.panel) return;
      if (e.pointerType === "mouse" && !s.touch) lockPointer(el);
      dragId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const pmove = (e: PointerEvent) => {
      if (e.pointerId !== dragId || document.pointerLockElement === el) return;
      const k = e.pointerType === "mouse" ? MOUSE : TOUCH;
      input.lookX += (e.clientX - lastX) * k;
      input.lookY += (e.clientY - lastY) * k;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const pup = (e: PointerEvent) => {
      if (e.pointerId === dragId) dragId = null;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    document.addEventListener("mousemove", mouse);
    document.addEventListener("pointerlockchange", lockChange);
    el.addEventListener("pointerdown", pdown);
    window.addEventListener("pointermove", pmove);
    window.addEventListener("pointerup", pup);
    window.addEventListener("pointercancel", pup);
    el.style.touchAction = "none";
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      document.removeEventListener("mousemove", mouse);
      document.removeEventListener("pointerlockchange", lockChange);
      el.removeEventListener("pointerdown", pdown);
      window.removeEventListener("pointermove", pmove);
      window.removeEventListener("pointerup", pup);
      window.removeEventListener("pointercancel", pup);
      if (document.pointerLockElement === el) document.exitPointerLock();
      input.keys.clear();
    };
  }, [gl]);

  /** Scripted camera flight, used for the entrance and for fast travel. */
  const fly = (to: { x: number; z: number; yaw: number }, from: { x: number; y: number; z: number; yaw: number; pitch: number }, duration: number, arc: number, done?: () => void) => {
    input.cinematic = true;
    const turn = shortAngle(from.yaw, to.yaw);
    const state = { p: 0 };
    vel.current.set(0, 0);
    gsap.to(state, {
      p: 1,
      duration,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = state.p;
        player.x = from.x + (to.x - from.x) * p;
        player.z = from.z + (to.z - from.z) * p;
        player.y = from.y * (1 - p) + Math.sin(p * Math.PI) * arc;
        player.yaw = from.yaw + turn * p;
        player.pitch = from.pitch * (1 - p) - Math.sin(p * Math.PI) * (arc > 0 ? 0.45 : 0);
      },
      onComplete: () => {
        look.yaw = player.yaw;
        look.pitch = player.pitch = 0;
        player.y = 0;
        vy.current = 0;
        input.cinematic = false;
        input.lookX = input.lookY = 0;
        done?.();
      },
    });
  };

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const s = getWorld();

    // Entrance: swoop down from above the city to the plaza.
    if (s.phase === "intro" && phase.current !== "intro") {
      const spawn = zoneSpawn("home");
      fly(spawn, { x: 0, y: 55, z: 80, yaw: 0, pitch: -0.55 }, 2.8, 0, () => setWorld({ phase: "playing" }));
    }
    phase.current = s.phase;

    if (travel.target && !input.cinematic && s.phase === "playing") {
      const target = zoneSpawn(travel.target);
      travel.target = null;
      if (canPlay()) playSound("data");
      fly(target, { ...player }, 1.7, 18);
    }

    const active = s.phase === "playing" && !s.panel && !input.cinematic;

    if (!input.cinematic) {
      if (active) {
        look.yaw -= input.lookX;
        look.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, look.pitch - input.lookY));
      }
      input.lookX = input.lookY = 0;
      // Ease toward the target for smooth, stable look.
      const k = 1 - Math.exp(-dt * 28);
      player.yaw += (look.yaw - player.yaw) * k;
      player.pitch += (look.pitch - player.pitch) * k;

      // Movement intent from keys and the touch joystick.
      const keys = input.keys;
      let fwd = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - input.joyY;
      let side = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0) + input.joyX;
      if (!active) fwd = side = 0;
      const mag = Math.hypot(fwd, side);
      if (mag > 1) {
        fwd /= mag;
        side /= mag;
      }
      const sprint = keys.has("ShiftLeft") || keys.has("ShiftRight") || Math.hypot(input.joyX, input.joyY) > 0.92;
      const speed = sprint ? SPRINT : WALK;
      const sin = Math.sin(player.yaw);
      const cos = Math.cos(player.yaw);
      const tx = (-sin * fwd + cos * side) * speed;
      const tz = (-cos * fwd - sin * side) * speed;
      const accel = 1 - Math.exp(-dt * (grounded.current ? 11 : 2.5));
      vel.current.x += (tx - vel.current.x) * accel;
      vel.current.y += (tz - vel.current.y) * accel;

      const [nx, nz] = resolve(player.x + vel.current.x * dt, player.z + vel.current.y * dt, PLAYER_RADIUS);
      // Slide along walls: keep only the motion that actually happened.
      if (dt > 0) {
        vel.current.x = (nx - player.x) / dt;
        vel.current.y = (nz - player.z) / dt;
      }
      player.x = nx;
      player.z = nz;

      // Jump and gravity.
      if (input.jump && grounded.current && active) {
        vy.current = JUMP;
        grounded.current = false;
        if (canPlay()) playSound("type");
      }
      input.jump = false;
      vy.current -= GRAVITY * dt;
      player.y += vy.current * dt;
      if (player.y <= 0) {
        player.y = 0;
        vy.current = 0;
        grounded.current = true;
      }

      // Head bob while walking.
      const moving = Math.hypot(vel.current.x, vel.current.y);
      if (grounded.current && moving > 0.5) bob.current += dt * moving * 1.15;
      else bob.current += (Math.round(bob.current / Math.PI) * Math.PI - bob.current) * Math.min(1, dt * 8);

      // A slightly wider view when sprinting.
      const fov = BASE_FOV + (sprint && moving > WALK + 0.5 ? 8 : 0);
      if (Math.abs(camera.fov - fov) > 0.05) {
        camera.fov += (fov - camera.fov) * Math.min(1, dt * 6);
        camera.updateProjectionMatrix();
      }
    }

    const bobY = Math.sin(bob.current * 2) * 0.045;
    camera.position.set(player.x, EYE_HEIGHT + player.y + bobY, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0, "YXZ");

    // What can be used from here, a few times a second.
    if (++frame.current % 4 === 0 && s.phase === "playing") {
      let best: string | null = null;
      let bestScore = Infinity;
      const fx = -Math.sin(player.yaw);
      const fz = -Math.cos(player.yaw);
      for (const it of layout.interactables) {
        const dx = it.x - player.x;
        const dz = it.z - player.z;
        const d = Math.hypot(dx, dz);
        if (d > it.range) continue;
        const facing = d < 1e-3 ? 1 : (dx * fx + dz * fz) / d;
        if (facing < 0.25 && d > 1.8) continue;
        const score = d - facing * 1.5;
        if (score < bestScore) {
          bestScore = score;
          best = it.id;
        }
      }
      if (best !== s.nearby) {
        setWorld({ nearby: best });
        if (best && canPlay()) playSound("ping");
      }

      let zone: ZoneId | "city" = "city";
      for (const z of ZONES) if (Math.hypot(player.x - z.x, player.z - z.z) < ZONE_RADIUS + 1) zone = z.id;
      if (zone !== s.zone) {
        setWorld({ zone });
        if (zone !== "city" && canPlay()) playSound("scan");
      }
    }
  });

  return null;
}
