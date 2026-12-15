"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import { useReducedMotion } from "framer-motion";

/**
 * Decorative 3D botanical scenes, built from code (no external models).
 * Purely ornamental: aria-hidden, no interaction, no information carried.
 *  - sprout: a seedling rising from soil
 *  - leaves: a small cluster of leaves on a stem
 *  - globe:  a wireframe globe with a clinic-location marker
 * Rotation stops for users who prefer reduced motion.
 */
export type BotanicalVariant = "sprout" | "leaves" | "globe";

const PALETTE = {
  leaf: "#3F7A4E",
  leafDeep: "#315B3D",
  gold: "#D7B978",
  champagne: "#E8D9B0",
  soil: "#3B2A1E",
  earth: "#76513C",
  forest: "#123D2A",
};

function useSpin(enabled: boolean, speed: number) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (enabled && ref.current) ref.current.rotation.y += dt * speed;
  });
  return ref;
}

function Sprout({ spin }: { spin: boolean }) {
  const ref = useSpin(spin, 0.35);
  return (
    <group ref={ref} position={[0, 0.15, 0]}>
      {/* soil mound */}
      <mesh position={[0, -1.05, 0]} scale={[1.1, 0.22, 0.8]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial color={PALETTE.soil} roughness={0.95} />
      </mesh>
      {/* stem */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 1.7, 12]} />
        <meshStandardMaterial color={PALETTE.leafDeep} roughness={0.6} />
      </mesh>
      {/* two seed leaves */}
      <mesh position={[-0.3, 0.72, 0]} rotation={[0, 0, 0.5]} scale={[0.42, 0.11, 0.22]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial color={PALETTE.leaf} roughness={0.5} />
      </mesh>
      <mesh position={[0.3, 0.78, 0]} rotation={[0, 0, -0.5]} scale={[0.42, 0.11, 0.22]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial color={PALETTE.leaf} roughness={0.5} />
      </mesh>
    </group>
  );
}

const LEAF_LAYOUT: Array<{ pos: [number, number, number]; rot: [number, number, number]; color: string }> = [
  { pos: [-0.45, 0.35, 0.1], rot: [0, 0, 0.9], color: PALETTE.leaf },
  { pos: [0.45, 0.45, -0.1], rot: [0, 0, -0.9], color: PALETTE.leafDeep },
  { pos: [-0.25, 0.85, 0.2], rot: [0.3, 0, 0.35], color: PALETTE.leafDeep },
  { pos: [0.3, 0.95, -0.2], rot: [-0.3, 0, -0.35], color: PALETTE.leaf },
  { pos: [0, 1.2, 0], rot: [0, 0, 0], color: PALETTE.leafDeep },
];

function Leaves({ spin }: { spin: boolean }) {
  const ref = useSpin(spin, 0.3);
  return (
    <group ref={ref} position={[0, -0.9, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.03, 0.045, 1.3, 12]} />
        <meshStandardMaterial color={PALETTE.earth} roughness={0.8} />
      </mesh>
      {LEAF_LAYOUT.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={[0.5, 0.13, 0.26]}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshStandardMaterial color={leaf.color} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function Globe({ spin }: { spin: boolean }) {
  const ref = useRef<Group>(null);
  const pin = useRef<Mesh>(null);
  useFrame((state, dt) => {
    if (spin && ref.current) ref.current.rotation.y += dt * 0.25;
    if (pin.current) {
      // gentle bob, still when reduced motion is requested
      pin.current.position.y = 1.05 + (spin ? Math.sin(state.clock.elapsedTime * 2) * 0.03 : 0);
    }
  });
  return (
    <group ref={ref}>
      {/* solid core */}
      <mesh>
        <sphereGeometry args={[0.92, 48, 32]} />
        <meshStandardMaterial color={PALETTE.forest} roughness={0.9} />
      </mesh>
      {/* wireframe graticule */}
      <mesh>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color={PALETTE.gold} wireframe transparent opacity={0.35} />
      </mesh>
      {/* location marker, on the upper surface */}
      <mesh ref={pin} position={[0.35, 0.75, 0.55]}>
        <sphereGeometry args={[0.07, 20, 16]} />
        <meshStandardMaterial color={PALETTE.champagne} emissive={PALETTE.gold} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export function BotanicalScene({ variant }: { variant: BotanicalVariant }) {
  const reduced = useReducedMotion();
  const spin = !reduced;

  return (
    <Canvas
      camera={{ position: [0, 0.4, 4.2], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
      frameloop={spin ? "always" : "demand"}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.25} />
      <pointLight position={[-3, -1, 2]} intensity={0.6} color={PALETTE.champagne} />
      {variant === "sprout" && <Sprout spin={spin} />}
      {variant === "leaves" && <Leaves spin={spin} />}
      {variant === "globe" && <Globe spin={spin} />}
    </Canvas>
  );
}
