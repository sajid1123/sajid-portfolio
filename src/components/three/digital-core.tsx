
"use client";

import { useMemo, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import * as THREE from "three";

interface DigitalCoreProps {
  lightMode?: boolean;
}

export default function DigitalCore({
  lightMode = false,
}: DigitalCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const purple = lightMode
    ? "#6D28D9"
    : "#A78BFA";

  const cyan = lightMode
    ? "#0E7490"
    : "#22D3EE";

  // Deterministic particle positions.
  const particlePositions = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = i * 2.399963;
      const vertical =
        1 - (i / (count - 1)) * 2;

      const horizontal = Math.sqrt(
        Math.max(0, 1 - vertical * vertical)
      );

      const radius =
        2.3 + ((i * 37) % 100) / 140;

      positions[i * 3] =
        Math.cos(angle) * horizontal * radius;

      positions[i * 3 + 1] =
        vertical * radius;

      positions[i * 3 + 2] =
        Math.sin(angle) * horizontal * radius;
    }

    return positions;
  }, []);

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.x =
        THREE.MathUtils.damp(
          groupRef.current.rotation.x,
          state.pointer.y * 0.25,
          4,
          step
        );

      groupRef.current.rotation.y =
        THREE.MathUtils.damp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.35,
          4,
          step
        );

      groupRef.current.position.y =
        Math.sin(time * 0.8) * 0.1;
    }

    if (outerRef.current) {
      outerRef.current.rotation.y +=
        step * 0.13;

      outerRef.current.rotation.x +=
        step * 0.06;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -=
        step * 0.25;

      innerRef.current.rotation.z +=
        step * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.y +=
        step * 0.09;

      ringRef.current.rotation.z +=
        step * 0.05;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y +=
        step * 0.035;
    }
  });

  return (
    <group ref={groupRef}>

      {/* Outer wireframe geometry */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.65, 1]} />

        <meshBasicMaterial
          color={purple}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Transparent outer shell */}
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />

        <meshStandardMaterial
          color="#8B5CF6"
          transparent
          opacity={0.045}
          roughness={0.3}
          depthWrite={false}
        />
      </mesh>

      {/* Central solid core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.72, 0]} />

        <meshStandardMaterial
          color="#7C3AED"
          emissive="#6D28D9"
          emissiveIntensity={0.6}
          metalness={0.55}
          roughness={0.25}
          flatShading
        />
      </mesh>

      {/* Inner wireframe */}
      <mesh>
        <icosahedronGeometry args={[0.78, 0]} />

        <meshBasicMaterial
          color={cyan}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Orbital rings */}
      <group ref={ringRef}>

        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry
            args={[2.05, 0.009, 8, 96]}
          />

          <meshBasicMaterial
            color={purple}
            transparent
            opacity={0.7}
          />
        </mesh>

        <mesh
          rotation={[
            Math.PI / 2.5,
            Math.PI / 3,
            0,
          ]}
        >
          <torusGeometry
            args={[2.2, 0.008, 8, 96]}
          />

          <meshBasicMaterial
            color={cyan}
            transparent
            opacity={0.6}
          />
        </mesh>

        <mesh
          rotation={[
            0,
            Math.PI / 2.5,
            Math.PI / 4,
          ]}
        >
          <torusGeometry
            args={[2.35, 0.007, 8, 96]}
          />

          <meshBasicMaterial
            color={purple}
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Orbital nodes */}
        <mesh position={[2.05, 0, 0]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color={cyan} />
        </mesh>

        <mesh position={[-2.05, 0, 0]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial color={purple} />
        </mesh>

      </group>

      {/* Floating particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color={purple}
          size={0.025}
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

    </group>
  );
}
