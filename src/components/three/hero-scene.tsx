
"use client";

import {
  Component,
  type ReactNode,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";

import DigitalCore from "./digital-core";
import SceneFallback from "./scene-fallback";

interface BoundaryProps {
  children: ReactNode;
}

interface BoundaryState {
  failed: boolean;
}

class SceneErrorBoundary extends Component<
  BoundaryProps,
  BoundaryState
> {
  state: BoundaryState = {
    failed: false,
  };

  static getDerivedStateFromError() {
    return {
      failed: true,
    };
  }

  render() {
    if (this.state.failed) {
      return <SceneFallback />;
    }

    return this.props.children;
  }
}

export default function HeroScene() {
  const { resolvedTheme } = useTheme();

  const lightMode =
    resolvedTheme === "light";

  return (
    <SceneErrorBoundary>

      <Canvas
        camera={{
          position: [0, 0, 8.5],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
        fallback={<SceneFallback />}
        style={{
          width: "100%",
          height: "100%",
          touchAction: "pan-y",
        }}
      >
        {/* Scene lighting */}
        <ambientLight intensity={1.1} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={2}
          color="#C4B5FD"
        />

        <pointLight
          position={[-3, -2, 3]}
          intensity={12}
          color="#22D3EE"
        />

        <pointLight
          position={[3, 2, -3]}
          intensity={8}
          color="#8B5CF6"
        />

        {/* Main 3D object */}
        <DigitalCore lightMode={lightMode} />

      </Canvas>

    </SceneErrorBoundary>
  );
}
