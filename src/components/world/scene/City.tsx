"use client";
import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { layout, rng, WORLD_RADIUS, ZONE_RADIUS, ZONES, type Building } from "../layout";
import {
  createBeamMaterial,
  createBuildingMaterial,
  createGroundMaterial,
  createHologramMaterial,
  createRoadMaterial,
  createScreenMaterial,
  worldTime,
} from "../materials";
import { drawLabel, useCanvasTexture } from "../textures";

/** Advances the shared shader clock once per frame. */
export function WorldClock() {
  useFrame((_, delta) => {
    worldTime.value += Math.min(delta, 0.1);
  });
  return null;
}

const box = new THREE.BoxGeometry(1, 1, 1);

/** All towers in one draw call each: the walkable blocks and the distant skyline. */
function Towers({ items, castShadow, trim = 1 }: { items: Building[]; castShadow: boolean; trim?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const material = useMemo(() => createBuildingMaterial(trim), [trim]);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const m = new THREE.Matrix4();
    items.forEach((b, i) => {
      m.compose(new THREE.Vector3(b.x, b.h / 2, b.z), new THREE.Quaternion(), new THREE.Vector3(b.w, b.h, b.d));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  useLayoutEffect(() => () => material.dispose(), [material]);
  return <instancedMesh ref={ref} args={[box, material, items.length]} castShadow={castShadow} receiveShadow frustumCulled={false} />;
}

/** Roof antennas with blinking aviation lights on the taller towers. */
function Antennas({ items }: { items: Building[] }) {
  const tall = useMemo(() => items.filter((b) => b.h > 26), [items]);
  const mast = useRef<THREE.InstancedMesh>(null);
  const light = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    tall.forEach((b, i) => {
      m.compose(new THREE.Vector3(b.x, b.h + 2, b.z), new THREE.Quaternion(), new THREE.Vector3(0.12, 4, 0.12));
      mast.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(b.x, b.h + 4.1, b.z), new THREE.Quaternion(), new THREE.Vector3(0.35, 0.35, 0.35));
      light.current!.setMatrixAt(i, m);
    });
    mast.current!.instanceMatrix.needsUpdate = true;
    light.current!.instanceMatrix.needsUpdate = true;
  }, [tall]);
  const blink = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    if (blink.current) blink.current.opacity = worldTime.value % 1.6 < 0.4 ? 1 : 0.15;
  });
  return (
    <>
      <instancedMesh ref={mast} args={[box, undefined, tall.length]} frustumCulled={false}>
        <meshStandardMaterial color="#14221c" metalness={0.8} roughness={0.4} />
      </instancedMesh>
      <instancedMesh ref={light} args={[box, undefined, tall.length]} frustumCulled={false}>
        <meshBasicMaterial ref={blink} color={new THREE.Color("#ff3355").multiplyScalar(3)} transparent toneMapped={false} />
      </instancedMesh>
    </>
  );
}

export function Ground() {
  const material = useMemo(() => createGroundMaterial(), []);
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow material={material}>
      <planeGeometry args={[700, 700]} />
    </mesh>
  );
}

/** Glowing roads from the plaza to each zone. */
function Roads() {
  return (
    <>
      {layout.roads.map((r) => {
        const dx = r.x2 - r.x1;
        const dz = r.z2 - r.z1;
        const length = Math.hypot(dx, dz);
        return <Road key={r.id} x={(r.x1 + r.x2) / 2} z={(r.z1 + r.z2) / 2} yaw={Math.atan2(-dx, -dz)} length={length} />;
      })}
    </>
  );
}

function Road({ x, z, yaw, length }: { x: number; z: number; yaw: number; length: number }) {
  const material = useMemo(() => createRoadMaterial(length), [length]);
  return (
    <group position={[x, 0.03, z]} rotation-y={yaw}>
      <mesh rotation-x={-Math.PI / 2} material={material} renderOrder={1}>
        <planeGeometry args={[6, length]} />
      </mesh>
    </group>
  );
}

/** The ring floor of a zone: dark platform, glowing edge and a slowly turning dashed ring. */
function ZonePad({ x, z, color, radius = ZONE_RADIUS }: { x: number; z: number; color: string; radius?: number }) {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, d) => {
    if (ring.current) ring.current.rotation.z += d * 0.08;
  });
  const glow = useMemo(() => new THREE.Color(color).multiplyScalar(2.2), [color]);
  return (
    <group position={[x, 0, z]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.02} receiveShadow>
        <circleGeometry args={[radius, 64]} />
        <meshStandardMaterial color="#04100a" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.05}>
        <ringGeometry args={[radius - 0.25, radius, 96]} />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </mesh>
      <mesh ref={ring} rotation-x={-Math.PI / 2} position-y={0.05}>
        <ringGeometry args={[radius - 1.6, radius - 1.3, 48, 1, 0, Math.PI * 1.6]} />
        <meshBasicMaterial color={glow} transparent opacity={0.5} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A tall light column over each zone and its floating name, visible across the city. */
function Beacon({ x, z, color, label, index }: { x: number; z: number; color: string; label: string; index: number }) {
  const beam = useMemo(() => createBeamMaterial(color, 0.35), [color]);
  const texture = useCanvasTexture(drawLabel(label.toUpperCase(), `ZONE ${String(index).padStart(2, "0")} // VH`, color), 1024, 256, [label, color]);
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={40} material={beam}>
        <cylinderGeometry args={[1.6, 1.6, 80, 24, 1, true]} />
      </mesh>
      <Billboard position-y={11.5}>
        <mesh>
          <planeGeometry args={[9, 2.25]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

/** Energy barrier at the edge of the walkable area. */
function Barrier() {
  const material = useMemo(() => {
    const m = createHologramMaterial("#00ff88", null, 0.22);
    return m;
  }, []);
  return (
    <mesh position-y={6} material={material}>
      <cylinderGeometry args={[WORLD_RADIUS + 1.5, WORLD_RADIUS + 1.5, 12, 128, 1, true]} />
    </mesh>
  );
}

/** Drifting data motes; animated entirely on the GPU. */
export function Particles({ count }: { count: number }) {
  const geometry = useMemo(() => {
    const random = rng(7);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(random()) * 120;
      positions.set([Math.cos(a) * r, random() * 40, Math.sin(a) * r], i * 3);
      speeds[i] = 0.3 + random() * 1.4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("speed", new THREE.BufferAttribute(speeds, 1));
    return g;
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: worldTime, uColor: { value: new THREE.Color("#00ff88") }, uPixel: { value: Math.min(window.devicePixelRatio, 2) } },
        vertexShader: /* glsl */ `
          attribute float speed; uniform float uTime; uniform float uPixel; varying float vA;
          void main() {
            vec3 p = position;
            p.y = mod(p.y + uTime * speed, 40.0);
            p.x += sin(uTime * 0.3 + position.z) * 0.6;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (speed * 1.4 + 1.0) * uPixel * (60.0 / -mv.z);
            vA = smoothstep(0.0, 4.0, p.y) * smoothstep(40.0, 30.0, p.y);
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; varying float vA;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d) * vA;
            gl_FragColor = vec4(uColor * 1.8, a);
          }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [],
  );
  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

/** Glowing arcs linking the zones and rooftops, with data packets racing along them. */
function DataNetwork({ packets }: { packets: number }) {
  const curves = useMemo(() => {
    const random = rng(99);
    const tops = layout.buildings.filter((b) => b.h > 20);
    const list: THREE.QuadraticBezierCurve3[] = [];
    // Every zone to the plaza's shield and to its neighbour.
    ZONES.forEach((zone, i) => {
      const next = ZONES[(i % (ZONES.length - 1)) + 1]!;
      if (zone.id !== "home") {
        list.push(arcBetween(new THREE.Vector3(zone.x, 14, zone.z), new THREE.Vector3(0, 20, 0), 14));
        list.push(arcBetween(new THREE.Vector3(zone.x, 14, zone.z), new THREE.Vector3(next.x, 14, next.z), 10));
      }
    });
    // Rooftop to rooftop.
    for (let i = 0; i < 22 && tops.length > 1; i++) {
      const a = tops[Math.floor(random() * tops.length)]!;
      const b = tops[Math.floor(random() * tops.length)]!;
      if (a === b) continue;
      list.push(arcBetween(new THREE.Vector3(a.x, a.h + 0.5, a.z), new THREE.Vector3(b.x, b.h + 0.5, b.z), 8));
    }
    return list;
  }, []);

  const lines = useMemo(() => {
    const points: THREE.Vector3[] = [];
    curves.forEach((c) => {
      const pts = c.getPoints(32);
      for (let i = 0; i < pts.length - 1; i++) points.push(pts[i]!, pts[i + 1]!);
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [curves]);

  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(() => {
    const random = rng(5);
    return Array.from({ length: packets }, () => ({ curve: Math.floor(random() * curves.length), offset: random(), speed: 0.08 + random() * 0.18 }));
  }, [packets, curves.length]);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const s = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  useFrame(() => {
    if (!mesh.current) return;
    seeds.forEach((seed, i) => {
      const t = (seed.offset + worldTime.value * seed.speed) % 1;
      curves[seed.curve]!.getPoint(t, p);
      m.compose(p, q, s);
      mesh.current!.setMatrixAt(i, m);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={new THREE.Color("#00ff88").multiplyScalar(1.2)} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </lineSegments>
      <instancedMesh ref={mesh} args={[undefined, undefined, packets]} frustumCulled={false}>
        <octahedronGeometry args={[0.28]} />
        <meshBasicMaterial color={new THREE.Color("#b8ffe0").multiplyScalar(3)} toneMapped={false} />
      </instancedMesh>
    </>
  );
}

function arcBetween(a: THREE.Vector3, b: THREE.Vector3, lift: number) {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  mid.y += lift + a.distanceTo(b) * 0.12;
  return new THREE.QuadraticBezierCurve3(a, mid, b);
}

/** Floating holographic screens on facades and in the air between towers. */
function FloatingScreens({ count }: { count: number }) {
  const material = useMemo(() => createScreenMaterial(), []);
  const cyan = useMemo(() => createScreenMaterial("#00f0ff"), []);
  const items = useMemo(() => {
    const random = rng(42);
    const out: { pos: [number, number, number]; rot: number; w: number; h: number; cyan: boolean }[] = [];
    const tall = layout.buildings.filter((b) => b.h > 14);
    for (let i = 0; i < count && tall.length; i++) {
      const b = tall[Math.floor(random() * tall.length)]!;
      // Pick the face that looks toward the plaza.
      const toCenter = Math.atan2(-b.x, -b.z);
      const face = Math.round(toCenter / (Math.PI / 2)) * (Math.PI / 2);
      const off = (Math.abs(Math.sin(face)) > 0.5 ? b.w : b.d) / 2 + 0.6;
      const w = 4 + random() * 4;
      out.push({
        pos: [b.x + Math.sin(face) * off, 6 + random() * (b.h - 10), b.z + Math.cos(face) * off],
        rot: face,
        w,
        h: w * (0.45 + random() * 0.3),
        cyan: random() < 0.3,
      });
    }
    return out;
  }, [count]);
  return (
    <>
      {items.map((s, i) => (
        <mesh key={i} position={s.pos} rotation-y={s.rot} material={s.cyan ? cyan : material}>
          <planeGeometry args={[s.w, s.h]} />
        </mesh>
      ))}
    </>
  );
}

/* --------------------------------------------------------------------------------------------- */

interface CityProps {
  quality: "high" | "low";
  labels: Record<string, string>;
  /** The hero background draws a lighter city. */
  lite?: boolean;
}

export function City({ quality, labels, lite = false }: CityProps) {
  const high = quality === "high";
  const skyline = useMemo(() => layout.skyline.slice(0, high ? 520 : lite ? 160 : 220), [high, lite]);
  return (
    <group>
      <Ground />
      <Towers items={layout.buildings} castShadow={high && !lite} />
      <Towers items={skyline} castShadow={false} trim={0.8} />
      <Antennas items={layout.buildings} />
      <Roads />
      {ZONES.map((zone) => (
        <group key={zone.id}>
          <ZonePad x={zone.x} z={zone.z} color={zone.color} />
          <Beacon x={zone.x} z={zone.z} color={zone.color} label={labels[zone.id] ?? zone.id} index={zone.index} />
        </group>
      ))}
      {!lite && <Barrier />}
      <DataNetwork packets={high ? 70 : 28} />
      <FloatingScreens count={high ? 26 : lite ? 12 : 12} />
      <Particles count={high ? 2600 : 700} />
    </group>
  );
}
