import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus } from "@react-three/drei";
import * as THREE from "three";

/**
 * Hero artifact — an aged-brass knot with orbiting rings.
 * Refined for the "Living Archive" direction: rougher metal,
 * slower motion, warmer low-key lighting.
 */
function Artifact() {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const idle = useRef(0);

  useFrame((state, delta) => {
    if (!group.current || !orbit.current) return;

    const pointer = state.pointer;
    idle.current += delta;

    // ease toward pointer, with a slow drift when idle
    const targetY = pointer.x * 0.32 + Math.sin(idle.current * 0.24) * 0.08;
    const targetX = -pointer.y * 0.2 + Math.cos(idle.current * 0.19) * 0.05;

    group.current.rotation.y +=
      (targetY - group.current.rotation.y) * delta * 1.6;
    group.current.rotation.x +=
      (targetX - group.current.rotation.x) * delta * 1.6;

    orbit.current.rotation.z += delta * 0.09;
  });

  return (
    <group>
      <group ref={group}>
        <mesh castShadow>
          <torusKnotGeometry args={[0.85, 0.2, 220, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#a8895c"
            metalness={0.92}
            roughness={0.34}
            clearcoat={0.55}
            clearcoatRoughness={0.35}
            reflectivity={0.6}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.16, 1]} />
          <meshStandardMaterial
            color="#eae4d6"
            emissive="#8d7040"
            emissiveIntensity={0.28}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      </group>

      <group ref={orbit}>
        <Torus args={[1.5, 0.008, 8, 160]} rotation={[1.1, 0.3, 0]}>
          <meshBasicMaterial color="#c5a46d" transparent opacity={0.55} />
        </Torus>

        <Torus args={[1.85, 0.005, 8, 160]} rotation={[0.2, 1.1, 0.5]}>
          <meshBasicMaterial color="#84704d" transparent opacity={0.4} />
        </Torus>

        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#eae4d6" />
        </mesh>

        <mesh position={[-1.2, 0.4, 0.2]}>
          <sphereGeometry args={[0.026, 16, 16]} />
          <meshBasicMaterial color="#c74a31" />
        </mesh>
      </group>
    </group>
  );
}

export default function HomeScene() {
  return (
    <div className="home-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={1.7} />
        <pointLight position={[-3, -2, 2]} color="#c5a46d" intensity={9} />
        <pointLight position={[2, 1, -3]} color="#8d7040" intensity={4} />
        <pointLight position={[0, 3, -1]} color="#c74a31" intensity={2} />

        <Float speed={1} rotationIntensity={0.07} floatIntensity={0.16}>
          <Artifact />
        </Float>
      </Canvas>
    </div>
  );
}
