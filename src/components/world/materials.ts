import * as THREE from "three";

/**
 * Procedural materials: every window, grid line and hologram is drawn by a shader, so the world
 * needs no texture downloads beyond the portfolio's own images.
 * All of them read one shared time uniform, advanced once per frame by <WorldClock>.
 */
export const worldTime = { value: 0 };

export const NEON = new THREE.Color("#00ff88");
export const CYAN = new THREE.Color("#00f0ff");

const HASH = /* glsl */ `
float vhHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;

/** Glass-and-steel towers with lit windows, neon edges and a scanning band. Works on instanced boxes. */
export function createBuildingMaterial(trim = 1) {
  const material = new THREE.MeshStandardMaterial({ color: "#0a1411", metalness: 0.75, roughness: 0.32 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = worldTime;
    shader.uniforms.uWinA = { value: new THREE.Color("#00ff88").multiplyScalar(1.15) };
    shader.uniforms.uWinB = { value: new THREE.Color("#00f0ff").multiplyScalar(1.1) };
    shader.uniforms.uTrim = { value: new THREE.Color("#00ff88").multiplyScalar(1.8 * trim) };
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vBLocal; varying vec3 vBNormal; varying vec3 vBScale; varying float vBSeed;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          mat4 vbM = instanceMatrix;
        #else
          mat4 vbM = modelMatrix;
        #endif
        vBLocal = position;
        vBNormal = normal;
        vBScale = vec3(length(vbM[0].xyz), length(vbM[1].xyz), length(vbM[2].xyz));
        vBSeed = fract(sin(dot(vbM[3].xz, vec2(12.9898, 78.233))) * 43758.5453);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uTime; uniform vec3 uWinA; uniform vec3 uWinB; uniform vec3 uTrim;
        varying vec3 vBLocal; varying vec3 vBNormal; varying vec3 vBScale; varying float vBSeed;
        ${HASH}`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        {
          vec3 n = vBNormal;
          float side = 1.0 - step(0.5, abs(n.y));
          float xFace = step(0.5, abs(n.x));
          float height = (vBLocal.y + 0.5) * vBScale.y;
          vec2 fc = vec2(mix(vBLocal.x * vBScale.x, vBLocal.z * vBScale.z, xFace), height);
          vec2 cell = fc / vec2(1.5, 2.8);
          vec2 id = floor(cell);
          vec2 f = fract(cell);
          float win = step(0.18, f.x) * step(f.x, 0.82) * step(0.28, f.y) * step(f.y, 0.78);
          float r = vhHash(id + vec2(vBSeed * 91.7, n.x * 3.1 + n.z * 7.3));
          float lit = step(0.6, r) * step(2.0, height) * step(height, vBScale.y - 1.2);
          float flick = 0.7 + 0.3 * sin(uTime * (0.4 + r * 1.7) + r * 40.0);
          vec3 windowColor = mix(uWinA, uWinB, step(0.86, fract(r * 13.7)));
          totalEmissiveRadiance += windowColor * win * lit * flick * side * (0.35 + 0.65 * fract(r * 7.1));

          float edgeDist = mix((0.5 - abs(vBLocal.x)) * vBScale.x, (0.5 - abs(vBLocal.z)) * vBScale.z, xFace);
          float edge = (1.0 - step(0.12, edgeDist)) * side;
          float roof = step(vBScale.y - 0.4, height) * side;
          float top = step(0.5, n.y);
          float topEdge = top * (1.0 - step(0.18, min((0.5 - abs(vBLocal.x)) * vBScale.x, (0.5 - abs(vBLocal.z)) * vBScale.z)));
          float scan = smoothstep(1.4, 0.0, abs(height - mod(uTime * 5.0 + vBSeed * 300.0, vBScale.y + 60.0))) * side * step(0.55, vBSeed);
          totalEmissiveRadiance += uTrim * ((roof + topEdge) * (0.6 + 0.4 * vBSeed) + edge * 0.45 + scan * 0.9);
        }`,
      );
  };
  material.customProgramCacheKey = () => `vh-building-${trim}`;
  return material;
}

/** Dark polished floor with a two-level neon grid and a pulse ring that sweeps out from the plaza. */
export function createGroundMaterial() {
  const material = new THREE.MeshStandardMaterial({ color: "#020604", metalness: 0.85, roughness: 0.42 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = worldTime;
    shader.uniforms.uGrid = { value: new THREE.Color("#00ff88") };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vGW;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGW = (modelMatrix * vec4(position, 1.0)).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uTime; uniform vec3 uGrid; varying vec3 vGW;")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        {
          vec2 g = vGW.xz;
          vec2 a = abs(fract(g / 4.0 - 0.5) - 0.5) / fwidth(g / 4.0);
          float fine = 1.0 - min(min(a.x, a.y), 1.0);
          vec2 b = abs(fract(g / 20.0 - 0.5) - 0.5) / fwidth(g / 20.0);
          float major = 1.0 - min(min(b.x, b.y), 1.0);
          float dist = length(g);
          float fade = 1.0 - smoothstep(50.0, 230.0, dist);
          float pulse = smoothstep(4.0, 0.0, abs(dist - mod(uTime * 16.0, 240.0)));
          totalEmissiveRadiance += uGrid * (fine * 0.12 + major * 0.45 + pulse * (fine + major) * 0.9) * fade;
        }`,
      );
  };
  material.customProgramCacheKey = () => "vh-ground";
  return material;
}

const COLORSPACE = "#include <colorspace_fragment>";

/** See-through hologram with scanlines, a sweeping band and a fresnel rim. Optional image map. */
export function createHologramMaterial(color: THREE.ColorRepresentation = NEON, map: THREE.Texture | null = null, opacity = 1) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: worldTime,
      uColor: { value: new THREE.Color(color) },
      uMap: { value: map },
      uHasMap: { value: map ? 1 : 0 },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vY = world.y;
        vec4 mv = viewMatrix * world;
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uColor; uniform sampler2D uMap; uniform float uHasMap; uniform float uOpacity;
      varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        vec4 tex = uHasMap > 0.5 ? texture2D(uMap, vUv) : vec4(1.0);
        vec3 base = uHasMap > 0.5 ? mix(tex.rgb, uColor, 0.28) : uColor;
        float scan = 0.72 + 0.28 * sin(vY * 70.0 - uTime * 5.0);
        float band = smoothstep(0.06, 0.0, abs(fract(vY * 0.22 - uTime * 0.3) - 0.5));
        float flicker = 0.93 + 0.07 * sin(uTime * 31.0) * sin(uTime * 7.0);
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.5);
        float lum = uHasMap > 0.5 ? max(max(tex.r, tex.g), tex.b) : 1.0;
        float alpha = tex.a * uOpacity * flicker * (scan * (0.55 + 0.45 * lum) + band * 0.5 + fres * 0.8);
        gl_FragColor = vec4(base * (1.0 + band * 1.2 + fres * 0.8), clamp(alpha, 0.0, 1.0));
        ${COLORSPACE}
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

/** Animated floating screen: scrolling code lines, a header bar and a frame, all procedural. */
export function createScreenMaterial(color: THREE.ColorRepresentation = NEON) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: worldTime, uColor: { value: new THREE.Color(color) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying float vSeed;
      void main() {
        vUv = uv;
        vSeed = fract(sin(dot(modelMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying float vSeed;
      ${HASH}
      void main() {
        vec2 uv = vUv;
        float frame = 1.0 - step(0.012, uv.x) * step(uv.x, 0.988) * step(0.02, uv.y) * step(uv.y, 0.98);
        float header = step(0.86, uv.y) * step(uv.y, 0.93) * step(0.04, uv.x) * step(uv.x, 0.42 + 0.3 * vSeed);
        float body = step(uv.y, 0.82) * step(0.04, uv.x) * step(uv.x, 0.96);
        float y = uv.y * 16.0 + uTime * (0.6 + vSeed * 1.2);
        float row = floor(y);
        float len = 0.15 + 0.75 * vhHash(vec2(row, vSeed * 17.0));
        float indent = floor(vhHash(vec2(row * 1.3, vSeed)) * 4.0) * 0.06;
        float line = step(0.3, fract(y)) * step(fract(y), 0.68) * step(0.05 + indent, uv.x) * step(uv.x, 0.05 + indent + len * 0.8);
        float bar = step(0.7, uv.x) * step(uv.y, 0.25 + 0.5 * vhHash(vec2(floor(uv.x * 30.0), floor(uTime * 2.0 + vSeed * 9.0)))) * step(0.06, uv.y) * step(fract(uv.x * 30.0), 0.7) * step(0.6, vSeed);
        float hot = step(0.93, vhHash(vec2(row, 3.0)));
        float glow = frame * 1.2 + header + line * body * (0.65 + hot * 0.8) + bar * 0.7;
        vec3 col = mix(uColor, vec3(1.0, 0.3, 0.42), hot * line * body);
        gl_FragColor = vec4(col * (0.4 + glow), 0.1 + glow * 0.85);
        ${COLORSPACE}
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

/** Vertical light column that fades upward: zone beacons and pedestal emitters. */
export function createBeamMaterial(color: THREE.ColorRepresentation = NEON, strength = 0.6) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: worldTime, uColor: { value: new THREE.Color(color) }, uStrength: { value: strength } },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uColor; uniform float uStrength; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        float fade = pow(1.0 - vUv.y, 2.2);
        float core = pow(abs(dot(normalize(vN), normalize(vV))), 1.5);
        float ripple = 0.8 + 0.2 * sin(vUv.y * 40.0 - uTime * 4.0);
        gl_FragColor = vec4(uColor * 1.4, fade * core * ripple * uStrength);
        ${COLORSPACE}
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

/** Road surface with glowing edges and chevrons flowing toward the zone. */
export function createRoadMaterial(length: number, color: THREE.ColorRepresentation = NEON) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: worldTime, uColor: { value: new THREE.Color(color) }, uLength: { value: length } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uColor; uniform float uLength; varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.06, 0.0, vUv.x) + smoothstep(0.94, 1.0, vUv.x);
        float along = vUv.y * uLength;
        float chev = fract((along - abs(vUv.x - 0.5) * 4.0) / 5.0 - uTime * 0.5);
        float c = smoothstep(0.0, 0.04, chev) * smoothstep(0.2, 0.14, chev) * step(abs(vUv.x - 0.5), 0.22);
        float dash = step(0.5, fract(along / 3.0)) * (1.0 - step(0.012, abs(vUv.x - 0.5)));
        float ends = smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);
        float a = (edge * 0.9 + c * 0.45 + dash * 0.3 + 0.06) * ends;
        gl_FragColor = vec4(uColor * (0.6 + edge), a);
        ${COLORSPACE}
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
}

/** Blinking LED field for server racks: rows of status lights in green, cyan and the odd red. */
export function createRackMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: worldTime },
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying float vSeed;
      void main() {
        vUv = uv;
        vSeed = fract(sin(dot(modelMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec2 vUv; varying float vSeed;
      ${HASH}
      void main() {
        vec2 grid = vec2(10.0, 36.0);
        vec2 id = floor(vUv * grid);
        vec2 f = fract(vUv * grid);
        float led = step(0.3, f.x) * step(f.x, 0.7) * step(0.35, f.y) * step(f.y, 0.65);
        float r = vhHash(id + vSeed * 13.0);
        float blink = step(0.5, fract(uTime * (0.5 + r * 3.0) + r));
        float slot = step(0.08, fract(vUv.y * 6.0));
        vec3 col = r > 0.95 ? vec3(1.0, 0.25, 0.35) : (r > 0.6 ? vec3(0.0, 0.94, 1.0) : vec3(0.0, 1.0, 0.53));
        float on = led * step(0.25, r) * mix(1.0, blink, step(0.5, r)) * slot;
        gl_FragColor = vec4(col * on * 1.6 + vec3(0.01, 0.025, 0.02), 1.0);
        ${COLORSPACE}
      }`,
    toneMapped: false,
  });
}
