import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = { quality: "full" | "lite"; active: boolean };

const GOLD = "#e8c065";
const MARIGOLD = "#f0a030";
const PILLARS: [number, number][] = [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]];
const DIYAS: [number, number][] = [[-3.4, 1.2], [-2.2, 2.6], [0, 3.2], [2.2, 2.6], [3.4, 1.2]];

const frac = (n: number) => n - Math.floor(n);

function Petals({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      x: frac(Math.sin(i * 12.9898) * 43758.5453) * 9 - 4.5,
      z: frac(Math.sin(i * 78.233) * 12345.6789) * 6 - 3,
      speed: 0.25 + ((i * 7) % 10) / 40,
      phase: i * 0.7,
    })),
    [count],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    seeds.forEach((s, i) => {
      const y = 5 - ((t * s.speed + s.phase) % 6);
      dummy.position.set(s.x + Math.sin(t + s.phase) * 0.4, y, s.z);
      dummy.rotation.set(t + s.phase, t * 0.7, 0);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    });
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <circleGeometry args={[0.09, 5]} />
      <meshBasicMaterial color={MARIGOLD} side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

function Mandap() {
  return (
    <group position={[0, 0.1, 0]}>
      {PILLARS.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 1.4, z]}>
          <cylinderGeometry args={[0.1, 0.13, 2.8, 12]} />
          <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 3.3, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.9, 1.3, 4]} />
        <meshStandardMaterial color="#1c5560" metalness={0.3} roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.75, 0]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
        <torusGeometry args={[2.12, 0.07, 8, 4]} />
        <meshStandardMaterial color={MARIGOLD} emissive={MARIGOLD} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.2, 0.5, 1.2]} />
        <meshStandardMaterial color="#7a2a3a" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Diya({ x, z, light }: { x: number; z: number; light: boolean }) {
  return (
    <group position={[x, 0.15, z]}>
      <mesh>
        <sphereGeometry args={[0.2, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#b55a2a" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <coneGeometry args={[0.05, 0.2, 8]} />
        <meshBasicMaterial color="#ffd36b" />
      </mesh>
      {light && <pointLight position={[0, 0.4, 0]} intensity={2.2} distance={4} color="#ffb347" />}
    </group>
  );
}

function Rig({ children, base, x }: { children: React.ReactNode; base: number; x: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ camera, pointer, clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.35;
    const pull = Math.min(window.scrollY / 600, 1) * 3;
    camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (2.4 + pointer.y * 0.5 - camera.position.y) * 0.04;
    camera.position.z += (base + pull - camera.position.z) * 0.06;
    camera.lookAt(0, 1.2, 0);
  });
  return <group position={[x, 0, 0]}><group ref={group}>{children}</group></group>;
}

export default function HeroScene({ quality, active }: Props) {
  const full = quality === "full";
  return (
    <Canvas
      dpr={full ? [1, 2] : [1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 2.4, full ? 13 : 16], fov: 42 }}
      gl={{ antialias: full, powerPreference: "high-performance" }}
      aria-hidden
    >
      <ambientLight intensity={0.55} color="#9fd2d8" />
      <directionalLight position={[4, 6, 3]} intensity={1.2} color="#ffe0a8" />
      <pointLight position={[0, 3.5, 2]} intensity={25} distance={12} color="#ffc866" />
      <directionalLight position={[-5, 3, -4]} intensity={0.8} color="#4cc3d0" />
      <Rig base={full ? 13 : 16} x={full ? 3.2 : 0}>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[5.2, 5.4, 0.2, 48]} />
          <meshStandardMaterial color="#1f6f5c" roughness={0.9} />
        </mesh>
        <Mandap />
        {DIYAS.map(([x, z]) => <Diya key={`${x}${z}`} x={x} z={z} light={full} />)}
        <Petals count={full ? 70 : 26} />
      </Rig>
    </Canvas>
  );
}
