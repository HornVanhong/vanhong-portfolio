"use client";
import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useId, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { Locale } from "@/types";
import { layout, SKILL_NODES, zoneById, type Glyph, type Placement } from "../layout";
import { createBeamMaterial, createHologramMaterial, createRackMaterial, worldTime } from "../materials";
import { useWorld } from "../store";
import type { WorldStrings } from "../strings";
import { drawContained, drawLabel, fonts, panelFrame, useCanvasTexture, useImageTexture, useLoadedImage, wrap, type Draw } from "../textures";

export interface ExhibitText {
  lang: Locale;
  t: WorldStrings;
  hero: { hello: string; role1: string; role2: string; headline: string; description: string };
}

const GREEN = "#00ff88";
const glow = (c: string, k = 2) => new THREE.Color(c).multiplyScalar(k);

/* ------------------------------------------ shared ------------------------------------------- */

/** Floor ring under an interactable; it lights up when the visitor can use it. */
function InteractRing({ id, radius = 1.4 }: { id: string; radius?: number }) {
  const near = useWorld((s) => s.nearby === id);
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    const k = near ? 1 + Math.sin(worldTime.value * 6) * 0.06 : 1;
    ref.current.scale.setScalar(k);
  });
  return (
    <mesh ref={ref} rotation-x={-Math.PI / 2} position-y={0.07}>
      <ringGeometry args={[radius, radius + (near ? 0.14 : 0.06), 48]} />
      <meshBasicMaterial color={glow(near ? "#b8ffe0" : GREEN, near ? 3 : 1.2)} transparent opacity={near ? 1 : 0.5} toneMapped={false} />
    </mesh>
  );
}

/** Gentle float and optional spin for hovering objects. */
function Float({ children, speed = 1, amp = 0.15, spin = 0, y = 0 }: { children: ReactNode; speed?: number; amp?: number; spin?: number; y?: number }) {
  const ref = useRef<THREE.Group>(null);
  // A stable per-instance phase, so neighbours do not bob in step.
  const id = useId();
  const phase = useMemo(() => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 1000, 7) / 100, [id]);
  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.position.y = y + Math.sin(worldTime.value * speed + phase) * amp;
    if (spin) ref.current.rotation.y += d * spin;
  });
  return <group ref={ref}>{children}</group>;
}

/** A canvas-drawn holographic screen. */
function Screen({ draw, deps, width, height, px = 1024, brightness = 1 }: { draw: Draw; deps: unknown[]; width: number; height: number; px?: number; brightness?: number }) {
  const texture = useCanvasTexture(draw, px, Math.round((px * height) / width), deps);
  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} depthWrite={false} color={new THREE.Color(brightness, brightness, brightness)} toneMapped={false} />
    </mesh>
  );
}

function Label({ title, sub, width = 3, color = GREEN, y = 0 }: { title: string; sub?: string; width?: number; color?: string; y?: number }) {
  const texture = useCanvasTexture(drawLabel(title, sub, color), 1024, 256, [title, sub, color]);
  return (
    <Billboard position-y={y}>
      <mesh>
        <planeGeometry args={[width, width / 4]} />
        <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

function Pedestal({ radius = 0.9, height = 0.8, sides = 6, color = GREEN }: { radius?: number; height?: number; sides?: number; color?: string }) {
  return (
    <group>
      <mesh position-y={height / 2} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.15, height, sides]} />
        <meshStandardMaterial color="#0b1612" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position-y={height + 0.01} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[radius * 0.75, radius * 0.9, sides]} />
        <meshBasicMaterial color={glow(color, 2.5)} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Emitter({ height = 2.4, radius = 0.8, color = GREEN, y = 0 }: { height?: number; radius?: number; color?: string; y?: number }) {
  const material = useMemo(() => createBeamMaterial(color, 0.5), [color]);
  return (
    <mesh position-y={y + height / 2} material={material}>
      <cylinderGeometry args={[radius, radius * 0.6, height, 24, 1, true]} />
    </mesh>
  );
}

const at = (p: Placement, y = 0) => ({ position: [p.x, y, p.z] as [number, number, number], "rotation-y": p.rotY });

/* ------------------------------------------- HOME -------------------------------------------- */

function shieldShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 1.2);
  s.bezierCurveTo(0.45, 1.0, 0.8, 0.98, 1.0, 1.0);
  s.bezierCurveTo(1.0, 0.2, 0.75, -0.55, 0, -1.1);
  s.bezierCurveTo(-0.75, -0.55, -1.0, 0.2, -1.0, 1.0);
  s.bezierCurveTo(-0.8, 0.98, -0.45, 1.0, 0, 1.2);
  return s;
}

function lockShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.15, 0.25);
  s.lineTo(0.15, 0.25);
  s.lineTo(0.08, -0.05);
  s.lineTo(0.18, -0.4);
  s.lineTo(-0.18, -0.4);
  s.lineTo(-0.08, -0.05);
  s.closePath();
  return s;
}

/** The cybersecurity emblem: an extruded shield with a keyhole, as solid glow and wireframe. */
function ShieldEmblem({ scale = 1, color = GREEN }: { scale?: number; color?: string }) {
  const geometry = useMemo(() => {
    const shape = shieldShape();
    shape.holes.push(lockShape());
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 24 });
    g.center();
    return g;
  }, []);
  return (
    <group scale={scale}>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color="#03140b" emissive={color} emissiveIntensity={0.9} metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh geometry={geometry} scale={1.06}>
        <meshBasicMaterial color={glow(color, 2.4)} wireframe transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  );
}

function HomeZone({ text }: { text: ExhibitText }) {
  const { home } = layout;
  const avatar = useImageTexture("/images/profle/VH_Profile_cutout_full.webp", 720);
  const holo = useMemo(() => (avatar ? createHologramMaterial("#7dffc0", avatar, 1.25) : null), [avatar]);
  const rings = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (!rings.current) return;
    rings.current.children.forEach((c, i) => (c.rotation.z += d * (i % 2 ? -0.5 : 0.35)));
  });

  const name = profile.displayName[text.lang].toUpperCase();
  const intro: Draw = (ctx, w, h) => {
    panelFrame(ctx, w, h);
    ctx.fillStyle = GREEN;
    ctx.font = `600 34px ${fonts.mono}`;
    ctx.fillText("root@vanhong:~$ cat intro.txt", 60, 56);
    ctx.fillStyle = "#e8fff2";
    ctx.font = `700 64px ${fonts.display}`;
    wrap(ctx, text.hero.headline, w - 120, 2).forEach((l, i) => ctx.fillText(l, 60, 130 + i * 76));
    ctx.fillStyle = "#b7cbbf";
    ctx.font = `400 38px ${fonts.sans}`;
    wrap(ctx, text.hero.description, w - 120, 6).forEach((l, i) => ctx.fillText(l, 60, 320 + i * 54));
  };
  const stats: Draw = (ctx, w, h) => {
    panelFrame(ctx, w, h, "#00f0ff");
    ctx.fillStyle = "#00f0ff";
    ctx.font = `600 34px ${fonts.mono}`;
    ctx.fillText("> SYSTEM IDENTITY", 60, 56);
    ctx.font = `500 40px ${fonts.mono}`;
    profile.terminal.forEach((row, i) => {
      ctx.fillStyle = "#7d9a8a";
      ctx.fillText(row.key.padEnd(9, " "), 60, 130 + i * 62);
      ctx.fillStyle = "#e8fff2";
      ctx.fillText(row.value, 300, 130 + i * 62);
    });
    const counts = [
      [text.t.zones.projects, projects.length],
      [text.t.zones.skills, skillCategories.reduce((n, c) => n + c.skills.length, 0)],
      [text.t.zones.certificates, certificates.length],
    ] as const;
    counts.forEach(([label, n], i) => {
      const x = 60 + i * ((w - 120) / 3);
      ctx.fillStyle = GREEN;
      ctx.font = `700 92px ${fonts.display}`;
      ctx.fillText(String(n).padStart(2, "0"), x, 470);
      ctx.fillStyle = "#b7cbbf";
      ctx.font = `500 30px ${fonts.mono}`;
      ctx.fillText(label.toUpperCase(), x, 572);
    });
  };

  return (
    <group>
      <group position={[home.avatar.x, 0, home.avatar.z]}>
        <Pedestal radius={2} height={0.6} sides={8} />
        <Emitter height={4.6} radius={1.5} y={0.6} />
        {holo && (
          <Billboard position-y={2.45}>
            <mesh material={holo}>
              <planeGeometry args={[3.6, 3.6]} />
            </mesh>
          </Billboard>
        )}
        <group ref={rings} position-y={2.4}>
          {[1.8, 2.1, 2.4].map((r, i) => (
            <mesh key={r} rotation-x={Math.PI / 2 + (i - 1) * 0.35}>
              <torusGeometry args={[r, 0.02, 8, 96, Math.PI * (1.2 + i * 0.25)]} />
              <meshBasicMaterial color={glow(i === 1 ? "#00f0ff" : GREEN, 2.5)} toneMapped={false} />
            </mesh>
          ))}
        </group>
        <Label title={name} sub={`${text.hero.role1} | ${text.hero.role2}`} width={6.4} y={5.15} />
        <InteractRing id="about" radius={2.9} />
      </group>
      <group {...at(home.intro, 0)}>
        <Float y={2.6} amp={0.08}>
          <Screen draw={intro} deps={[text.lang]} width={4.6} height={2.9} />
        </Float>
        <Emitter height={1.6} radius={0.5} />
      </group>
      <group {...at(home.stats, 0)}>
        <Float y={2.6} amp={0.08} speed={1.2}>
          <Screen draw={stats} deps={[text.lang]} width={4.6} height={2.9} />
        </Float>
        <Emitter height={1.6} radius={0.5} color="#00f0ff" />
      </group>
      <Float y={17} amp={0.6} speed={0.5} spin={0.3}>
        <ShieldEmblem scale={3.2} />
      </Float>
    </group>
  );
}

/* ------------------------------------------ SKILLS ------------------------------------------- */

/** Infinity loop for DevOps, sampled into a closed spline. */
const lemniscate = new THREE.CatmullRomCurve3(
  Array.from({ length: 64 }, (_, i) => {
    const a = (i / 64) * Math.PI * 2;
    const d = 1 + Math.sin(a) ** 2;
    return new THREE.Vector3((0.9 * Math.cos(a)) / d, (0.9 * Math.sin(a) * Math.cos(a)) / d, 0.12 * Math.sin(a * 2));
  }),
  true,
);

function GlyphMesh({ glyph, color }: { glyph: Glyph; color: string }) {
  const solid = <meshStandardMaterial color="#03140b" emissive={color} emissiveIntensity={1.4} metalness={0.5} roughness={0.3} />;
  const wire = <meshBasicMaterial color={glow(color, 2.2)} wireframe transparent opacity={0.45} toneMapped={false} />;
  const logo = useImageTexture(glyph === "python" ? "/images/tools/python.webp" : glyph === "javascript" ? "/images/tools/javascript.webp" : null, 128);
  const code = useCanvasTexture(
    (ctx, w, h) => {
      if (glyph !== "code") return;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${h * 0.6}px ${fonts.mono}`;
      ctx.shadowColor = color;
      ctx.shadowBlur = 20;
      ctx.fillStyle = "#e8fff2";
      ctx.fillText("</>", w / 2, h / 2);
    },
    256,
    256,
    [glyph],
  );
  const network = useMemo(() => {
    if (glyph !== "network") return [];
    const g = new THREE.IcosahedronGeometry(0.85, 0);
    const pos = g.getAttribute("position");
    const seen = new Map<string, THREE.Vector3>();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      seen.set(v.toArray().map((n) => n.toFixed(2)).join(","), v);
    }
    g.dispose();
    return [...seen.values()];
  }, [glyph]);

  switch (glyph) {
    case "shield":
      return <ShieldEmblem scale={0.75} color={color} />;
    case "target":
      return (
        <group>
          {[0.75, 0.45].map((r) => (
            <mesh key={r}>
              <torusGeometry args={[r, 0.05, 12, 64]} />
              {solid}
            </mesh>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} rotation-z={(i * Math.PI) / 2} position={[Math.cos((i * Math.PI) / 2) * 0.75, Math.sin((i * Math.PI) / 2) * 0.75, 0]}>
              <boxGeometry args={[0.45, 0.06, 0.06]} />
              {solid}
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshBasicMaterial color={glow("#ff4d6d", 3)} toneMapped={false} />
          </mesh>
        </group>
      );
    case "network":
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[0.85, 0]} />
            {wire}
          </mesh>
          {network.map((v, i) => (
            <mesh key={i} position={v}>
              <sphereGeometry args={[0.09, 12, 12]} />
              {solid}
            </mesh>
          ))}
        </group>
      );
    case "python":
    case "javascript":
      return (
        <group>
          <mesh rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.8, 0.8, 0.14, 6]} />
            <meshStandardMaterial color="#04120b" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.8, 0.04, 8, 6]} />
            {solid}
          </mesh>
          {logo &&
            [0.08, -0.08].map((z) => (
              <mesh key={z} position-z={z} rotation-y={z < 0 ? Math.PI : 0}>
                <planeGeometry args={[0.95, 0.95]} />
                <meshBasicMaterial map={logo} transparent toneMapped={false} />
              </mesh>
            ))}
        </group>
      );
    case "ai":
      return (
        <group>
          <mesh>
            <torusKnotGeometry args={[0.5, 0.14, 160, 16, 2, 3]} />
            {solid}
          </mesh>
          <mesh scale={1.15}>
            <icosahedronGeometry args={[0.8, 1]} />
            {wire}
          </mesh>
        </group>
      );
    case "devops":
      return (
        <mesh>
          <tubeGeometry args={[lemniscate, 160, 0.09, 12, true]} />
          {solid}
        </mesh>
      );
    case "code":
      return (
        <group>
          <mesh>
            <planeGeometry args={[1.4, 1.4]} />
            <meshBasicMaterial map={code} transparent side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
          <mesh>
            <octahedronGeometry args={[1.05, 0]} />
            {wire}
          </mesh>
        </group>
      );
  }
}

function SkillsZone() {
  const color = zoneById("skills").color;
  return (
    <group>
      {layout.skills.map((p, i) => {
        const node = SKILL_NODES[i]!;
        return (
          <group key={node.key} {...at(p)}>
            <Pedestal radius={0.8} color={color} />
            <Emitter height={1.6} radius={0.55} color={color} y={0.8} />
            <Float y={2.4} amp={0.18} spin={0.6} speed={1.4}>
              <GlyphMesh glyph={node.glyph} color={color} />
            </Float>
            <Label title={node.title} width={3} color={color} y={3.8} />
            <InteractRing id={`skill:${node.key}`} radius={1.5} />
          </group>
        );
      })}
    </group>
  );
}

/* ----------------------------------------- PROJECTS ------------------------------------------ */

function FrameBorder({ width, height, color = GREEN, k = 2.4 }: { width: number; height: number; color?: string; k?: number }) {
  const c = glow(color, k);
  const t = 0.05;
  return (
    <group>
      {(
        [
        [0, height / 2, width + t, t],
        [0, -height / 2, width + t, t],
        [width / 2, 0, t, height],
        [-width / 2, 0, t, height],
        ] as [number, number, number, number][]
      ).map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.01]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial color={c} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectExhibit({ index, p, text, high }: { index: number; p: Placement; text: ExhibitText; high: boolean }) {
  const project = projects[index];
  const thumb = useImageTexture(project?.thumbnail ?? null, high ? 1024 : 640);
  const id = project ? `project:${project.slug}` : `reserved:${index}`;
  const classified: Draw = (ctx, w, h) => {
    ctx.fillStyle = "rgba(20, 2, 8, 0.7)";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255, 77, 109, 0.35)";
    ctx.lineWidth = 6;
    for (let x = -h; x < w; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + h, 0);
      ctx.stroke();
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ff4d6d";
    ctx.shadowColor = "#ff4d6d";
    ctx.shadowBlur = 20;
    ctx.font = `700 ${h * 0.2}px ${fonts.display}`;
    ctx.fillText(text.t.classified, w / 2, h * 0.45);
    ctx.shadowBlur = 0;
    ctx.font = `500 ${h * 0.07}px ${fonts.mono}`;
    ctx.fillText("ACCESS LEVEL: PENDING", w / 2, h * 0.68);
  };
  const W = 3.4;
  const H = project?.thumbnail && thumb ? W * ((thumb.image as HTMLCanvasElement).height / (thumb.image as HTMLCanvasElement).width) : W * 0.5625;
  return (
    <group {...at(p)}>
      <Pedestal radius={1} height={1} sides={12} />
      <Emitter height={1.6} radius={0.9} y={1} />
      <Float y={3.2} amp={0.1}>
        {project ? (
          thumb && (
            <mesh>
              <planeGeometry args={[W, H]} />
              <meshBasicMaterial map={thumb} side={THREE.DoubleSide} toneMapped={false} color={new THREE.Color(0.85, 0.85, 0.85)} />
            </mesh>
          )
        ) : (
          <Screen draw={classified} deps={[text.t.classified]} width={W} height={W * 0.5625} px={768} />
        )}
        <FrameBorder width={W} height={H} color={project ? GREEN : "#ff4d6d"} />
      </Float>
      <Label title={project?.title ?? text.t.classified} sub={project?.category[text.lang].toUpperCase()} width={3.6} y={1.75} color={project ? GREEN : "#ff4d6d"} />
      <InteractRing id={id} radius={1.7} />
    </group>
  );
}

/* --------------------------------------- EXPERIENCE ------------------------------------------ */

function TimelinePanel({ entry, p, text, color, width, height, id }: { entry: (typeof experience)[number]; p: Placement; text: ExhibitText; color: string; width: number; height: number; id: string }) {
  const logo = useLoadedImage(entry.logo);
  const draw: Draw = (ctx, w, h) => {
    panelFrame(ctx, w, h, color);
    if (logo) {
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fillRect(60, 60, 150, 150);
      drawContained(ctx, logo, 70, 70, 130, 130);
    }
    ctx.fillStyle = color;
    ctx.font = `600 30px ${fonts.mono}`;
    ctx.fillText(entry.period?.[text.lang] ?? "", 240, 70);
    ctx.fillStyle = "#e8fff2";
    ctx.font = `700 52px ${fonts.display}`;
    wrap(ctx, entry.title[text.lang], w - 300, 2).forEach((l, i) => ctx.fillText(l, 240, 112 + i * 60));
    ctx.fillStyle = "#b7cbbf";
    ctx.font = `500 34px ${fonts.sans}`;
    wrap(ctx, entry.org, w - 300, 1).forEach((l) => ctx.fillText(l, 240, 240));
    ctx.font = `400 33px ${fonts.sans}`;
    let y = 320;
    for (const point of entry.points) {
      if (y > h - 70) break;
      ctx.fillStyle = color;
      ctx.fillRect(64, y + 14, 12, 12);
      ctx.fillStyle = "#d6e8dd";
      ctx.fillText(wrap(ctx, point[text.lang], w - 160, 1)[0] ?? "", 96, y);
      y += 50;
    }
  };
  return (
    <group {...at(p)}>
      <Float y={height / 2 + 0.7} amp={0.06}>
        <Screen draw={draw} deps={[text.lang, logo]} width={width} height={height} />
      </Float>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (width / 2 - 0.2), 0.35, 0]} castShadow>
          <boxGeometry args={[0.12, 0.7, 0.12]} />
          <meshStandardMaterial color="#0b1612" emissive={color} emissiveIntensity={0.6} metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <mesh position-y={0.08} receiveShadow>
        <boxGeometry args={[width, 0.16, 0.6]} />
        <meshStandardMaterial color="#0b1612" metalness={0.85} roughness={0.3} />
      </mesh>
      <InteractRing id={id} radius={1.8} />
    </group>
  );
}

function ExperienceZone({ text }: { text: ExhibitText }) {
  const color = zoneById("experience").color;
  return (
    <group>
      {layout.experienceSpots.map((p, i) => (
        <TimelinePanel key={experience[i]!.id} entry={experience[i]!} id={`experience:${experience[i]!.id}`} p={p} text={text} color={color} width={4.2} height={2.7} />
      ))}
      {layout.experienceRacks.map((p, i) => (
        <Rack key={i} p={p} />
      ))}
    </group>
  );
}

/* ---------------------------------------- EDUCATION ------------------------------------------ */

function EducationZone({ text }: { text: ExhibitText }) {
  const zone = zoneById("education");
  const dome = useMemo(() => createHologramMaterial("#00f0ff", null, 0.12), []);
  return (
    <group>
      <mesh position={[zone.x, 0, zone.z]} material={dome}>
        <sphereGeometry args={[12.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[zone.x, 0, zone.z]}>
        <sphereGeometry args={[12.65, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color={glow("#00f0ff", 1.4)} wireframe transparent opacity={0.18} toneMapped={false} />
      </mesh>
      {layout.pillars.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh position-y={3} castShadow>
            <cylinderGeometry args={[0.4, 0.5, 6, 8]} />
            <meshStandardMaterial color="#0b1612" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position-y={3}>
            <cylinderGeometry args={[0.42, 0.52, 5.6, 8, 1, true]} />
            <meshBasicMaterial color={glow("#00f0ff", 1.6)} wireframe toneMapped={false} />
          </mesh>
        </group>
      ))}
      <Float y={6.5} amp={0.3} spin={0.4} speed={0.7}>
        <group position={[zone.x, 0, zone.z]}>
          <mesh>
            <octahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color="#03140b" emissive="#00f0ff" emissiveIntensity={1.4} metalness={0.5} roughness={0.2} />
          </mesh>
          <mesh scale={1.5}>
            <octahedronGeometry args={[1.1, 0]} />
            <meshBasicMaterial color={glow("#00f0ff", 2)} wireframe transparent opacity={0.4} toneMapped={false} />
          </mesh>
        </group>
      </Float>
      {layout.educationSpots.map((p, i) => (
        <TimelinePanel key={education[i]!.id} entry={education[i]!} id={`education:${education[i]!.id}`} p={p} text={text} color="#00f0ff" width={3.4} height={2.3} />
      ))}
    </group>
  );
}

/* --------------------------------------- CERTIFICATES ---------------------------------------- */

function CertificateFrame({ index, p, high }: { index: number; p: Placement; high: boolean }) {
  const cert = certificates[index]!;
  const texture = useImageTexture(`/images/certificates/${cert.id}.webp`, high ? 640 : 400);
  const aspect = cert.width / cert.height;
  const H = aspect >= 1 ? Math.min(1.55, 2.0 / aspect) : 1.9;
  const W = H * aspect;
  const plate: Draw = (ctx, w, h) => {
    ctx.fillStyle = "rgba(2, 12, 7, 0.85)";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#b6ff3c";
    ctx.fillRect(0, 0, 10, h);
    ctx.fillStyle = "#e8fff2";
    ctx.font = `700 34px ${fonts.display}`;
    wrap(ctx, cert.title, w - 50, 2).forEach((l, i) => ctx.fillText(l, 30, 18 + i * 40));
    ctx.fillStyle = "#9fb5a8";
    ctx.font = `500 24px ${fonts.mono}`;
    ctx.fillText(`${cert.issuer.slice(0, 38)} · ${cert.date.slice(0, 7)}`, 30, h - 40);
  };
  return (
    <group {...at(p)}>
      <mesh position={[0, 1.85, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 3.7, 0.25]} />
        <meshStandardMaterial color="#08110d" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, 3.62, -0.03]}>
        <boxGeometry args={[2.0, 0.05, 0.05]} />
        <meshBasicMaterial color={glow("#b6ff3c", 3)} toneMapped={false} />
      </mesh>
      <group position-y={2.3}>
        {texture && (
          <mesh position-z={0}>
            <planeGeometry args={[W, H]} />
            <meshBasicMaterial map={texture} toneMapped={false} color={new THREE.Color(0.82, 0.82, 0.82)} />
          </mesh>
        )}
        <FrameBorder width={W + 0.08} height={H + 0.08} color="#b6ff3c" k={1.6} />
      </group>
      <group position={[0, 0.85, 0]}>
        <Screen draw={plate} deps={[cert.id]} width={2} height={0.55} px={720} />
      </group>
      <InteractRing id={`certificate:${cert.id}`} radius={1.1} />
    </group>
  );
}

/* ------------------------------------------ CONTACT ------------------------------------------ */

function Rack({ p }: { p: Placement }) {
  const leds = useMemo(() => createRackMaterial(), []);
  return (
    <group {...at(p)}>
      <mesh position-y={1.4} castShadow receiveShadow>
        <boxGeometry args={[1.3, 2.8, 1.1]} />
        <meshStandardMaterial color="#070d0a" metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.4, 0.56]} material={leds}>
        <planeGeometry args={[1.1, 2.6]} />
      </mesh>
    </group>
  );
}

function ContactZone({ text }: { text: ExhibitText }) {
  const p = layout.terminal;
  const handle = (url: string | null) => (url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "—");
  const screen: Draw = (ctx, w, h) => {
    ctx.fillStyle = "#010604";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = GREEN;
    ctx.font = `700 46px ${fonts.mono}`;
    ctx.fillText("VH//SECURE_CHANNEL v2.6", 50, 40);
    ctx.fillStyle = "#7d9a8a";
    ctx.font = `500 30px ${fonts.mono}`;
    ctx.fillText("connection: encrypted · status: open", 50, 104);
    const rows: [string, string][] = [
      ["EMAIL", profile.email ?? "—"],
      ["GITHUB", handle(profile.social.github)],
      ["LINKEDIN", handle(profile.social.linkedin)],
      ["TELEGRAM", handle(profile.social.telegram)],
      ["YOUTUBE", handle(profile.social.youtube)],
    ];
    ctx.font = `500 34px ${fonts.mono}`;
    rows.forEach(([k, v], i) => {
      ctx.fillStyle = GREEN;
      ctx.fillText(`> ${k}`, 50, 180 + i * 62);
      ctx.fillStyle = "#e8fff2";
      ctx.fillText(v.slice(0, 40), 330, 180 + i * 62);
    });
    ctx.fillStyle = GREEN;
    ctx.fillText(`root@vanhong:~$ ${text.t.explore.toUpperCase()} [E]_`, 50, h - 80);
  };
  return (
    <group>
      <group {...at(p)}>
        {/* Desk */}
        <mesh position-y={0.5} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1, 1.2]} />
          <meshStandardMaterial color="#0a1410" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.005, 0.2]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[1.4, 0.45]} />
          <meshBasicMaterial color={glow(GREEN, 0.9)} transparent opacity={0.5} toneMapped={false} />
        </mesh>
        {/* Monitor */}
        <mesh position={[0, 1.3, -0.35]}>
          <boxGeometry args={[0.12, 0.6, 0.12]} />
          <meshStandardMaterial color="#0a1410" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 2.15, -0.4]} castShadow>
          <boxGeometry args={[2.5, 1.5, 0.12]} />
          <meshStandardMaterial color="#050a08" metalness={0.9} roughness={0.25} />
        </mesh>
        <group position={[0, 2.15, -0.33]}>
          <Screen draw={screen} deps={[text.lang]} width={2.35} height={1.36} brightness={1.1} />
        </group>
        <FloatingSocials />
        <InteractRing id="contact" radius={2.2} />
      </group>
      {layout.racks.map((r, i) => (
        <Rack key={i} p={r} />
      ))}
    </group>
  );
}

/** Small glowing envelope / signal glyphs orbiting above the terminal. */
function FloatingSocials() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (group.current) group.current.rotation.y += d * 0.5;
  });
  return (
    <group ref={group} position-y={3.6}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.3, Math.sin(i) * 0.2, Math.sin(a) * 1.3]}>
            <octahedronGeometry args={[0.16]} />
            <meshBasicMaterial color={glow(i % 2 ? "#00f0ff" : GREEN, 2.5)} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

/* --------------------------------------------------------------------------------------------- */

export function Exhibits({ text, quality }: { text: ExhibitText; quality: "high" | "low" }) {
  const high = quality === "high";
  return (
    <group>
      <HomeZone text={text} />
      <SkillsZone />
      {layout.projectSpots.map((p, i) => (
        <ProjectExhibit key={i} index={i} p={p} text={text} high={high} />
      ))}
      <ExperienceZone text={text} />
      <EducationZone text={text} />
      {layout.certificateSpots.map((p, i) => (
        <CertificateFrame key={certificates[i]!.id} index={i} p={p} high={high} />
      ))}
      <ContactZone text={text} />
    </group>
  );
}
