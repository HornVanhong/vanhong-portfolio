"use client";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useEffect } from "react";
import * as THREE from "three";
import { ZONES } from "../layout";
import { dom, getWorld, setQuality, setWorld, useWorld, type Quality } from "../store";
import { City, WorldClock } from "./City";
import { Exhibits, type ExhibitText } from "./Exhibits";
import { Player } from "./Player";

const FOG = "#020805";

/** Marks the world ready once its images are in and its shaders are compiled, so entering never stutters. */
function Ready() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    let alive = true;
    const started = performance.now();
    const wait = () =>
      new Promise<void>((resolve) => {
        const tick = () => {
          // Give up waiting on slow images after 12 s: they pop in when they arrive.
          if (!alive || getWorld().pending === 0 || performance.now() - started > 12000) resolve();
          else setTimeout(tick, 120);
        };
        tick();
      });
    void (async () => {
      await wait();
      try {
        await gl.compileAsync(scene, camera);
      } catch {
        // Compiling up front is only an optimisation.
      }
      if (alive && getWorld().phase === "loading") setWorld({ phase: "ready" });
    })();
    return () => {
      alive = false;
    };
  }, [gl, scene, camera]);
  return null;
}

function Lights({ high }: { high: boolean }) {
  return (
    <>
      <hemisphereLight args={["#1c5a40", "#000000", 0.7]} />
      <ambientLight intensity={0.08} />
      <directionalLight
        position={[60, 90, 40]}
        intensity={1.1}
        color="#a8ffd8"
        castShadow={high}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-110}
        shadow-camera-right={110}
        shadow-camera-top={110}
        shadow-camera-bottom={-110}
        shadow-camera-far={260}
        shadow-bias={-0.0005}
      />
      {high &&
        ZONES.map((z) => (
          <pointLight key={z.id} position={[z.x, 7, z.z]} color={z.color} intensity={60} distance={32} decay={2} />
        ))}
    </>
  );
}

/** Reflections without downloading an HDR: a tiny environment rendered once from glowing panels. */
function Reflections() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={["#010302"]} />
      <Lightformer form="rect" intensity={3} color="#00ff88" position={[0, 6, -40]} scale={[80, 3, 1]} />
      <Lightformer form="rect" intensity={2} color="#00f0ff" position={[40, 10, 0]} rotation-y={-Math.PI / 2} scale={[60, 2, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#00ff88" position={[-40, 14, 10]} rotation-y={Math.PI / 2} scale={[60, 2, 1]} />
      <Lightformer form="ring" intensity={2} color="#7dffc0" position={[0, 60, 0]} rotation-x={Math.PI / 2} scale={30} />
    </Environment>
  );
}

function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom intensity={1.05} luminanceThreshold={0.82} luminanceSmoothing={0.25} mipmapBlur radius={0.7} />
      <Vignette offset={0.28} darkness={0.72} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

export default function WorldCanvas({ text, labels }: { text: ExhibitText; labels: Record<string, string> }) {
  const quality = useWorld((s) => s.quality);
  const high = quality === "high";

  return (
    <Canvas
      className="!absolute inset-0"
      shadows={high ? "soft" : false}
      dpr={high ? [1, 1.75] : [0.75, 1]}
      gl={{ antialias: !high, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 70, near: 0.1, far: 650, position: [0, 1.7, 15] }}
      onCreated={({ gl, camera }) => {
        dom.canvas = gl.domElement;
        gl.domElement.setAttribute("aria-hidden", "true");
        camera.rotation.order = "YXZ";
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <color attach="background" args={[FOG]} />
      <fogExp2 attach="fog" args={[FOG, high ? 0.0105 : 0.014]} />
      <PerformanceMonitor
        onDecline={() => {
          // Only judge frame rate while exploring: loading and shader compiles stutter by nature.
          if (getWorld().quality === "high" && getWorld().phase === "playing") {
            setQuality("low" satisfies Quality);
            setWorld({ toast: "lowered" });
          }
        }}
      />
      <WorldClock />
      <Lights high={high} />
      {high && <Reflections />}
      <City quality={quality} labels={labels} />
      <Exhibits text={text} quality={quality} />
      <Player />
      {high && <Effects />}
      <Ready />
    </Canvas>
  );
}
