import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

/** Glow and vignette. Loaded after the scene is already visible. */
export default function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.9} luminanceThreshold={0.85} luminanceSmoothing={0.25} mipmapBlur />
      <Vignette offset={0.25} darkness={0.65} />
    </EffectComposer>
  );
}
