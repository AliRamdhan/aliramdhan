"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { LIGHT_THEME, useTheme } from "@/lib/theme";
import { createRandom } from "./random";

const SPHERE_POINTS = 5200;
const RING_POINTS = 1400;
const RADIUS = 1.9;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  attribute float aRandom;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    // Organic "breathing": layered sine waves displace points along their normal.
    float wave = sin(p.x * 1.7 + uTime * 0.9) * sin(p.y * 1.9 + uTime * 0.7) * sin(p.z * 1.5 + uTime * 0.8);
    p *= 1.0 + 0.09 * wave + 0.025 * sin(uTime * 1.2 + aRandom * 6.2831);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aRandom * 0.9) / -mv.z;

    float t = clamp(normalize(position).y * 0.5 + 0.5, 0.0, 1.0);
    vColor = mix(uColorA, uColorB, t);
    vColor = mix(vColor, uColorC, smoothstep(0.92, 1.0, aRandom));
    // Points facing the camera are brighter than the far side.
    vAlpha = mix(0.18, 1.0, smoothstep(-8.0, -4.2, mv.z));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float strength = pow(1.0 - d * 2.0, 1.5);
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`;

const PALETTES = {
  cosmic: { a: "#8b5cf6", b: "#22d3ee", c: "#f472b6", blending: THREE.AdditiveBlending },
  nebula: { a: "#6d28d9", b: "#0e7490", c: "#db2777", blending: THREE.NormalBlending },
} as const;

function buildSphere(count: number, radius: number) {
  const rand = createRandom(7);
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = radius * (1 + (rand() - 0.5) * 0.05);
    positions.set([Math.cos(theta) * r * jitter, y * jitter, Math.sin(theta) * r * jitter], i * 3);
    randoms[i] = rand();
  }
  return toGeometry(positions, randoms);
}

function buildRing(count: number, inner: number, outer: number) {
  const rand = createRandom(42);
  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    // Bias toward the inner edge for a denser core.
    const radius = inner + Math.pow(rand(), 2) * (outer - inner);
    positions.set([Math.cos(angle) * radius, (rand() - 0.5) * 0.08, Math.sin(angle) * radius], i * 3);
    randoms[i] = rand() * 0.6;
  }
  return toGeometry(positions, randoms);
}

function toGeometry(positions: Float32Array, randoms: Float32Array) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  return geometry;
}

export function ParticleSphere({ reduced }: { reduced: boolean }) {
  const theme = useTheme();
  const { size, viewport, invalidate } = useThree();
  const dpr = viewport.dpr;
  const palette = theme === LIGHT_THEME ? PALETTES.nebula : PALETTES.cosmic;

  const tiltRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Points>(null);
  const ringRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const sphere = useMemo(() => buildSphere(SPHERE_POINTS, RADIUS), []);
  const ring = useMemo(() => buildRing(RING_POINTS, RADIUS * 1.35, RADIUS * 1.9), []);
  // One uniforms object shared by both materials; rebuilt when theme or pixel ratio changes.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 30 },
      uPixelRatio: { value: dpr },
      uColorA: { value: new THREE.Color(palette.a) },
      uColorB: { value: new THREE.Color(palette.b) },
      uColorC: { value: new THREE.Color(palette.c) },
    }),
    [dpr, palette],
  );

  // Re-render once on theme change, even when the frame loop is idle.
  useEffect(() => invalidate(), [uniforms, invalidate]);

  // The canvas sits behind the hero text, so track the pointer on the window.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(
    () => () => {
      sphere.dispose();
      ring.dispose();
    },
    [sphere, ring],
  );

  useFrame((state, delta) => {
    if (reduced) return;
    const material = materialRef.current;
    if (material) material.uniforms.uTime.value = state.clock.elapsedTime;
    if (sphereRef.current) sphereRef.current.rotation.y += delta * 0.07;
    if (ringRef.current) ringRef.current.rotation.y -= delta * 0.05;
    const tilt = tiltRef.current;
    if (tilt) {
      tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, pointer.current.y * 0.35, 2.5, delta);
      tilt.rotation.y = THREE.MathUtils.damp(tilt.rotation.y, pointer.current.x * 0.5, 2.5, delta);
    }
  });

  // Desktop: sphere sits to the right of the headline. Mobile: centered behind it.
  const wide = size.width >= 1024;
  const position: [number, number, number] = wide ? [viewport.width * 0.23, 0, 0] : [0, viewport.height * 0.12, 0];
  const scale = wide ? 0.85 : Math.min(0.95, viewport.width / 5.2);
  const materialProps = {
    vertexShader,
    fragmentShader,
    uniforms,
    blending: palette.blending,
    transparent: true,
    depthWrite: false,
  };

  return (
    <group position={position} scale={scale}>
      <group ref={tiltRef}>
        <points ref={sphereRef} geometry={sphere}>
          <shaderMaterial ref={materialRef} {...materialProps} />
        </points>
        <points ref={ringRef} geometry={ring} rotation={[0.45, 0, -0.25]}>
          <shaderMaterial {...materialProps} />
        </points>
      </group>
    </group>
  );
}
