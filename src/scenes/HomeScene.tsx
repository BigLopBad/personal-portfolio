
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus } from "@react-three/drei";
import * as THREE from "three";

function Artifact() {
  const group = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current || !orbit.current) return;

    const pointer = state.pointer;

    group.current.rotation.y +=
      (pointer.x * 0.3 - group.current.rotation.y) * delta;

    group.current.rotation.x +=
      (-pointer.y * 0.2 - group.current.rotation.x) * delta;

    orbit.current.rotation.z += delta * 0.12;
  });

  return (
    <group>
      <group ref={group}>
        <mesh>
          <torusKnotGeometry args={[0.85, 0.2, 220, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#b79a67"
            metalness={0.85}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.15}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.16, 1]} />
          <meshStandardMaterial
            color="#e6dfd0"
            emissive="#8d7040"
            emissiveIntensity={0.4}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </group>

      <group ref={orbit}>
        <Torus args={[1.5, 0.009, 8, 160]} rotation={[1.1, 0.3, 0]}>
          <meshBasicMaterial color="#c5a46d" transparent opacity={0.65} />
        </Torus>

        <Torus args={[1.85, 0.006, 8, 160]} rotation={[0.2, 1.1, 0.5]}>
          <meshBasicMaterial color="#84704d" transparent opacity={0.45} />
        </Torus>

        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#e6dfd0" />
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
        <ambientLight intensity={0.45} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <pointLight position={[-3, -2, 2]} color="#c5a46d" intensity={15} />
        <pointLight position={[2, 1, -3]} color="#8d7040" intensity={5} />

        <Float speed={1} rotationIntensity={0.08} floatIntensity={0.18}>
          <Artifact />
        </Float>
      </Canvas>
    </div>
  );
}
