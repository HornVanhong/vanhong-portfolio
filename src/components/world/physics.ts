import { layout, WORLD_RADIUS, type Box, type Circle, type Segment } from "./layout";

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

interface Colliders {
  boxes: Box[];
  circles: Circle[];
  segments: Segment[];
}

/**
 * Pushes a walking circle (centre x,z, radius r) out of every wall, building and exhibit and keeps it
 * inside the world. Two passes settle corners where two colliders meet.
 */
export function resolve(x: number, z: number, r: number, colliders: Colliders = layout.colliders, bound = WORLD_RADIUS): [number, number] {
  for (let pass = 0; pass < 2; pass++) {
    for (const b of colliders.boxes) {
      if (x < b.minX - r || x > b.maxX + r || z < b.minZ - r || z > b.maxZ + r) continue;
      const cx = clamp(x, b.minX, b.maxX);
      const cz = clamp(z, b.minZ, b.maxZ);
      const dx = x - cx;
      const dz = z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 > 1e-10) {
        const d = Math.sqrt(d2);
        if (d < r) {
          x = cx + (dx / d) * r;
          z = cz + (dz / d) * r;
        }
      } else {
        // Centre is inside the box: leave by the nearest side.
        const left = x - b.minX;
        const right = b.maxX - x;
        const front = z - b.minZ;
        const back = b.maxZ - z;
        const m = Math.min(left, right, front, back);
        if (m === left) x = b.minX - r;
        else if (m === right) x = b.maxX + r;
        else if (m === front) z = b.minZ - r;
        else z = b.maxZ + r;
      }
    }

    for (const c of colliders.circles) {
      const dx = x - c.x;
      const dz = z - c.z;
      const min = c.r + r;
      const d2 = dx * dx + dz * dz;
      if (d2 >= min * min) continue;
      const d = Math.sqrt(d2);
      if (d < 1e-6) x += min;
      else {
        x = c.x + (dx / d) * min;
        z = c.z + (dz / d) * min;
      }
    }

    for (const s of colliders.segments) {
      const vx = s.x2 - s.x1;
      const vz = s.z2 - s.z1;
      const t = clamp(((x - s.x1) * vx + (z - s.z1) * vz) / (vx * vx + vz * vz), 0, 1);
      const px = s.x1 + vx * t;
      const pz = s.z1 + vz * t;
      const dx = x - px;
      const dz = z - pz;
      const min = s.r + r;
      const d2 = dx * dx + dz * dz;
      if (d2 >= min * min) continue;
      const d = Math.sqrt(d2);
      if (d < 1e-6) {
        // Exactly on the line: step out along its normal.
        const len = Math.hypot(vx, vz);
        x = px + (-vz / len) * min;
        z = pz + (vx / len) * min;
      } else {
        x = px + (dx / d) * min;
        z = pz + (dz / d) * min;
      }
    }

    const d = Math.hypot(x, z);
    if (d > bound) {
      x = (x / d) * bound;
      z = (z / d) * bound;
    }
  }
  return [x, z];
}
