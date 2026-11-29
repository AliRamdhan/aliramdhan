"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { LIGHT_THEME, useTheme } from "@/lib/theme";
import { createRandom } from "./random";

const STAR_COUNT = 1400;

function buildStars() {
  const rand = createRandom(1337);
  const positions = new Float32Array(STAR_COUNT * 3);
  for (let i = 0; i < STAR_COUNT; i++) {
    // Random point in a thick spherical shell around the scene.
    const u = rand() * 2 - 1;
    const theta = rand() * Math.PI * 2;
    const r = 8 + rand() * 14;
    const s = Math.sqrt(1 - u * u);
    positions.set([Math.cos(theta) * s * r, u * r, Math.sin(theta) * s * r], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

export function Starfield({ reduced }: { reduced: boolean }) {
  const light = useTheme() === LIGHT_THEME;
  const invalidate = useThree((s) => s.invalidate);
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => buildStars(), []);

  useEffect(() => invalidate(), [light, invalidate]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!reduced && ref.current) ref.current.rotation.y += delta * 0.004;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        transparent
        depthWrite={false}
        color={light ? "#000000" : "#ffffff"}
        opacity={light ? 0.2 : 0.35}
      />
    </points>
  );
}
