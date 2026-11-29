"use client";

import { Canvas } from "@react-three/fiber";
import { WaveField } from "./WaveField";

type HeroSceneProps = { active: boolean; reduced: boolean };

export default function HeroScene({ active, reduced }: HeroSceneProps) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      // Low, slightly elevated view across the field toward the horizon.
      camera={{ position: [0, 2.4, 6.5], fov: 50, rotation: [-0.32, 0, 0] }}
      // "demand" renders once and then idles: used offscreen and for reduced motion.
      frameloop={active && !reduced ? "always" : "demand"}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
    >
      <WaveField reduced={reduced} />
    </Canvas>
  );
}
