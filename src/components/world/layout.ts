/**
 * The world's map: where every zone, exhibit, building and wall stands.
 * The scene draws from it and the player collides with it, so they can never disagree.
 * Units are metres; the camera looks down -Z at yaw 0.
 */
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects, reservedProjectSlots } from "@/data/projects";
import type { NavItem } from "@/types";

export type ZoneId = "home" | "skills" | "projects" | "experience" | "education" | "certificates" | "contact";

export interface Zone {
  id: ZoneId;
  index: number;
  x: number;
  z: number;
  color: string;
  /** Section of the normal portfolio this zone stands for. */
  section: NavItem["id"];
}

export const ZONE_RADIUS = 14;
/** Walkable radius; a barrier stands just beyond it. */
export const WORLD_RADIUS = 96;
export const EYE_HEIGHT = 1.7;
export const PLAYER_RADIUS = 0.45;

export const ZONES: Zone[] = [
  { id: "home", index: 1, x: 0, z: 0, color: "#00ff88", section: "home" },
  { id: "skills", index: 2, x: -46, z: -30, color: "#00f0ff", section: "skills" },
  { id: "projects", index: 3, x: 0, z: -56, color: "#00ff88", section: "projects" },
  { id: "experience", index: 4, x: 46, z: -30, color: "#7dffb2", section: "experience" },
  { id: "education", index: 5, x: 48, z: 24, color: "#00f0ff", section: "education" },
  { id: "certificates", index: 6, x: 0, z: 58, color: "#b6ff3c", section: "certificates" },
  { id: "contact", index: 7, x: -48, z: 24, color: "#00ff88", section: "contact" },
];

export const zoneById = (id: ZoneId) => ZONES.find((z) => z.id === id)!;

export type InteractKind = "about" | "skill" | "project" | "reserved" | "experience" | "education" | "certificate" | "contact";

export interface Interactable {
  /** Unique, e.g. "project:reconix". */
  id: string;
  kind: InteractKind;
  /** Key into the matching data file (slug, id or skill key). */
  ref: string;
  label: string;
  zone: ZoneId;
  x: number;
  y: number;
  z: number;
  range: number;
}

/** A placed exhibit: position and the yaw that turns its front (+Z) toward its zone centre. */
export interface Placement {
  x: number;
  z: number;
  rotY: number;
}

export interface Box { minX: number; maxX: number; minZ: number; maxZ: number }
export interface Circle { x: number; z: number; r: number }
export interface Segment { x1: number; z1: number; x2: number; z2: number; r: number }

export interface Building { x: number; z: number; w: number; d: number; h: number }

/* ----------------------------------------------------------------------------------------------- */

/** Deterministic random numbers, so the city is the same on every visit and on server and client. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const faceToward = (x: number, z: number, tx: number, tz: number) => Math.atan2(tx - x, tz - z);

/**
 * Spreads `count` exhibits on an arc around a zone, centred on the side away from the plaza,
 * so a visitor walking in from the road sees all of them.
 */
function arc(zone: Zone, count: number, radius: number, spread: number): Placement[] {
  const entry = zone.id === "home" ? Math.PI / 2 : Math.atan2(-zone.z, -zone.x);
  const back = entry + Math.PI;
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : i / (count - 1) - 0.5;
    const a = back + t * spread;
    const x = zone.x + Math.cos(a) * radius;
    const z = zone.z + Math.sin(a) * radius;
    return { x, z, rotY: faceToward(x, z, zone.x, zone.z) };
  });
}

/** Where a visitor arrives when travelling to a zone: at its entrance, facing in. */
export function zoneSpawn(id: ZoneId) {
  if (id === "home") return { x: 0, z: 15, yaw: 0 };
  const zone = zoneById(id);
  const len = Math.hypot(zone.x, zone.z);
  const ux = -zone.x / len;
  const uz = -zone.z / len;
  const x = zone.x + ux * (ZONE_RADIUS - 2);
  const z = zone.z + uz * (ZONE_RADIUS - 2);
  // Yaw that points the camera's -Z at the zone centre.
  return { x, z, yaw: Math.atan2(-(zone.x - x), -(zone.z - z)) };
}

/** The eight skill exhibits the brief asks for, mapped to names used in data/skills.ts and data/projects.ts. */
export const SKILL_NODES = [
  { key: "cybersecurity", title: "Cybersecurity", glyph: "shield", tags: ["Penetration Testing", "Vulnerability Assessment", "Web Application Security", "OWASP Top 10", "Security Testing", "Security Research"] },
  { key: "pentest", title: "Penetration Testing", glyph: "target", tags: ["Penetration Testing", "Kali Linux", "Burp Suite", "Nmap", "SQLMap", "Nuclei", "OWASP ZAP"] },
  { key: "networking", title: "Networking", glyph: "network", tags: ["Networking Fundamentals", "Wireshark", "Nmap", "Linux"] },
  { key: "python", title: "Python", glyph: "python", tags: ["Python", "Textual TUI", "YARA", "ClamAV"] },
  { key: "javascript", title: "JavaScript", glyph: "javascript", tags: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { key: "ai", title: "AI Engineering", glyph: "ai", tags: ["Local LLMs", "Ollama", "vLLM", "Retrieval-Augmented Generation (RAG)", "Vector Databases", "AI Agents", "Gemini API"] },
  { key: "devops", title: "DevOps", glyph: "devops", tags: ["Docker", "Linux", "Git", "GitHub", "Cloudflare Workers"] },
  { key: "software", title: "Software Development", glyph: "code", tags: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "SQL", "Next.js", "TypeScript"] },
] as const;

export type SkillNode = (typeof SKILL_NODES)[number];
export type Glyph = SkillNode["glyph"];

/* ----------------------------------------------------------------------------------------------- */

function buildLayout() {
  const z = Object.fromEntries(ZONES.map((zone) => [zone.id, zone])) as Record<ZoneId, Zone>;
  const interactables: Interactable[] = [];
  const circles: Circle[] = [];
  const segments: Segment[] = [];
  const boxes: Box[] = [];

  const add = (i: Omit<Interactable, "y" | "range"> & { y?: number; range?: number }) =>
    interactables.push({ y: 1.6, range: 3.2, ...i });

  /** A flat exhibit `width` wide, facing rotY, becomes a thin wall to collide with. */
  const wall = (p: Placement, width: number, r = 0.3) => {
    const dx = (Math.cos(p.rotY) * width) / 2;
    const dz = (-Math.sin(p.rotY) * width) / 2;
    segments.push({ x1: p.x - dx, z1: p.z - dz, x2: p.x + dx, z2: p.z + dz, r });
  };

  // HOME: the avatar on its pedestal, an intro screen and a records screen either side.
  const home = { avatar: { x: 0, z: 0, rotY: 0 }, intro: { x: -6.5, z: -3.5, rotY: 0.55 }, stats: { x: 6.5, z: -3.5, rotY: -0.55 } };
  circles.push({ x: 0, z: 0, r: 2.3 });
  wall(home.intro, 4.6);
  wall(home.stats, 4.6);
  add({ id: "about", kind: "about", ref: "about", label: "Horn Vanhong", zone: "home", x: 0, z: 0, range: 5 });

  // SKILLS: a ring of floating icons with a gap where the road comes in.
  const skills = arc(z.skills, SKILL_NODES.length, 8.5, (Math.PI * 5) / 3);
  skills.forEach((p, i) => {
    circles.push({ x: p.x, z: p.z, r: 0.9 });
    add({ id: `skill:${SKILL_NODES[i]!.key}`, kind: "skill", ref: SKILL_NODES[i]!.key, label: SKILL_NODES[i]!.title, zone: "skills", x: p.x, z: p.z, range: 3 });
  });

  // PROJECTS: holographic pedestals, then the reserved "classified" slots.
  const projectCount = projects.length + reservedProjectSlots;
  const projectSpots = arc(z.projects, projectCount, 9, Math.PI * 0.85);
  projectSpots.forEach((p, i) => {
    circles.push({ x: p.x, z: p.z, r: 1.1 });
    const project = projects[i];
    if (project) add({ id: `project:${project.slug}`, kind: "project", ref: project.slug, label: project.title, zone: "projects", x: p.x, z: p.z, range: 3.6 });
    else add({ id: `reserved:${i}`, kind: "reserved", ref: String(i), label: "Classified", zone: "projects", x: p.x, z: p.z, range: 3.6 });
  });

  // EXPERIENCE: a standing holographic panel per role.
  const experienceSpots = arc(z.experience, experience.length, 8, Math.PI * 0.5);
  experienceSpots.forEach((p, i) => {
    wall(p, 4.2);
    add({ id: `experience:${experience[i]!.id}`, kind: "experience", ref: experience[i]!.id, label: experience[i]!.org, zone: "experience", x: p.x, z: p.z, range: 3.6 });
  });
  // A small server room behind the panels.
  const experienceRacks = arc(z.experience, 6, 12, Math.PI * 0.9).filter((_, i) => i !== 2 && i !== 3);
  experienceRacks.forEach((p) => circles.push({ x: p.x, z: p.z, r: 0.9 }));

  // EDUCATION: panels under the dome of the learning centre, ringed by pillars.
  const educationSpots = arc(z.education, education.length, 7.5, Math.PI * 0.9);
  educationSpots.forEach((p, i) => {
    wall(p, 3.4);
    add({ id: `education:${education[i]!.id}`, kind: "education", ref: education[i]!.id, label: education[i]!.org, zone: "education", x: p.x, z: p.z, range: 3.4 });
  });
  const pillars = Array.from({ length: 10 }, (_, i) => {
    const entry = Math.atan2(-z.education.z, -z.education.x);
    // Leave a 60° gap open where the road comes in.
    const a = entry + Math.PI / 6 + (i * (Math.PI * 5) / 3) / 9;
    return { x: z.education.x + Math.cos(a) * 12, z: z.education.z + Math.sin(a) * 12 };
  });
  pillars.forEach((p) => circles.push({ x: p.x, z: p.z, r: 0.55 }));

  // CERTIFICATES: one long curved gallery wall of frames.
  const certificateSpots = arc(z.certificates, certificates.length, 11.5, Math.PI * 1.45);
  certificateSpots.forEach((p, i) => {
    wall(p, 2.3, 0.35);
    add({ id: `certificate:${certificates[i]!.id}`, kind: "certificate", ref: certificates[i]!.id, label: certificates[i]!.title, zone: "certificates", x: p.x, z: p.z, range: 2.6 });
  });

  // CONTACT: the communication terminal, flanked by server racks.
  const terminal = arc(z.contact, 1, 4.5, 0)[0]!;
  boxes.push({ minX: terminal.x - 1.4, maxX: terminal.x + 1.4, minZ: terminal.z - 1.4, maxZ: terminal.z + 1.4 });
  add({ id: "contact", kind: "contact", ref: "contact", label: "Contact terminal", zone: "contact", x: terminal.x, z: terminal.z, range: 4 });
  const racks = arc(z.contact, 8, 10.5, Math.PI * 1.1);
  racks.forEach((p) => circles.push({ x: p.x, z: p.z, r: 0.9 }));

  /* Roads run from the plaza to every zone. */
  const roads = ZONES.filter((zone) => zone.id !== "home").map((zone) => {
    const len = Math.hypot(zone.x, zone.z);
    const ux = zone.x / len;
    const uz = zone.z / len;
    return { x1: ux * 9, z1: uz * 9, x2: zone.x - ux * (ZONE_RADIUS - 1), z2: zone.z - uz * (ZONE_RADIUS - 1), id: zone.id };
  });

  /* The city: collidable blocks inside the walkable area, a skyline beyond it. */
  const random = rng(20261206);
  const distToRoad = (x: number, zz: number) =>
    Math.min(
      ...roads.map((r) => {
        const vx = r.x2 - r.x1;
        const vz = r.z2 - r.z1;
        const t = Math.max(0, Math.min(1, ((x - r.x1) * vx + (zz - r.z1) * vz) / (vx * vx + vz * vz)));
        return Math.hypot(x - (r.x1 + vx * t), zz - (r.z1 + vz * t));
      }),
    );

  const buildings: Building[] = [];
  const STEP = 10;
  for (let gx = -90; gx <= 90; gx += STEP) {
    for (let gz = -90; gz <= 90; gz += STEP) {
      const x = gx + (random() - 0.5) * 3;
      const zz = gz + (random() - 0.5) * 3;
      const w = 4 + random() * 3.5;
      const d = 4 + random() * 3.5;
      const reach = Math.hypot(w, d) / 2;
      const r = Math.hypot(x, zz);
      if (r + reach > WORLD_RADIUS - 2 || r < 24) continue;
      if (ZONES.some((zone) => Math.hypot(x - zone.x, zz - zone.z) < ZONE_RADIUS + 3.5 + reach)) continue;
      if (distToRoad(x, zz) < 4.5 + reach) continue;
      if (random() < 0.18) continue;
      const h = 8 + random() * 22 + (r / WORLD_RADIUS) * 20;
      buildings.push({ x, z: zz, w, d, h });
      boxes.push({ minX: x - w / 2, maxX: x + w / 2, minZ: zz - d / 2, maxZ: zz + d / 2 });
    }
  }

  const skyline: Building[] = [];
  for (let i = 0; i < 520; i++) {
    const a = random() * Math.PI * 2;
    const r = 108 + Math.pow(random(), 0.7) * 170;
    const w = 8 + random() * 16;
    skyline.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, w, d: 8 + random() * 16, h: 30 + random() * 90 + (random() < 0.08 ? 80 : 0) });
  }

  return {
    home,
    skills,
    projectSpots,
    experienceSpots,
    experienceRacks,
    educationSpots,
    pillars,
    certificateSpots,
    terminal,
    racks,
    roads,
    buildings,
    skyline,
    interactables,
    colliders: { boxes, circles, segments },
  };
}

export const layout = buildLayout();
export const interactableById = (id: string) => layout.interactables.find((i) => i.id === id);
