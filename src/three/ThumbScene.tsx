import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type Kind = "lawn" | "hall" | "room";

function Model({ kind }: { kind: Kind }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.5;
  });
  return (
    <group ref={g} position={[0, -0.6, 0]}>
      {kind === "lawn" && (
        <>
          <mesh><cylinderGeometry args={[1.5, 1.6, 0.15, 32]} /><meshStandardMaterial color="#1f6f5c" /></mesh>
          {[[-0.7, 0.4], [0.8, 0.2], [0, -0.8]].map(([x, z]) => (
            <group key={`${x}${z}`} position={[x, 0, z]}>
              <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.05, 0.07, 0.5, 8]} /><meshStandardMaterial color="#6b4a2a" /></mesh>
              <mesh position={[0, 0.85, 0]}><coneGeometry args={[0.32, 0.8, 10]} /><meshStandardMaterial color="#2f8f5f" /></mesh>
            </group>
          ))}
          <mesh position={[0.1, 0.2, 0.6]}><boxGeometry args={[0.9, 0.2, 0.45]} /><meshStandardMaterial color="#e8c065" metalness={0.5} roughness={0.4} /></mesh>
        </>
      )}
      {kind === "hall" && (
        <>
          <mesh position={[0, 0.5, 0]}><boxGeometry args={[2, 1, 1.3]} /><meshStandardMaterial color="#d9c9a8" /></mesh>
          <mesh position={[0, 1.25, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.65, 0.65, 2.1, 3]} /><meshStandardMaterial color="#1c5560" /></mesh>
          <mesh position={[0, 0.4, 0.66]}><boxGeometry args={[0.5, 0.8, 0.05]} /><meshStandardMaterial color="#e8c065" emissive="#e8c065" emissiveIntensity={0.4} /></mesh>
        </>
      )}
      {kind === "room" && (
        <>
          <mesh position={[0, 0.3, 0]}><boxGeometry args={[2, 0.4, 1.3]} /><meshStandardMaterial color="#7a4a2a" /></mesh>
          <mesh position={[0, 0.6, 0.05]}><boxGeometry args={[1.8, 0.25, 1.1]} /><meshStandardMaterial color="#f0e6d2" /></mesh>
          <mesh position={[-0.7, 0.8, 0.1]}><boxGeometry args={[0.5, 0.15, 0.7]} /><meshStandardMaterial color="#e8c065" /></mesh>
          <mesh position={[-1.0, 0.9, 0]}><boxGeometry args={[0.1, 1, 1.3]} /><meshStandardMaterial color="#5a3820" /></mesh>
        </>
      )}
    </group>
  );
}

export default function ThumbScene({ kind }: { kind: Kind }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.6, 4.2], fov: 38 }} aria-hidden>
      <ambientLight intensity={0.8} color="#bfe6ea" />
      <directionalLight position={[3, 4, 3]} intensity={1.6} color="#ffe0a8" />
      <Model kind={kind} />
    </Canvas>
  );
}
