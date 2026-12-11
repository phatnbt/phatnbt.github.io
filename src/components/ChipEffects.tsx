import { Bloom, DepthOfField, EffectComposer } from '@react-three/postprocessing'

export default function ChipEffects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur luminanceThreshold={1.05} intensity={0.62} levels={4} />
      <DepthOfField target={[0, 0.7, 0]} bokehScale={0.85} focalLength={0.1} height={480} />
    </EffectComposer>
  )
}
