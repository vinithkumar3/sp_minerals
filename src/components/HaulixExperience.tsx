import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ChevronDown,
  Factory,
  MessageCircle,
  Truck,
} from 'lucide-react'
import { BUSINESS_CONFIG, buildProductWhatsAppUrl } from '../config/business'
import { PlantToSiteJourney } from './PlantToSiteJourney'

gsap.registerPlugin(ScrollTrigger)

interface MaterialSpec {
  id: string
  label: string
  gradation: string
  hex: number
  swatch: string
}

const MATERIALS: MaterialSpec[] = [
  { id: 'm-sand', label: 'M Sand', gradation: '0–4.75 mm', hex: 0x6f747c, swatch: '#6f747c' },
  { id: 'p-sand', label: 'P Sand', gradation: '0–2.36 mm', hex: 0x9fa5ad, swatch: '#9fa5ad' },
  { id: 'agg-20mm', label: '20 MM', gradation: '20 mm Angular', hex: 0x525a66, swatch: '#525a66' },
  { id: 'agg-40mm', label: '40 MM', gradation: '40 mm Heavy', hex: 0x3e4652, swatch: '#3e4652' },
]

interface Chapter {
  code: string
  title: string
  subtitle: string
  entity: 'SP MINERALS' | 'KVR SUPPLIERS' | 'ONE OPERATION'
}

const CHAPTERS: Chapter[] = [
  {
    code: '01',
    title: 'SP MINERALS Manufacturing Plant',
    subtitle:
      'Precision granite crushing, vibrating screening, and clean multi-grade stockpiles operating 24/7 across Nagari & Utthukottai.',
    entity: 'SP MINERALS',
  },
  {
    code: '02',
    title: 'Overhead Silo Loading',
    subtitle:
      'Freshly graded material drops cleanly into the heavy-duty tipper body — zero contamination, consistent quality every load.',
    entity: 'ONE OPERATION',
  },
  {
    code: '03',
    title: 'Heavy-Duty Fleet In Transit',
    subtitle:
      'KVR SUPPLIERS branded multi-axle tippers haul SP MINERALS materials straight from plant gate to your construction site.',
    entity: 'KVR SUPPLIERS',
  },
  {
    code: '04',
    title: 'Hydraulic Unloading At Site',
    subtitle:
      'Tailgate unlocks, the 3-stage telescopic ram extends smoothly, and clean aggregate pours onto your designated site drop zone.',
    entity: 'KVR SUPPLIERS',
  },
  {
    code: '05',
    title: 'Manufactured at SP MINERALS. Delivered by KVR SUPPLIERS.',
    subtitle:
      'Two connected business identities operating as one seamless chain — from our crusher to stronger foundations.',
    entity: 'ONE OPERATION',
  },
]

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v))
}

function smooth(t: number): number {
  const c = clamp(t)
  return c * c * (3 - 2 * c)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function HaulixExperience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const [materialId, setMaterialId] = useState<string>(MATERIALS[0].id)
  const [chapterIdx, setChapterIdx] = useState(0)
  const [progress, setProgress] = useState(0)
  const [webglReady, setWebglReady] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Ref for live Three.js material color updates without recreating WebGL scene
  const matColorRef = useRef<number>(MATERIALS[0].hex)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    if (!detectWebGL()) {
      setWebglReady(false)
    }
  }, [])

  useEffect(() => {
    const found = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0]
    matColorRef.current = found.hex
  }, [materialId])

  useEffect(() => {
    if (!webglReady || reducedMotion) return
    const container = canvasWrapRef.current
    const triggerEl = sectionRef.current
    if (!container || !triggerEl) return

    // ========== 1. SCENE, CAMERA, RENDERER ==========
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0f1218)
    scene.fog = new THREE.FogExp2(0x11151d, 0.0175)

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 160)
    camera.position.set(-22, 6.2, 13.5)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    // ========== 2. LIGHTING ==========
    const hemi = new THREE.HemisphereLight(0xb8c6df, 0x2c2926, 0.85)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xffe7c4, 2.35)
    keyLight.position.set(16, 26, 18)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(2048, 2048)
    keyLight.shadow.camera.near = 2
    keyLight.shadow.camera.far = 85
    keyLight.shadow.camera.left = -30
    keyLight.shadow.camera.right = 30
    keyLight.shadow.camera.top = 18
    keyLight.shadow.camera.bottom = -18
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xd9262e, 0.75)
    rimLight.position.set(-24, 12, -16)
    scene.add(rimLight)

    const plantFlood = new THREE.PointLight(0xffcf86, 18, 28, 1.4)
    plantFlood.position.set(-14.5, 9.5, 2)
    scene.add(plantFlood)

    const siteFlood = new THREE.PointLight(0xffb973, 14, 26, 1.4)
    siteFlood.position.set(14.5, 9, -1)
    scene.add(siteFlood)

    // ========== 3. TEXTURES (EXACT UNMODIFIED ORIGINAL LOGOS — PERFECT ASPECT FRAMING) ==========
    const maxAniso = renderer.capabilities.getMaxAnisotropy()
    const texLoader = new THREE.TextureLoader()

    const spLogoTex = texLoader.load(BUSINESS_CONFIG.spMinerals.logoSrc)
    spLogoTex.colorSpace = THREE.SRGBColorSpace
    spLogoTex.anisotropy = maxAniso
    spLogoTex.minFilter = THREE.LinearMipmapLinearFilter
    spLogoTex.magFilter = THREE.LinearFilter
    // Tightly frame the 500x500 canvas artwork (x=24..476, y=118..396 → exact 1.626:1 aspect, zero distortion)
    spLogoTex.offset.set(0.048, 0.208)
    spLogoTex.repeat.set(0.904, 0.556)

    const kvrLogoTex = texLoader.load(BUSINESS_CONFIG.kvrSuppliers.logoSrc)
    kvrLogoTex.colorSpace = THREE.SRGBColorSpace
    kvrLogoTex.anisotropy = maxAniso
    kvrLogoTex.minFilter = THREE.LinearMipmapLinearFilter
    kvrLogoTex.magFilter = THREE.LinearFilter
    // Tightly frame the 1248x832 canvas artwork (x=288..952, y=282..572 → exact 2.29:1 aspect, zero distortion)
    kvrLogoTex.offset.set(0.231, 0.3125)
    kvrLogoTex.repeat.set(0.532, 0.3485)

    // ========== 4. GROUND, HIGHWAY & TERRAIN ==========
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x1e2127,
      roughness: 0.96,
      metalness: 0.05,
    })
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 120), groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // Asphalt highway
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(74, 0.08, 6.2),
      new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.88, metalness: 0.08 }),
    )
    road.position.set(0, 0.0, 0)
    road.receiveShadow = true
    scene.add(road)

    // Crimson highway guard edge stripes
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xc81018,
      emissive: 0x5c060a,
      emissiveIntensity: 0.5,
      roughness: 0.45,
    })
    ;[-3.02, 3.02].forEach((sz) => {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(74, 0.095, 0.16), stripeMat)
      edge.position.set(0, 0.01, sz)
      scene.add(edge)
    })

    // Dashed centerline
    const dashMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      emissive: 0x333333,
      roughness: 0.7,
    })
    for (let x = -33; x <= 33; x += 3.4) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.092, 0.14), dashMat)
      dash.position.set(x, 0.008, 0)
      scene.add(dash)
    }

    // Subtle flanking low-poly quarry hills for depth
    const hillMat = new THREE.MeshStandardMaterial({
      color: 0x1a1f28,
      roughness: 0.95,
      flatShading: true,
    })
    const hillConfigs: Array<[number, number, number, number]> = [
      [-26, -18, 9, 6.8],
      [-14, -22, 11, 8.2],
      [-2, -21, 9, 5.5],
      [12, -24, 12, 7.6],
      [28, -19, 10, 6.5],
      [-18, 22, 12, 4.4],
      [10, 24, 13, 4.8],
    ]
    hillConfigs.forEach(([hx, hz, r, h]) => {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), hillMat)
      hill.position.set(hx, h / 2 - 0.2, hz)
      hill.rotation.y = hx * 0.3
      scene.add(hill)
    })

    // ========== 5. DYNAMIC MATERIAL (CHANGES WITH USER SELECTOR) ==========
    const bulkMaterial = new THREE.MeshStandardMaterial({
      color: matColorRef.current,
      roughness: 0.94,
      metalness: 0.06,
      flatShading: true,
    })

    // ========== 6. SP MINERALS 3D MANUFACTURING PLANT (x = -14.5) ==========
    const plantGroup = new THREE.Group()
    scene.add(plantGroup)

    const steelDark = new THREE.MeshStandardMaterial({ color: 0x2c323d, roughness: 0.52, metalness: 0.65 })
    const steelMid = new THREE.MeshStandardMaterial({ color: 0x4b5360, roughness: 0.45, metalness: 0.62 })
    const crimsonSteel = new THREE.MeshStandardMaterial({ color: 0xc81018, roughness: 0.38, metalness: 0.45 })
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x3b3f47, roughness: 0.92, metalness: 0.04 })

    // Plant concrete pad
    const plantPad = new THREE.Mesh(new THREE.BoxGeometry(16, 0.14, 11), concreteMat)
    plantPad.position.set(-16, 0.02, -8.5)
    plantPad.receiveShadow = true
    plantGroup.add(plantPad)

    // Crusher tower + hopper
    const crusherBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6.2, 3.8), steelDark)
    crusherBase.position.set(-20.2, 3.1, -6.2)
    crusherBase.castShadow = true
    crusherBase.receiveShadow = true
    plantGroup.add(crusherBase)

    const crusherBand = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.15, 4.0), crimsonSteel)
    crusherBand.position.set(-20.2, 4.3, -6.2)
    crusherBand.castShadow = true
    plantGroup.add(crusherBand)

    const hopper = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 1.4, 1.8, 4), steelMid)
    hopper.rotation.y = Math.PI / 4
    hopper.position.set(-20.2, 7.0, -6.2)
    hopper.castShadow = true
    plantGroup.add(hopper)

    // Inclined Conveyor Bridge (crusher → overhead dispatch silo)
    const convBridge = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.45, 1.15), steelMid)
    convBridge.position.set(-17.2, 6.2, -3.1)
    convBridge.rotation.z = -0.05
    convBridge.rotation.y = -0.58
    convBridge.castShadow = true
    plantGroup.add(convBridge)

    // Conveyor rolling animated stones
    const convStones: THREE.Mesh[] = []
    for (let i = 0; i < 8; i++) {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), bulkMaterial)
      plantGroup.add(stone)
      convStones.push(stone)
    }

    // Overhead Dispatch Silo straddling the highway at x = -14.5, z = 0
    const siloBody = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.1, 4.4), steelMid)
    siloBody.position.set(-14.5, 6.1, 0)
    siloBody.castShadow = true
    plantGroup.add(siloBody)

    const siloBand = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.62, 4.52), crimsonSteel)
    siloBand.position.set(-14.5, 6.8, 0)
    plantGroup.add(siloBand)

    const siloChute = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 0.52, 1.2, 4), steelDark)
    siloChute.rotation.y = Math.PI / 4
    siloChute.position.set(-14.5, 4.0, 0)
    plantGroup.add(siloChute)

    // 4 steel support legs cleanly flanking the highway lane
    ;[
      [-16.7, -2.55],
      [-12.3, -2.55],
      [-16.7, 2.55],
      [-12.3, 2.55],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.8, 0.42), steelDark)
      leg.position.set(lx, 2.4, lz)
      leg.castShadow = true
      plantGroup.add(leg)
    })

    // Crisp Backlit White 3D Gantry Signboard carrying ACTUAL UNMODIFIED SP MINERALS LOGO (1.626:1 exact aspect)
    const signFrame = new THREE.Mesh(new THREE.BoxGeometry(6.75, 4.35, 0.28), steelDark)
    signFrame.position.set(-14.5, 9.75, 2.22)
    signFrame.castShadow = true
    plantGroup.add(signFrame)

    const signRim = new THREE.Mesh(new THREE.BoxGeometry(6.95, 4.55, 0.16), crimsonSteel)
    signRim.position.set(-14.5, 9.75, 2.16)
    plantGroup.add(signRim)

    // Solid pure-white un-lit lightbox plate (guarantees sharp contrast even if PNG has transparent pixels)
    const spBackingPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 4.0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false }),
    )
    spBackingPlate.position.set(-14.5, 9.75, 2.38)
    plantGroup.add(spBackingPlate)

    // Exact original SP MINERALS logo — unstretched, un-fogged, toneMapped=false for razor-sharp black & crimson
    const spSignPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 3.75),
      new THREE.MeshBasicMaterial({
        map: spLogoTex,
        transparent: true,
        toneMapped: false,
        fog: false,
      }),
    )
    spSignPlate.position.set(-14.5, 9.75, 2.41)
    plantGroup.add(spSignPlate)

    // 4 graded stockpiles behind the plant
    const pileSpecs = [
      { x: -23.5, z: -9.8, r: 2.3, h: 2.8, c: 0x6f747c },
      { x: -18.5, z: -10.8, r: 2.1, h: 2.3, c: 0x9fa5ad },
      { x: -13.6, z: -10.2, r: 2.4, h: 3.1, c: 0x525a66 },
      { x: -8.6, z: -9.4, r: 2.6, h: 3.3, c: 0x3e4652 },
    ]
    pileSpecs.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.ConeGeometry(p.r, p.h, 12),
        new THREE.MeshStandardMaterial({ color: p.c, roughness: 0.96, flatShading: true }),
      )
      m.position.set(p.x, p.h / 2 + 0.04, p.z)
      m.castShadow = true
      m.receiveShadow = true
      plantGroup.add(m)
    })

    // Loading chute pouring stream (visible during Chapter 02)
    const loadingStreamGeo = new THREE.BufferGeometry()
    const loadCount = 90
    const loadPositions = new Float32Array(loadCount * 3)
    const loadSeeds = new Float32Array(loadCount * 3)
    for (let i = 0; i < loadCount; i++) {
      loadSeeds[i * 3] = (Math.random() - 0.5) * 0.48
      loadSeeds[i * 3 + 1] = Math.random()
      loadSeeds[i * 3 + 2] = (Math.random() - 0.5) * 0.48
    }
    loadingStreamGeo.setAttribute('position', new THREE.BufferAttribute(loadPositions, 3))
    const loadingStream = new THREE.Points(
      loadingStreamGeo,
      new THREE.PointsMaterial({ color: matColorRef.current, size: 0.24, transparent: true, opacity: 0 }),
    )
    scene.add(loadingStream)

    // ========== 7. HEAVY-DUTY 3D TIPPER TRUCK (KVR SUPPLIERS) ==========
    const truckGroup = new THREE.Group()
    truckGroup.position.set(-14.5, 0, 0)
    scene.add(truckGroup)

    const cabWhite = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f1,
      roughness: 0.24,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.2,
    })
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.12,
      metalness: 0.85,
    })
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.92, metalness: 0.08 })
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.28, metalness: 0.88 })
    const bedSteel = new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.45, metalness: 0.58 })
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.15, metalness: 0.96 })

    // Chassis rails
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(6.35, 0.34, 1.55), steelDark)
    chassis.position.set(0.22, 0.92, 0)
    chassis.castShadow = true
    truckGroup.add(chassis)

    // Fuel tank
    const fuelTank = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.46, 0.52), steelMid)
    fuelTank.position.set(0.75, 0.82, 0.95)
    truckGroup.add(fuelTank)

    // Cab body
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.78, 2.24), cabWhite)
    cab.position.set(2.48, 1.98, 0)
    cab.castShadow = true
    cab.receiveShadow = true
    truckGroup.add(cab)

    // Crimson accent wrap stripe
    const cabStripe = new THREE.Mesh(new THREE.BoxGeometry(1.99, 0.28, 2.28), crimsonSteel)
    cabStripe.position.set(2.48, 1.48, 0)
    truckGroup.add(cabStripe)

    // Windshield & side windows
    const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 0.72), glassMat)
    windshield.position.set(3.47, 2.26, 0)
    windshield.rotation.y = Math.PI / 2
    truckGroup.add(windshield)

    ;[-1.13, 1.13].forEach((wz) => {
      const sideWin = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.62), glassMat)
      sideWin.position.set(2.6, 2.26, wz)
      sideWin.rotation.y = wz > 0 ? 0 : Math.PI
      truckGroup.add(sideWin)
    })

    // Front bumper, grille & headlights
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 2.38), steelDark)
    bumper.position.set(3.45, 0.98, 0)
    bumper.castShadow = true
    truckGroup.add(bumper)

    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 1.2), rimMat)
    grille.position.set(3.48, 1.42, 0)
    truckGroup.add(grille)

    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfef08a,
      emissiveIntensity: 2.2,
    })
    ;[-0.82, 0.82].forEach((hz) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.34), headlightMat)
      hl.position.set(3.52, 1.2, hz)
      truckGroup.add(hl)
    })

    // Volumetric headlight cones pointing forward (+X)
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.8, 9, 16, 1, true), beamMat)
    beam.rotation.z = Math.PI / 2
    beam.position.set(8.0, 1.05, 0)
    truckGroup.add(beam)

    // Amber safety beacon on cab roof
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.0,
    })
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.18, 12), beaconMat)
    beacon.position.set(2.35, 2.96, 0)
    truckGroup.add(beacon)
    const beaconGlow = new THREE.PointLight(0xf59e0b, 6, 8, 1.8)
    beaconGlow.position.set(2.35, 3.25, 0)
    truckGroup.add(beaconGlow)

    // Exhaust stack
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.1, 10), chromeMat)
    exhaust.position.set(1.42, 2.15, 1.02)
    truckGroup.add(exhaust)

    // 6 heavy-duty wheels (dual rear tandem + front steer)
    const wheels: THREE.Group[] = []
    const axleXs = [-2.4, -1.02, 2.35]
    axleXs.forEach((ax) => {
      ;[-1.16, 1.16].forEach((wz) => {
        const wg = new THREE.Group()
        wg.position.set(ax, 0.66, wz)

        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.42, 24), tireMat)
        tire.rotation.x = Math.PI / 2
        tire.castShadow = true
        wg.add(tire)

        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.45, 14), rimMat)
        rim.rotation.x = Math.PI / 2
        wg.add(rim)

        const lug = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.47), steelDark)
        wg.add(lug)

        truckGroup.add(wg)
        wheels.push(wg)
      })
    })

    // DUMP BED PIVOT at rear hinge (-2.95, 1.14, 0)
    const bedPivot = new THREE.Group()
    bedPivot.position.set(-2.95, 1.14, 0)
    truckGroup.add(bedPivot)

    const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(4.45, 0.24, 2.36), bedSteel)
    bedFloor.position.set(2.22, 0.12, 0)
    bedFloor.castShadow = true
    bedPivot.add(bedFloor)

    // Side walls
    ;[-1.12, 1.12].forEach((sz) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(4.45, 1.48, 0.14), bedSteel)
      wall.position.set(2.22, 0.86, sz)
      wall.castShadow = true
      bedPivot.add(wall)

      const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.18, 0.19), crimsonSteel)
      topRail.position.set(2.22, 1.66, sz)
      bedPivot.add(topRail)
    })

    // Front bulkhead & cab shield canopy
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 2.36), bedSteel)
    frontWall.position.set(4.36, 0.92, 0)
    frontWall.castShadow = true
    bedPivot.add(frontWall)

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 2.36), crimsonSteel)
    canopy.position.set(4.65, 1.72, 0)
    bedPivot.add(canopy)

    // Crisp White 3D Livery Plates holding ACTUAL UNMODIFIED KVR SUPPLIERS LOGO (exact 2.29:1 aspect)
    const kvrBackingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
      fog: false,
    })
    const kvrPlateMat = new THREE.MeshBasicMaterial({
      map: kvrLogoTex,
      toneMapped: false,
      fog: false,
    })
    ;[-1.205, 1.205].forEach((pz) => {
      const signDir = pz > 0 ? 1 : -1
      const back = new THREE.Mesh(new THREE.PlaneGeometry(3.48, 1.32), kvrBackingMat)
      back.position.set(2.22, 0.86, pz)
      back.rotation.y = pz > 0 ? 0 : Math.PI
      bedPivot.add(back)

      const plate = new THREE.Mesh(new THREE.PlaneGeometry(2.84, 1.24), kvrPlateMat)
      plate.position.set(2.22, 0.86, pz + signDir * 0.012)
      plate.rotation.y = pz > 0 ? 0 : Math.PI
      bedPivot.add(plate)
    })

    // Dynamic material mound inside dump bed (scales up during loading, empties on unloading)
    const bedLoad = new THREE.Mesh(new THREE.SphereGeometry(1.75, 14, 10), bulkMaterial)
    bedLoad.scale.set(1.18, 0.52, 0.58)
    bedLoad.position.set(2.25, 1.28, 0)
    bedPivot.add(bedLoad)

    // Rear hinged tailgate
    const tailgatePivot = new THREE.Group()
    tailgatePivot.position.set(0.05, 1.56, 0)
    bedPivot.add(tailgatePivot)

    const tailgateMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.48, 2.32), bedSteel)
    tailgateMesh.position.set(0, -0.74, 0)
    tailgateMesh.castShadow = true
    tailgatePivot.add(tailgateMesh)

    // Dynamic 3-stage telescopic hydraulic cylinder between chassis and bed underside
    const ramAnchorChassis = new THREE.Vector3(-0.35, 0.96, 0)
    const ramAnchorBedLocal = new THREE.Vector3(2.4, 0.08, 0)
    const ramMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1, 12), chromeMat)
    truckGroup.add(ramMesh)

    // ========== 8. CONSTRUCTION SITE DROP ZONE (x = +14.5) ==========
    const sitePad = new THREE.Mesh(new THREE.BoxGeometry(16, 0.12, 11.5), concreteMat)
    sitePad.position.set(16.5, 0.01, -7.8)
    sitePad.receiveShadow = true
    scene.add(sitePad)

    // Multi-story concrete frame building under construction
    const bldgGroup = new THREE.Group()
    bldgGroup.position.set(19.2, 0.06, -6.5)
    scene.add(bldgGroup)

    const bldgMat = new THREE.MeshStandardMaterial({ color: 0x3b414c, roughness: 0.88 })
    for (let f = 0; f < 4; f++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.28, 5.8), bldgMat)
      slab.position.set(0, f * 2.1 + 2.0, 0)
      slab.castShadow = true
      slab.receiveShadow = true
      bldgGroup.add(slab)
    }
    ;[-3.7, -1.2, 1.3, 3.7].forEach((cx) => {
      ;[-2.4, 2.4].forEach((cz) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.38, 8.6, 0.38), bldgMat)
        col.position.set(cx, 4.3, cz)
        col.castShadow = true
        bldgGroup.add(col)
      })
    })

    // Slewing Amber Tower Crane
    const craneBase = new THREE.Group()
    craneBase.position.set(13.8, 0, -9.2)
    scene.add(craneBase)

    const craneYellow = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.48, metalness: 0.5 })
    const craneMast = new THREE.Mesh(new THREE.BoxGeometry(0.65, 13.5, 0.65), craneYellow)
    craneMast.position.y = 6.75
    craneMast.castShadow = true
    craneBase.add(craneMast)

    const craneJibGroup = new THREE.Group()
    craneJibGroup.position.y = 13.4
    craneBase.add(craneJibGroup)

    const jib = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.42, 0.45), craneYellow)
    jib.position.x = 2.6
    jib.castShadow = true
    craneJibGroup.add(jib)

    const hookLine = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.8, 6), rimMat)
    hookLine.position.set(6.0, -2.4, 0)
    craneJibGroup.add(hookLine)

    // Delivered growing 3D conical mound right behind truck tailgate (x = 9.95, z = 0)
    const deliveredMound = new THREE.Mesh(new THREE.ConeGeometry(2.3, 2.15, 16), bulkMaterial)
    deliveredMound.position.set(9.95, 0.04, 0)
    deliveredMound.scale.set(0.01, 0.01, 0.01)
    deliveredMound.castShadow = true
    deliveredMound.receiveShadow = true
    scene.add(deliveredMound)

    // 160-particle 3D avalanche pouring out of tilted rear tailgate onto the mound
    const dumpCount = 160
    const dumpGeo = new THREE.BufferGeometry()
    const dumpPositions = new Float32Array(dumpCount * 3)
    const dumpSeeds = new Float32Array(dumpCount * 3)
    for (let i = 0; i < dumpCount; i++) {
      dumpSeeds[i * 3] = Math.random()
      dumpSeeds[i * 3 + 1] = (Math.random() - 0.5) * 1.6
      dumpSeeds[i * 3 + 2] = Math.random() * 0.8
    }
    dumpGeo.setAttribute('position', new THREE.BufferAttribute(dumpPositions, 3))
    const dumpParticles = new THREE.Points(
      dumpGeo,
      new THREE.PointsMaterial({ color: matColorRef.current, size: 0.28, transparent: true, opacity: 0 }),
    )
    scene.add(dumpParticles)

    // ========== 9. GSAP SCROLLTRIGGER STATE ==========
    const state = { p: 0 }
    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.05,
      onUpdate: (self) => {
        state.p = self.progress
        setProgress(self.progress)
        const nextIdx =
          self.progress < 0.2
            ? 0
            : self.progress < 0.38
              ? 1
              : self.progress < 0.65
                ? 2
                : self.progress < 0.86
                  ? 3
                  : 4
        setChapterIdx((prev) => (prev === nextIdx ? prev : nextIdx))
      },
    })

    // ========== 10. ANIMATION LOOP ==========
    const clock = new THREE.Clock()
    const lookTarget = new THREE.Vector3()
    const camPos = new THREE.Vector3()
    const ramWorldBed = new THREE.Vector3()
    const ramDir = new THREE.Vector3()
    const upVec = new THREE.Vector3(0, 1, 0)
    let rafId = 0

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      const p = state.p

      // Live material color sync
      bulkMaterial.color.setHex(matColorRef.current)
      ;(loadingStream.material as THREE.PointsMaterial).color.setHex(matColorRef.current)
      ;(dumpParticles.material as THREE.PointsMaterial).color.setHex(matColorRef.current)

      // Ambient plant life: moving conveyor stones, crane slew, beacon pulse
      convStones.forEach((s, idx) => {
        const t = (elapsed * 0.28 + idx / convStones.length) % 1
        s.position.set(lerp(-20.2, -14.5, t), lerp(6.6, 6.2, t), lerp(-6.1, -0.5, t))
        s.rotation.x = elapsed + idx
        s.rotation.y = elapsed * 0.8 + idx
      })
      craneJibGroup.rotation.y = Math.sin(elapsed * 0.22) * 0.45
      beaconGlow.intensity = 4.5 + Math.sin(elapsed * 8.5) * 3.5

      // Truck horizontal journey across scroll
      let truckX = -14.5
      if (p < 0.36) {
        truckX = -14.5
      } else if (p < 0.68) {
        truckX = lerp(-14.5, 14.5, smooth((p - 0.36) / 0.32))
      } else {
        truckX = 14.5
      }
      truckGroup.position.x = truckX

      // Subtle engine/road vibration while driving
      const isMoving = p >= 0.36 && p <= 0.68
      truckGroup.position.y = isMoving ? Math.sin(elapsed * 18) * 0.015 : 0

      // Wheel rotation tied accurately to truck displacement!
      const wheelRot = -(truckX + 14.5) / 0.62
      wheels.forEach((w) => {
        w.rotation.z = wheelRot
      })

      // Silo loading fill level (Chapter 02)
      const loadFill = smooth((p - 0.19) / 0.14)
      const dumpDrain = smooth((p - 0.72) / 0.14)
      const currentFill = clamp(loadFill * (1 - dumpDrain * 0.92), 0.01, 1)
      bedLoad.scale.set(1.18, 0.04 + currentFill * 0.5, 0.58)
      bedLoad.visible = currentFill > 0.03

      // Loading stream particles (Chapter 02)
      const loadingActive = p > 0.19 && p < 0.34
      ;(loadingStream.material as THREE.PointsMaterial).opacity = loadingActive ? 0.92 : 0
      if (loadingActive) {
        const attr = loadingStreamGeo.getAttribute('position') as THREE.BufferAttribute
        for (let i = 0; i < loadCount; i++) {
          const t = (elapsed * 1.9 + loadSeeds[i * 3 + 1]) % 1
          attr.setXYZ(
            i,
            -14.5 + loadSeeds[i * 3] * (0.5 + t * 0.8),
            lerp(3.6, 1.95, t),
            loadSeeds[i * 3 + 2] * (0.5 + t * 0.8),
          )
        }
        attr.needsUpdate = true
      }

      // Hydraulic unloading tilt & tailgate swing (Chapter 04)
      const tiltUp = smooth((p - 0.68) / 0.07)
      const tiltDown = smooth((p - 0.88) / 0.08)
      const bedAngle = (tiltUp - tiltDown) * 0.68
      bedPivot.rotation.z = bedAngle
      tailgatePivot.rotation.z = -bedAngle * 0.82

      // Mathematically lock 3-stage telescopic hydraulic ram between chassis and tilted bed!
      ramWorldBed.copy(ramAnchorBedLocal)
      bedPivot.localToWorld(ramWorldBed)
      truckGroup.worldToLocal(ramWorldBed)
      ramDir.subVectors(ramWorldBed, ramAnchorChassis)
      const ramLen = Math.max(0.25, ramDir.length())
      ramMesh.scale.set(1, ramLen, 1)
      ramMesh.position.copy(ramAnchorChassis).addScaledVector(ramDir, 0.5)
      ramMesh.quaternion.setFromUnitVectors(upVec, ramDir.clone().normalize())

      // Growing delivered conical mound at site (x = 9.95)
      const moundGrowth = smooth((p - 0.71) / 0.15)
      const moundScale = Math.max(0.01, moundGrowth)
      deliveredMound.scale.set(moundScale, moundScale, moundScale)
      deliveredMound.position.y = (2.15 * moundScale) / 2 + 0.04

      // 3D avalanche pouring out of tilted rear tailgate
      const dumpingActive = p > 0.71 && p < 0.86
      ;(dumpParticles.material as THREE.PointsMaterial).opacity = dumpingActive ? 0.95 : 0
      if (dumpingActive) {
        const attr = dumpGeo.getAttribute('position') as THREE.BufferAttribute
        for (let i = 0; i < dumpCount; i++) {
          const t = (elapsed * 1.45 + dumpSeeds[i * 3]) % 1
          const startX = 11.45
          const startY = 1.65
          attr.setXYZ(
            i,
            startX - t * (1.1 + dumpSeeds[i * 3 + 2] * 1.3),
            lerp(startY, 0.18 + moundGrowth * 0.5, t * t),
            dumpSeeds[i * 3 + 1] * (0.65 + t * 0.7),
          )
        }
        attr.needsUpdate = true
      }

      // ===== 5-CHAPTER CINEMATIC CAMERA CHOREOGRAPHY =====
      if (p < 0.2) {
        const t = smooth(p / 0.2)
        // Frame the crisp illuminated SP MINERALS gantry logo front-and-center in Chapter 01
        camPos.set(lerp(-15.5, -13.6, t), lerp(8.4, 7.6, t), lerp(15.2, 12.2, t))
        lookTarget.set(lerp(-14.6, -14.5, t), lerp(7.8, 6.2, t), lerp(1.8, 1.2, t))
      } else if (p < 0.38) {
        const t = smooth((p - 0.2) / 0.18)
        camPos.set(lerp(-18.5, -9.2, t), lerp(5.2, 3.8, t), lerp(11.2, 9.0, t))
        lookTarget.set(-14.5, lerp(3.8, 2.5, t), 0)
      } else if (p < 0.65) {
        const t = smooth((p - 0.38) / 0.27)
        camPos.set(truckX + lerp(5.8, 3.6, t), lerp(3.3, 3.9, t), lerp(9.6, 8.8, t))
        lookTarget.set(truckX + 0.4, 1.85, 0)
      } else if (p < 0.86) {
        const t = smooth((p - 0.65) / 0.21)
        camPos.set(lerp(truckX + 3.6, 6.2, t), lerp(3.9, 4.4, t), lerp(8.8, 10.6, t))
        lookTarget.set(lerp(truckX, 11.6, t), lerp(1.85, 2.2, t), -0.4)
      } else {
        const t = smooth((p - 0.86) / 0.14)
        camPos.set(lerp(6.2, 11.0, t), lerp(4.4, 10.5, t), lerp(10.6, 19.5, t))
        lookTarget.set(lerp(11.6, 13.0, t), lerp(2.2, 2.8, t), lerp(-0.4, -2.5, t))
      }

      camera.position.lerp(camPos, 0.085)
      camera.lookAt(lookTarget)

      renderer.render(scene, camera)
    }
    animate()

    // Resize listener
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      st.kill()
      spLogoTex.dispose()
      kvrLogoTex.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [webglReady, reducedMotion])

  // Graceful fallback for non-WebGL or reduced-motion visitors
  if (!webglReady || reducedMotion) {
    return <PlantToSiteJourney />
  }

  const activeChapter = CHAPTERS[chapterIdx]
  const activeMaterial = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0]

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative h-[460vh] bg-[#0f1218] text-white"
      aria-label="3D scroll-driven truck journey from SP MINERALS plant to construction site"
    >
      {/* Sticky Full-Viewport 3D WebGL Cinema Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={canvasWrapRef} className="absolute inset-0 h-full w-full" />

        {/* Subtle cinematic vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1218]/90 via-transparent to-[#0f1218]/55"
          aria-hidden="true"
        />

        {/* Top Bar: Chapter Counter + Interactive Material Switcher */}
        <div className="absolute left-0 right-0 top-[88px] z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141517]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#ef232c]" />
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-white">
              3D JOURNEY · {activeChapter.code} / 05
            </span>
          </div>

          {/* Live 3D Material Selector */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-[#141517]/75 p-1 backdrop-blur-md">
            {MATERIALS.map((m) => {
              const selected = m.id === materialId
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaterialId(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                    selected
                      ? 'bg-[#C81018] text-white shadow'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full border border-white/40"
                    style={{ backgroundColor: m.swatch }}
                  />
                  {m.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Floating Chapter Story Card (Bottom-Left) */}
        {chapterIdx < 4 && (
          <div className="pointer-events-none absolute bottom-12 left-4 right-4 z-20 mx-auto max-w-7xl sm:left-6 sm:right-6 lg:px-8">
            <div className="max-w-lg rounded-2xl border border-white/15 bg-[#141517]/78 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider ${
                    activeChapter.entity === 'SP MINERALS'
                      ? 'bg-white text-[#141517]'
                      : activeChapter.entity === 'KVR SUPPLIERS'
                        ? 'bg-[#C81018] text-white'
                        : 'bg-white/15 text-white'
                  }`}
                >
                  {activeChapter.entity === 'SP MINERALS' ? (
                    <Factory className="h-3 w-3" />
                  ) : (
                    <Truck className="h-3 w-3" />
                  )}
                  {activeChapter.entity}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white/55">
                  Load: {activeMaterial.label}
                </span>
              </div>

              <h2 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl">
                {activeChapter.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                {activeChapter.subtitle}
              </p>

              <div className="mt-3 flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-white/50">
                <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#ef232c]" />
                Scroll to drive the 3D journey
              </div>
            </div>
          </div>
        )}

        {/* Chapter 05 Dramatic Closing Reveal Overlay */}
        {chapterIdx === 4 && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0f1218]/65 p-5 text-center backdrop-blur-[3px]">
            <div className="max-w-3xl rounded-3xl border border-white/15 bg-[#141517]/82 p-6 shadow-2xl backdrop-blur-md sm:p-10">
              <div className="mb-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                <div className="flex h-16 w-36 items-center justify-center rounded-xl bg-white p-2 shadow-xl ring-2 ring-[#C81018] sm:h-20 sm:w-44">
                  <img
                    src={BUSINESS_CONFIG.spMinerals.logoSrc}
                    alt={BUSINESS_CONFIG.spMinerals.logoAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C81018] text-white shadow-lg">
                  <ArrowRight className="h-5 w-5" />
                </span>
                <div className="flex h-14 w-32 items-center justify-center rounded-xl bg-white p-2 shadow-lg sm:h-16 sm:w-36">
                  <img
                    src={BUSINESS_CONFIG.kvrSuppliers.logoSrc}
                    alt={BUSINESS_CONFIG.kvrSuppliers.logoAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                &ldquo;Manufactured at{' '}
                <span className="text-[#ef232c]">SP MINERALS.</span> Delivered by{' '}
                <span className="text-[#ef232c]">KVR SUPPLIERS.</span>&rdquo;
              </p>

              <p className="mt-3 text-sm text-white/70">
                Available 24 Hours · Nagari (AP) &amp; Utthukottai (TN)
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildProductWhatsAppUrl(activeMaterial.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order {activeMaterial.label} on WhatsApp
                </a>
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                >
                  Explore All Products
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Thin Bottom Scroll Progress Rail */}
        <div className="absolute bottom-0 left-0 right-0 z-30 h-1.5 bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#C81018] to-[#ef232c] transition-all duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  )
}
