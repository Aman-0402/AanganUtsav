import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";

export type V3 = [number, number, number];

const MARIGOLD = ["#f0a030", "#f7c948", "#e0701c", "#f4b73c"];

type Props = { from: V3; to: V3; sag?: number; beads?: number; size?: number; colors?: string[]; glow?: boolean };

/** A string of beads hanging between two points: marigold garland, or glowing fairy lights. */
export default function Garland({ from, to, sag = 0.4, beads = 20, size = 0.07, colors = MARIGOLD, glow = false }: Props) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const key = `${from}|${to}|${sag}|${beads}|${colors.join()}`;
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const d = new THREE.Object3D();
    const c = new THREE.Color();
    for (let i = 0; i < beads; i++) {
      const t = beads === 1 ? 0 : i / (beads - 1);
      d.position.set(
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t - sag * 4 * t * (1 - t),
        from[2] + (to[2] - from[2]) * t,
      );
      d.scale.setScalar(1 + (i % 3) * 0.14);
      d.updateMatrix();
      m.setMatrixAt(i, d.matrix);
      m.setColorAt(i, c.set(colors[i % colors.length]));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, beads]}>
      <sphereGeometry args={[size, 8, 6]} />
      <meshStandardMaterial
        roughness={0.65}
        emissive={glow ? "#ffcf70" : "#000000"}
        emissiveIntensity={glow ? 3.2 : 0}
        toneMapped={!glow}
      />
    </instancedMesh>
  );
}
