import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from 'three'

export function mountRobot(
  stage: HTMLElement,
  {
    exploded,
    ready,
    unavailable,
  }: {
    exploded: () => boolean
    ready: () => void
    unavailable: () => void
  },
) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!context) {
    unavailable()
    return
  }
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  } catch {
    unavailable()
    return
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const dpr = Math.min(devicePixelRatio || 1, stage.clientWidth > 650 ? 1.45 : 1.2)
  renderer.setPixelRatio(dpr)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.36
  renderer.domElement.setAttribute('aria-hidden', 'true')
  stage.append(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.1, 50)
  const root = new Group()
  scene.add(root, new AmbientLight(0xa6c3f1, 1.5))
  const lights = [
    { color: 0xe8f4ff, strength: 3.8, position: [2, 7, 5] as const },
    { color: 0x46dcff, strength: 3.2, position: [-4, 4, -3] as const },
    { color: 0x8057ff, strength: 2.4, position: [2, 2, -4] as const },
  ]
  for (const { color, strength, position } of lights) {
    const light = new DirectionalLight(color, strength)
    light.position.set(position[0], position[1], position[2])
    scene.add(light)
  }

  const materials = {
    shell: new MeshStandardMaterial({ color: 0xd4e1ec, metalness: 0.42, roughness: 0.32 }),
    spine: new MeshStandardMaterial({ color: 0x263a55, metalness: 0.57, roughness: 0.38 }),
    rubber: new MeshStandardMaterial({ color: 0x101b2b, roughness: 0.72 }),
    board: new MeshStandardMaterial({ color: 0x102f43, metalness: 0.3, roughness: 0.52 }),
    trace: new MeshBasicMaterial({ color: 0x176879 }),
    pins: new MeshStandardMaterial({ color: 0xbea47e, metalness: 0.57, roughness: 0.42 }),
    signal: new MeshBasicMaterial({ color: 0x72f5ff }),
    violet: new MeshBasicMaterial({ color: 0xae89ff }),
  }
  const geometries = new Set<BufferGeometry>()
  const disposableMaterials = new Set<Material>(Object.values(materials))
  const mesh = (
    parent: Group,
    geometry: BufferGeometry,
    material: Material,
    x: number,
    y: number,
    z: number,
  ) => {
    geometries.add(geometry)
    const part = new Mesh(geometry, material)
    part.position.set(x, y, z)
    parent.add(part)
    return part
  }
  const box = (
    parent: Group,
    w: number,
    h: number,
    d: number,
    material: Material,
    x: number,
    y: number,
    z: number,
  ) => mesh(parent, new BoxGeometry(w, h, d), material, x, y, z)
  const disc = (
    parent: Group,
    r: number,
    height: number,
    material: Material,
    x: number,
    y: number,
    z: number,
  ) => mesh(parent, new CylinderGeometry(r, r, height, 40), material, x, y, z)

  const deck = new Group()
  root.add(deck)
  box(deck, 5.7, 0.08, 3.72, materials.rubber, 0, -0.13, 0)
  box(deck, 5.52, 0.09, 3.52, materials.board, 0, -0.045, 0)
  for (const x of [-2.5, 2.5]) {
    for (const z of [-1.55, 1.55]) {
      disc(deck, 0.101, 0.049, materials.pins, x, 0.022, z)
      disc(deck, 0.038, 0.052, materials.rubber, x, 0.029, z)
    }
  }

  const split: { part: Group; normal: Vector3; offset: Vector3 }[] = []
  const movable = (parent: Group, x: number, y: number, z: number, offset: Vector3) => {
    const part = new Group()
    part.position.set(x, y, z)
    parent.add(part)
    split.push({ part, normal: part.position.clone(), offset })
    return part
  }
  const chip = movable(deck, 1.63, 0.13, 0.83, new Vector3(0, 0.49, 0.2))
  box(chip, 0.63, 0.23, 0.63, materials.rubber, 0, 0, 0)
  box(chip, 0.47, 0.02, 0.47, materials.shell, 0, 0.125, 0)
  for (let i = -3; i <= 3; i++) {
    box(chip, 0.83, 0.035, 0.025, materials.pins, 0, -0.09, i * 0.079)
    box(chip, 0.025, 0.035, 0.83, materials.pins, i * 0.079, -0.09, 0)
  }
  for (const x of [0.38, 0.78, 1.01, 2.23]) {
    box(deck, 0.16, 0.11, 0.24, materials.spine, x, 0.06, 1.3)
    box(deck, 0.09, 0.018, 0.16, materials.pins, x, 0.12, 1.3)
  }

  const paths = [
    [
      [-2.32, 1.22],
      [-0.35, 1.22],
      [0.13, 0.77],
      [1.63, 0.77],
    ],
    [
      [-2.25, -1.29],
      [-1.2, -1.29],
      [-0.7, -0.79],
      [1.05, -0.79],
      [1.63, -0.21],
      [1.63, 0.68],
    ],
    [
      [-2.27, 0.96],
      [-0.48, 0.96],
      [-0.06, 0.55],
      [1.35, 0.55],
    ],
    [
      [-2.27, 0.74],
      [-0.6, 0.74],
      [-0.19, 0.33],
      [0.86, 0.33],
    ],
    [
      [-0.12, -1.43],
      [1.74, -1.43],
      [2.34, -0.88],
      [2.34, 0.69],
      [1.94, 0.69],
    ],
    [
      [0.94, 1.41],
      [1.6, 1.41],
      [1.87, 1.12],
      [2.34, 1.12],
    ],
  ]
  const pulses = paths.map((points, index) => {
    const path = new CatmullRomCurve3(
      points.map(([x, z]) => new Vector3(x, 0.017, z)),
      false,
      'catmullrom',
      0.15,
    )
    mesh(deck, new TubeGeometry(path, 32, 0.013, 4, false), materials.trace, 0, 0, 0)
    const point = mesh(
      deck,
      new SphereGeometry(0.038, 8, 6),
      index % 3 === 0 ? materials.violet : materials.signal,
      0,
      0,
      0,
    )
    return { path, point }
  })

  const arm = new Group()
  arm.position.set(-0.88, 0, -0.36)
  root.add(arm)
  disc(arm, 0.73, 0.15, materials.spine, 0, 0.16, 0)
  disc(arm, 0.58, 0.12, materials.shell, 0, 0.29, 0)
  disc(arm, 0.48, 0.3, materials.rubber, 0, 0.46, 0)
  const pedestal = movable(arm, 0, 0.62, 0, new Vector3(0, 0.13, 0))
  disc(pedestal, 0.51, 0.13, materials.shell, 0, 0, 0)
  const rim = mesh(pedestal, new TorusGeometry(0.48, 0.019, 8, 46), materials.signal, 0, 0.058, 0)
  rim.rotation.x = Math.PI / 2

  const pivots = [
    [0, 0.85],
    [-0.26, 2.34],
    [1.31, 3.42],
    [2.47, 2.65],
  ]
  function link(from: number, to: number, thickness: number) {
    const [ax, ay] = pivots[from]
    const [bx, by] = pivots[to]
    const length = Math.hypot(bx - ax, by - ay)
    const midpointX = (ax + bx) / 2
    const midpointY = (ay + by) / 2
    const core = new Group()
    core.position.set(midpointX, midpointY, 0)
    core.rotation.z = Math.atan2(by - ay, bx - ax) - Math.PI / 2
    arm.add(core)
    box(core, thickness * 0.66, length, 0.42, materials.spine, 0, 0, 0)
    const left = movable(core, 0, 0, 0.27, new Vector3(0, 0, 0.43))
    const right = movable(core, 0, 0, -0.27, new Vector3(0, 0, -0.39))
    box(left, thickness, length * 0.83, 0.14, materials.shell, 0, 0, 0)
    box(right, thickness, length * 0.83, 0.14, materials.shell, 0, 0, 0)
    box(left, 0.025, length * 0.62, 0.018, materials.signal, thickness * 0.27, 0, 0.078)
    box(left, thickness * 0.28, length * 0.47, 0.024, materials.spine, -thickness * 0.13, 0, 0.076)
  }
  link(0, 1, 0.53)
  link(1, 2, 0.53)
  link(2, 3, 0.4)

  pivots.forEach(([x, y], index) => {
    const radius = [0.37, 0.36, 0.32, 0.245][index]
    const joint = disc(arm, radius, 0.7, materials.spine, x, y, 0)
    joint.rotation.x = Math.PI / 2
    for (const side of [-1, 1]) {
      const cap = movable(arm, x, y, side * 0.36, new Vector3(0, 0, side * 0.55))
      const shell = disc(cap, radius * 0.92, 0.085, materials.shell, 0, 0, 0)
      shell.rotation.x = Math.PI / 2
      const hub = disc(cap, radius * 0.44, 0.1, materials.rubber, 0, 0, 0)
      hub.rotation.x = Math.PI / 2
      mesh(
        cap,
        new TorusGeometry(radius * 0.62, 0.014, 7, 32),
        materials.signal,
        0,
        0,
        side * 0.049,
      )
      for (const angle of [0, 1, 2, 3]) {
        const pin = disc(
          cap,
          0.021,
          0.013,
          materials.pins,
          Math.cos((angle * Math.PI) / 2) * radius * 0.76,
          Math.sin((angle * Math.PI) / 2) * radius * 0.76,
          side * 0.049,
        )
        pin.rotation.x = Math.PI / 2
      }
    }
  })

  const claw = movable(arm, 2.54, 2.65, 0, new Vector3(0.45, -0.2, 0))
  claw.rotation.z = 0.45
  box(claw, 0.48, 0.23, 0.51, materials.shell, 0, -0.17, 0)
  box(claw, 0.43, 0.2, 0.42, materials.spine, 0, -0.34, 0)
  const fingers = [-1, 1].map((side) => {
    const finger = new Group()
    claw.add(finger)
    finger.position.set(side * 0.2, -0.4, 0)
    box(finger, 0.105, 0.36, 0.3, materials.shell, side * 0.035, -0.13, 0)
    const tip = box(finger, 0.1, 0.19, 0.245, materials.rubber, side * 0.005, -0.37, 0)
    tip.rotation.z = side * -0.55
    return { finger, side }
  })

  const shadowMaterial = new MeshBasicMaterial({
    color: new Color('#0a1726'),
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  })
  disposableMaterials.add(shadowMaterial)
  const shadow = mesh(root, new CircleGeometry(3.7, 50), shadowMaterial, 0, -0.19, 0)
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.y = 0.78

  let visible = true
  let frameCount = 0
  let separation = 0
  let lost = false
  let pointerX = 0
  let pointerY = 0
  function render(time: number) {
    if (lost || !visible || document.hidden) return
    const animated = !reduced.matches
    const t = animated ? time / 1000 : 0
    const aspect = camera.aspect
    const scroll = animated ? Math.min(1, window.scrollY / 750) : 0
    root.rotation.y =
      -0.16 + (animated ? pointerX * 0.13 + Math.sin(t * 0.48) * 0.075 - scroll * 0.22 : 0)
    const cameraDistance = aspect < 1.1 ? 10 * (1.1 / Math.max(aspect, 0.7)) : 10
    camera.position.set(
      3.5 + scroll * 1.3,
      4.2 - scroll * 0.3 + (animated ? pointerY * 0.28 : 0),
      cameraDistance,
    )
    camera.lookAt(0.03, 1.52, 0)
    separation += ((exploded() ? 1 : 0) - separation) * (animated ? 0.095 : 1)
    for (const { part, normal, offset } of split)
      part.position.copy(normal).addScaledVector(offset, separation)
    for (const { finger, side } of fingers)
      finger.rotation.z = side * (0.13 + Math.sin(t * 1.625) * 0.065 + separation * 0.16)
    for (const [index, { path, point }] of pulses.entries()) {
      path.getPointAt((t * 0.23 + index * 0.17) % 1, point.position)
    }
    renderer.render(scene, camera)
    if (frameCount++ === 0) ready()
  }
  const fit = () => {
    const { clientWidth: width, clientHeight: height } = stage
    camera.aspect = Math.max(1, width) / Math.max(1, height)
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render(performance.now())
  }
  const resizeObserver = new ResizeObserver(fit)
  resizeObserver.observe(stage)
  const sync = () => renderer.setAnimationLoop(visible && !document.hidden && !lost ? render : null)
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  viewObserver.observe(stage)
  const pointAt = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const rect = stage.getBoundingClientRect()
    pointerX = (2 * (event.clientX - rect.left)) / rect.width - 1
    pointerY = (2 * (event.clientY - rect.top)) / rect.height - 1
  }
  const resetPoint = () => {
    pointerX = 0
    pointerY = 0
  }
  const onLost = () => {
    lost = true
    sync()
    unavailable()
  }
  renderer.domElement.addEventListener('webglcontextlost', onLost)
  stage.addEventListener('pointermove', pointAt)
  stage.addEventListener('pointerleave', resetPoint)
  document.addEventListener('visibilitychange', sync)
  fit()
  sync()
  return () => {
    renderer.setAnimationLoop(null)
    resizeObserver.disconnect()
    viewObserver.disconnect()
    document.removeEventListener('visibilitychange', sync)
    stage.removeEventListener('pointermove', pointAt)
    stage.removeEventListener('pointerleave', resetPoint)
    renderer.domElement.removeEventListener('webglcontextlost', onLost)
    for (const geometry of geometries) geometry.dispose()
    for (const material of disposableMaterials) material.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
