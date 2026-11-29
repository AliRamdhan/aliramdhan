"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { LIGHT_THEME, useTheme } from "@/lib/theme";

const WIDTH = 26;
const DEPTH = 16;
const SPACING = 0.2;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    // Slow, overlapping swells.
    float h = sin(p.x * 0.45 + uTime * 0.5) * 0.22
            + cos(p.z * 0.6 + uTime * 0.35) * 0.18
            + sin((p.x + p.z) * 0.25 + uTime * 0.25) * 0.12;
    // Soft bump that follows the pointer.
    float d = distance(p.xz, uPointer);
    h += 0.35 * exp(-d * d * 0.35);
    p.y += h;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio / -mv.z;
    // Fade toward the horizon and the side edges.
    float depthFade = smoothstep(-22.0, -5.0, mv.z);
    float edgeFade = 1.0 - smoothstep(WIDTH_HALF * 0.55, WIDTH_HALF, abs(p.x));
    vAlpha = depthFade * edgeFade * (0.35 + h * 0.6);
  }
`.replaceAll("WIDTH_HALF", (WIDTH / 2).toFixed(1));

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.2, d) * clamp(vAlpha, 0.0, 1.0) * uOpacity);
  }
`;

function buildGrid() {
  const cols = Math.round(WIDTH / SPACING);
  const rows = Math.round(DEPTH / SPACING);
  const positions = new Float32Array(cols * rows * 3);
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions[i++] = c * SPACING - WIDTH / 2;
      positions[i++] = 0;
      positions[i++] = -r * SPACING + 2;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

/** A field of dots rolling in slow waves, with a gentle swell under the cursor. */
export function WaveField({ reduced }: { reduced: boolean }) {
  const light = useTheme() === LIGHT_THEME;
  const { viewport, invalidate } = useThree();
  const dpr = viewport.dpr;
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => buildGrid(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 22 },
      uPixelRatio: { value: dpr },
      uPointer: { value: new THREE.Vector2(0, -3) },
      uColor: { value: new THREE.Color(light ? "#111111" : "#f2f2f2") },
      uOpacity: { value: light ? 0.55 : 0.6 },
    }),
    [dpr, light],
  );

  useEffect(() => invalidate(), [uniforms, invalidate]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (reduced) return;
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    // Map the cursor onto the field (x across, y into depth) with easing.
    const target = material.uniforms.uPointer.value as THREE.Vector2;
    target.x = THREE.MathUtils.damp(target.x, pointer.current.x * 7, 2, delta);
    target.y = THREE.MathUtils.damp(target.y, -3 + pointer.current.y * 3, 2, delta);
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
