"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// ─── Constants ───────────────────────────────────────────────────
const PARTICLE_COUNT = 1200;
const SPREAD_XZ = 8;
const SPREAD_Y = 4;
const ROTATION_SPEED = 0.03;
const PARTICLE_SIZE = 0.007;
const PARTICLE_COLOR = "#00C6FF";

function Particles() {
  const ref = useRef<THREE.Points>(null);

  // Pre-compute random positions once
  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * SPREAD_XZ * 2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * SPREAD_Y * 2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * SPREAD_XZ;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * ROTATION_SPEED;
    ref.current.rotation.x = Math.sin(t * 0.015) * 0.08;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={PARTICLE_COLOR}
        size={PARTICLE_SIZE}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

export function ParticleField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 55 }}
      style={{ background: "transparent" }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 1.5]}
    >
      <Particles />
    </Canvas>
  );
}
