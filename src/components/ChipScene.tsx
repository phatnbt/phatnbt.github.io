import { lazy, Suspense, useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Object3D,
  PMREMGenerator,
  Vector3,
  type InstancedMesh,
  type Points,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const ChipEffects = lazy(() => import('./ChipEffects'))

type XYZ = [number, number, number]
export type SceneControl = { x: number; y: number; separation: number }
type SceneProps = {
  control: RefObject<SceneControl>
  high: boolean
  canBoost: boolean
  active: boolean
  onError: () => void
  onReady: () => void
  onSlow: () => void
  onFast: () => void
  onSoftware?: () => void
}

function Instances({
  items,
  size,
  color,
  metalness = 0.62,
  emission = 0,
}: {
  items: { position: XYZ; rotation?: number }[]
  size: XYZ
  color: string
  metalness?: number
  emission?: number
}) {
  const mesh = useRef<InstancedMesh>(null)
  useEffect(() => {
    if (!mesh.current) return
    const transform = new Object3D()
    items.forEach(({ position, rotation }, index) => {
      transform.position.set(...position)
      transform.rotation.y = rotation ?? 0
      transform.updateMatrix()
      mesh.current!.setMatrixAt(index, transform.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.computeBoundingSphere()
  }, [items])
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, items.length]}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={0.38}
        emissive={color}
        emissiveIntensity={emission}
      />
    </instancedMesh>
  )
}

function Slab({
  size,
  position = [0, 0, 0],
  color,
  metalness = 0.45,
  glow = 0,
}: {
  size: XYZ
  position?: XYZ
  color: string
  metalness?: number
  glow?: number
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={0.36}
        emissive={color}
        emissiveIntensity={glow}
      />
    </mesh>
  )
}

const radial = (u: number, v: number, y: number, side: number): XYZ => {
  if (side === 0) return [u, y, v]
  if (side === 1) return [v, y, -u]
  if (side === 2) return [-u, y, -v]
  return [-v, y, u]
}

const traces = Array.from({ length: 72 }, (_, index) => {
  const side = Math.floor(index / 18)
  const lane = index % 18
  const across = (lane - 8.5) * 0.177
  const spread = across * 1.48
  const elbow = 2.03 + (lane % 5) * 0.075
  const end = 3.04 + (lane % 4) * 0.15
  return [
    radial(across, 1.51, 0.116, side),
    radial(across, elbow, 0.116, side),
    radial(spread, elbow + Math.abs(across - spread), 0.116, side),
    radial(spread, end, 0.116, side),
  ].map((point) => new Vector3(...point))
})

const vias = traces.map((path) => ({ position: path[3].toArray() as XYZ }))
const pins = Array.from({ length: 80 }, (_, index) => ({
  position: radial(((index % 20) - 9.5) * 0.156, 1.54, 0, Math.floor(index / 20)),
  rotation: (Math.floor(index / 20) * Math.PI) / 2,
}))
const dieTiles = Array.from({ length: 64 }, (_, index) => ({
  position: [((index % 8) - 3.5) * 0.203, 0.122, (Math.floor(index / 8) - 3.5) * 0.203] as XYZ,
}))
const capacitors = Array.from({ length: 24 }, (_, index) => ({
  position: radial(((index % 6) - 2.5) * 0.38, 2.98, 0.21, Math.floor(index / 6)),
  rotation: (Math.floor(index / 6) * Math.PI) / 2,
}))

function Board({ high }: { high: boolean }) {
  const paths = useMemo(() => {
    const geometry = new BufferGeometry()
    const positions = traces.flatMap((path) =>
      path.slice(1).flatMap((point, index) => [...path[index].toArray(), ...point.toArray()]),
    )
    geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
    return geometry
  }, [])
  const pulses = useRef<Points>(null)
  const count = high ? 30 : 12
  const buffer = useMemo(() => new Float32Array(count * 3), [count])
  useFrame(({ clock }) => {
    if (!pulses.current) return
    const time = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const path = traces[(i * 7) % traces.length]
      const progress = (time * (0.82 + (i % 4) * 0.17) + i * 0.83) % 3
      const segment = Math.floor(progress)
      const amount = progress - segment
      const from = path[segment],
        to = path[segment + 1]
      buffer[i * 3] = MathUtils.lerp(from.x, to.x, amount)
      buffer[i * 3 + 1] = 0.15
      buffer[i * 3 + 2] = MathUtils.lerp(from.z, to.z, amount)
    }
    pulses.current.geometry.attributes.position.needsUpdate = true
  })
  return (
    <group>
      <Slab size={[7.15, 0.2, 7.15]} color="#102344" />
      <Slab size={[7.19, 0.026, 7.19]} position={[0, -0.098, 0]} color="#4861a1" glow={0.24} />
      <lineSegments geometry={paths}>
        <lineBasicMaterial color="#3974ca" transparent opacity={0.73} />
      </lineSegments>
      <Instances items={vias} size={[0.059, 0.034, 0.059]} color="#58bacf" emission={0.36} />
      <Instances items={capacitors} size={[0.14, 0.15, 0.12]} color="#596786" />
      <points ref={pulses} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[buffer, 3]} />
        </bufferGeometry>
        <pointsMaterial color={new Color(0.23, 1.7, 2.9)} size={0.072} toneMapped={false} />
      </points>
    </group>
  )
}

const orbitPositions = new Float32Array(
  Array.from({ length: 85 }, (_, index) => {
    const angle = index * 2.39996
    const radius = 3.8 + (index % 24) * 0.11
    return [Math.cos(angle) * radius, Math.sin(index * 3.17) * 1.65, Math.sin(angle) * radius]
  }).flat(),
)

function Chip({ control, high }: Pick<SceneProps, 'control' | 'high'>) {
  const chip = useRef<Group>(null)
  const substrate = useRef<Group>(null)
  const silicon = useRef<Group>(null)
  const cap = useRef<Group>(null)
  const orbit = useRef<Points>(null)
  const separation = useRef(0)
  useFrame(({ camera, clock, size }, delta) => {
    const step = Math.min(delta, 0.05)
    const { x, y, separation: target } = control.current
    const amount = (separation.current = MathUtils.damp(separation.current, target, 6, step))
    const time = clock.elapsedTime
    chip.current!.rotation.y = MathUtils.damp(
      chip.current!.rotation.y,
      -0.12 + x * 0.35 + Math.sin(time * 0.42) * 0.12,
      4,
      step,
    )
    chip.current!.rotation.x = MathUtils.damp(chip.current!.rotation.x, y * 0.13, 4, step)
    chip.current!.position.y = Math.sin(time * 0.82) * 0.13
    substrate.current!.position.y = 0.25 + amount * 0.52
    silicon.current!.position.y = 0.53 + amount * 1.22
    cap.current!.position.y = 0.72 + amount * 2.44
    orbit.current!.rotation.y = time * 0.043
    const fit = Math.max(1, 0.98 / (size.width / Math.max(size.height, 1))) * (1.02 + amount * 0.12)
    camera.position.set(
      (7.8 - amount * 0.8) * fit,
      (7.1 - amount * 0.7) * fit,
      (9.4 + amount * 0.5) * fit,
    )
    camera.lookAt(0, 0.45 + amount * 0.83, 0)
  })
  return (
    <>
      <ambientLight intensity={0.58} />
      <directionalLight position={[2, 8, 6]} color="#e4edff" intensity={3.0} />
      <directionalLight position={[-6, 1, 2]} color="#267ddd" intensity={2.0} />
      <directionalLight position={[3, 4, -6]} color="#a855f7" intensity={2.4} />
      <group ref={chip}>
        <Board high={high} />
        <group ref={substrate} position={[0, 0.25, 0]}>
          <Slab size={[3.43, 0.18, 3.43]} color="#263784" />
          <Slab size={[3.51, 0.032, 3.51]} position={[0, -0.064, 0]} color="#7463d9" glow={0.32} />
          <Instances items={pins} size={[0.061, 0.058, 0.46]} color="#d1a970" />
        </group>
        <group ref={silicon} position={[0, 0.53, 0]}>
          <Slab size={[2.48, 0.17, 2.48]} color="#3f54a8" />
          <Slab size={[1.91, 0.04, 1.91]} position={[0, 0.092, 0]} color="#3a58bc" glow={0.4} />
          <Instances
            items={dieTiles}
            size={[0.177, 0.027, 0.177]}
            color="#577de0"
            emission={0.35}
          />
        </group>
        <group ref={cap} position={[0, 0.72, 0]}>
          <Slab size={[2.69, 0.23, 2.69]} color="#7884a6" metalness={0.8} />
          <Slab size={[2.61, 0.034, 2.61]} position={[0, 0.124, 0]} color="#566ea0" />
          <Slab size={[1.69, 0.04, 1.69]} position={[0, 0.149, 0]} color="#1d2845" />
          <Slab
            size={[0.68, 0.016, 0.061]}
            position={[0, 0.179, -0.21]}
            color="#70d9ff"
            glow={1.1}
          />
          <Slab
            size={[0.43, 0.016, 0.061]}
            position={[-0.125, 0.179, 0.0]}
            color="#70d9ff"
            glow={1.1}
          />
          <Slab
            size={[0.051, 0.016, 0.48]}
            position={[-0.34, 0.179, 0.0]}
            color="#70d9ff"
            glow={1.1}
          />
        </group>
      </group>
      <points ref={orbit}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#78a8ec"
          size={0.036}
          transparent
          opacity={0.62}
          depthWrite={false}
        />
      </points>
    </>
  )
}

function softwareRenderer(context: WebGL2RenderingContext | WebGLRenderingContext) {
  const debug = context.getExtension('WEBGL_debug_renderer_info')
  const renderer = debug ? String(context.getParameter(debug.UNMASKED_RENDERER_WEBGL)) : ''
  return /swiftshader|llvmpipe|software/i.test(renderer)
}

function SceneLifecycle({
  high,
  onError,
  onReady,
  onSlow,
  canBoost,
  onFast,
}: Omit<SceneProps, 'control' | 'active'>) {
  const { gl, scene } = useThree()
  const announced = useRef(false)
  const timing = useRef({ frames: 0, total: 0 })
  const boostChecked = useRef(false)
  useFrame(({ clock }, delta) => {
    if (!announced.current) {
      announced.current = true
      onReady()
    }
    if ((!high && (!canBoost || boostChecked.current)) || clock.elapsedTime < 1.5 || delta >= 0.25)
      return
    timing.current.frames++
    timing.current.total += delta
    if (timing.current.frames < 90) return
    const average = timing.current.total / timing.current.frames
    timing.current = { frames: 0, total: 0 }
    if (high) {
      if (average > 0.039) onSlow()
      return
    }
    boostChecked.current = true
    if (average < 0.024 && !softwareRenderer(gl.getContext())) onFast()
  })
  useEffect(() => {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', onError)
    return () => canvas.removeEventListener('webglcontextlost', onError)
  }, [gl, onError])
  useEffect(() => {
    if (!high) return
    const room = new RoomEnvironment()
    const generator = new PMREMGenerator(gl)
    const target = generator.fromScene(room, 0.05)
    scene.environment = target.texture
    scene.environmentIntensity = 0.7
    return () => {
      scene.environment = null
      target.dispose()
      generator.dispose()
      room.dispose()
    }
  }, [gl, high, scene])
  return null
}

export default function ChipScene({
  control,
  high,
  active,
  onError,
  onReady,
  onSlow,
  onFast,
  onSoftware,
  canBoost,
}: SceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
      camera={{ fov: 37, near: 0.1, far: 55, position: [7.8, 7.1, 9.4] }}
      dpr={high ? [1, 1.35] : 1}
      onCreated={({ gl }) => {
        if (onSoftware && softwareRenderer(gl.getContext())) onSoftware()
      }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: high ? 'high-performance' : 'low-power',
      }}
    >
      <color attach="background" args={['#0b1430']} />
      <SceneLifecycle
        high={high}
        canBoost={canBoost}
        onError={onError}
        onReady={onReady}
        onSlow={onSlow}
        onFast={onFast}
      />
      <Chip control={control} high={high} />
      {high && (
        <Suspense fallback={null}>
          <ChipEffects />
        </Suspense>
      )}
    </Canvas>
  )
}
