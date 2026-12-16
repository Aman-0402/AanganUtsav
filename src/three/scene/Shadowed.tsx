import { useLayoutEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";

/** Makes every plain mesh inside cast and receive shadows. Does nothing when disabled. */
export default function Shadowed({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    if (!enabled) return;
    ref.current?.traverse((o) => {
      if ((o as THREE.Mesh).isMesh && !(o as THREE.InstancedMesh).isInstancedMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }, [enabled]);
  return <group ref={ref}>{children}</group>;
}
