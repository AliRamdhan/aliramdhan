"use client";

import { Canvas } from "@react-three/fiber";
import { ParticleSphere } from "./ParticleSphere";
import { Starfield } from "./Starfield";

type HeroSceneProps = { active: boolean; reduced: boolean };

export default function HeroScene({ active, reduced }: HeroSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      // "demand" renders once and then idles: used offscreen and for reduced motion.
      frameloop={active && !reduced ? "always" : "demand"}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
    >
      <ParticleSphere reduced={reduced} />
      <Starfield reduced={reduced} />
    </Canvas>
  );
}
