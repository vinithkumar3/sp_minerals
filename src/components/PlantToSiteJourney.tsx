import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Factory,
  Gauge,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Truck,
} from 'lucide-react'
import { BUSINESS_CONFIG, buildProductWhatsAppUrl } from '../config/business'

interface JourneyStage {
  id: number
  code: string
  title: string
  shortLabel: string
  description: string
  entity: 'SP MINERALS' | 'KVR SUPPLIERS' | 'CONNECTED'
  durationMs: number
  telemetryLabel: string
  telemetryValue: string
}

interface MaterialSpec {
  id: string
  label: string
  gradation: string
  primaryColor: string
  highlightColor: string
  darkColor: string
  particleRadius: number
  stockpileIndex: number
}

const MATERIALS: MaterialSpec[] = [
  {
    id: 'm-sand',
    label: 'M Sand',
    gradation: '0–4.75 mm',
    primaryColor: '#6d7178',
    highlightColor: '#91969f',
    darkColor: '#484c52',
    particleRadius: 2.8,
    stockpileIndex: 0,
  },
  {
    id: 'p-sand',
    label: 'P Sand',
    gradation: '0–2.36 mm',
    primaryColor: '#8d9299',
    highlightColor: '#b4b9c0',
    darkColor: '#63686f',
    particleRadius: 2.1,
    stockpileIndex: 1,
  },
  {
    id: 'agg-20mm',
    label: '20 MM',
    gradation: '20 mm Angular',
    primaryColor: '#555c66',
    highlightColor: '#7b8491',
    darkColor: '#363b42',
    particleRadius: 4.1,
    stockpileIndex: 2,
  },
  {
    id: 'agg-40mm',
    label: '40 MM',
    gradation: '40 mm Heavy',
    primaryColor: '#454c56',
    highlightColor: '#6a7382',
    darkColor: '#2a2f36',
    particleRadius: 5.5,
    stockpileIndex: 3,
  },
]

const STAGES: JourneyStage[] = [
  {
    id: 0,
    code: '01',
    title: 'SP MINERALS Manufacturing Plant',
    shortLabel: 'Plant',
    description:
      'Raw granite enters the SP MINERALS crushing and screening facility — operating across Nagari (AP) and Utthukottai (TN) with precision industrial control.',
    entity: 'SP MINERALS',
    durationMs: 3600,
    telemetryLabel: 'PLANT STATUS',
    telemetryValue: 'ONLINE · ACTIVE',
  },
  {
    id: 1,
    code: '02',
    title: 'M Sand & Aggregate Processing',
    shortLabel: 'Processing',
    description:
      'Jaw crushers, inclined lattice conveyors, and vibrating multi-deck screens grade M Sand, P Sand, 20 MM and 40 MM aggregates cleanly into dedicated stockpiles.',
    entity: 'SP MINERALS',
    durationMs: 4200,
    telemetryLabel: 'THROUGHPUT',
    telemetryValue: '180 TONS / HR',
  },
  {
    id: 2,
    code: '03',
    title: 'Loading the Heavy-Duty Tipper Truck',
    shortLabel: 'Loading',
    description:
      'Freshly graded material pours smoothly from the overhead dispatch silo into the tipper cargo body while heavy leaf-spring suspension settles under load.',
    entity: 'CONNECTED',
    durationMs: 3900,
    telemetryLabel: 'LOAD WEIGHT',
    telemetryValue: 'FILLING · 20 T',
  },
  {
    id: 3,
    code: '04',
    title: 'KVR SUPPLIERS Branded Fleet',
    shortLabel: 'KVR Fleet',
    description:
      'The loaded heavy-duty tipper carries KVR SUPPLIERS branding on its steel body — clearly connecting SP MINERALS manufacturing to reliable site delivery.',
    entity: 'KVR SUPPLIERS',
    durationMs: 3400,
    telemetryLabel: 'FLEET READY',
    telemetryValue: 'KVR SUPPLIERS',
  },
  {
    id: 4,
    code: '05',
    title: 'Transit to Your Construction Site',
    shortLabel: 'Transit',
    description:
      'Traveling straight from our plant to residential, commercial, and infrastructure sites across Andhra Pradesh and Tamil Nadu.',
    entity: 'KVR SUPPLIERS',
    durationMs: 4200,
    telemetryLabel: 'CRUISE SPEED',
    telemetryValue: '48 KM / HR',
  },
  {
    id: 5,
    code: '06',
    title: 'Hydraulic Unloading at Site',
    shortLabel: 'Unloading',
    description:
      'The rear tailgate unlocks, the 3-stage telescopic hydraulic ram extends, and material flows cleanly into a crisp mound at the construction site drop zone.',
    entity: 'KVR SUPPLIERS',
    durationMs: 4300,
    telemetryLabel: 'BED TILT ANGLE',
    telemetryValue: '38° HYDRAULIC',
  },
  {
    id: 6,
    code: '07',
    title: 'Manufactured at SP MINERALS. Delivered by KVR SUPPLIERS.',
    shortLabel: 'Complete',
    description:
      'Two connected business identities operating as one seamless chain — delivering dependable foundations straight from our plant.',
    entity: 'CONNECTED',
    durationMs: 5600,
    telemetryLabel: 'DELIVERY STATUS',
    telemetryValue: 'COMPLETE ✓',
  },
]

const STOCKPILES = [
  { label: 'M SAND', x: 86, w: 72, h: 36 },
  { label: 'P SAND', x: 164, w: 66, h: 30 },
  { label: '20 MM', x: 236, w: 72, h: 40 },
  { label: '40 MM', x: 314, w: 78, h: 44 },
]

/** High-detail side-profile heavy-duty Indian multi-axle tipper truck with unmodified KVR SUPPLIERS logo */
function TipperTruck({
  stage,
  tiltAngle,
  wheelsSpin,
  loadLevel,
  material,
  showDust,
}: {
  stage: number
  tiltAngle: number
  wheelsSpin: boolean
  loadLevel: number
  material: MaterialSpec
  showDust?: boolean
}) {
  const isLoaded = loadLevel > 0.05
  const isTipping = tiltAngle < -1
  const suspensionDrop = Math.min(loadLevel * 3.8, 3.8)
  const highlightKvr = stage === 3

  return (
    <g transform={`translate(0, ${suspensionDrop})`}>
      {/* Ambient ground contact shadow */}
      <ellipse cx="146" cy="117" rx="146" ry="8.5" fill="rgba(0,0,0,0.58)" />

      {/* Subtle diesel exhaust plumes while driving */}
      {wheelsSpin && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <motion.circle
              key={i}
              cx="198"
              cy="14"
              r={4 + i * 2.2}
              fill="#d1d5db"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 0.28, 0],
                x: [-4, -44 - i * 16],
                y: [-2, -26 - i * 9],
                scale: [0.5, 1.8],
              }}
              transition={{
                duration: 1.4,
                delay: i * 0.34,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </g>
      )}

      {/* Chrome vertical exhaust stack & heat shield */}
      <rect x="196" y="14" width="6" height="66" rx="2.5" fill="#6b7280" stroke="#181a1e" strokeWidth="1" />
      <rect x="195" y="40" width="8" height="22" rx="1.5" fill="#9ca3af" opacity="0.65" />

      {/* Heavy steel ladder chassis rail */}
      <rect x="12" y="84" width="260" height="12" rx="2" fill="#20242a" stroke="#0d0e10" strokeWidth="1" />
      <rect x="14" y="86" width="256" height="2.5" fill="#3a404a" />
      {/* Diesel fuel tank & air brake cylinders */}
      <rect x="144" y="89" width="32" height="14" rx="3" fill="#464d57" stroke="#14161a" strokeWidth="1" />
      <rect x="150" y="90" width="2" height="12" fill="#181a1e" />
      <rect x="168" y="90" width="2" height="12" fill="#181a1e" />
      <rect x="116" y="91" width="22" height="9" rx="4" fill="#5b626e" />
      {/* Rear steel mudguards & mudflaps */}
      <path d="M20 86 Q62 64 104 86" fill="none" stroke="#1d2026" strokeWidth="6" />
      <rect x="14" y="88" width="4" height="18" rx="1" fill="#111315" />
      {/* Front steel bumper with tow hook */}
      <rect x="263" y="84" width="19" height="15" rx="2.5" fill="#2a2f36" stroke="#111" strokeWidth="1" />
      <rect x="267" y="91" width="7" height="3" rx="1" fill="#C81018" />

      {/* 3-stage telescopic chrome hydraulic ram — mathematically synced with bed angle */}
      <g>
        <motion.line
          x1="136"
          y1="84"
          initial={false}
          animate={{ x2: isTipping ? 109 : 136, y2: isTipping ? 26 : 70 }}
          transition={{ duration: stage === 5 ? 1.85 : 0.7, ease: 'easeInOut' }}
          stroke="#d1d5db"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <motion.line
          x1="136"
          y1="84"
          initial={false}
          animate={{ x2: isTipping ? 120 : 136, y2: isTipping ? 48 : 74 }}
          transition={{ duration: stage === 5 ? 1.85 : 0.7, ease: 'easeInOut' }}
          stroke="#6b7280"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <motion.line
          x1="136"
          y1="84"
          initial={false}
          animate={{ x2: isTipping ? 129 : 136, y2: isTipping ? 66 : 78 }}
          transition={{ duration: stage === 5 ? 1.85 : 0.7, ease: 'easeInOut' }}
          stroke="#374151"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>

      {/* TIPPER CARGO BODY — pivots cleanly around rear hinge (26, 82) */}
      <g transform="translate(26, 82)">
        <motion.g
          initial={false}
          animate={{ rotate: tiltAngle }}
          transition={{ duration: stage === 5 ? 1.85 : 0.7, ease: 'easeInOut' }}
        >
          <g transform="translate(-26, -82)">
            {/* Dynamic material load mound colored to match selected material */}
            {isLoaded && (
              <g>
                <path
                  d={`M18 ${44 - loadLevel * 12} Q64 ${38 - loadLevel * 30} 106 ${36 - loadLevel * 32} Q150 ${38 - loadLevel * 26} 184 ${44 - loadLevel * 9} L184 54 L18 54 Z`}
                  fill={material.primaryColor}
                  stroke={material.darkColor}
                  strokeWidth="1.2"
                />
                {/* Top texture highlight */}
                <path
                  d={`M36 ${40 - loadLevel * 16} Q92 ${30 - loadLevel * 30} 148 ${36 - loadLevel * 20}`}
                  fill="none"
                  stroke={material.highlightColor}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Individual aggregate dots on top ridge */}
                {[52, 74, 96, 118, 140, 158].map((px, idx) => (
                  <circle
                    key={px}
                    cx={px}
                    cy={38 - loadLevel * (18 + (idx % 3) * 5)}
                    r={Math.min(material.particleRadius * 0.75, 3.6)}
                    fill={idx % 2 === 0 ? material.highlightColor : material.darkColor}
                  />
                ))}
              </g>
            )}

            {/* Main ribbed steel dump body with cab canopy visor */}
            <path
              d="M14 25 L186 25 L188 20 L199 20 L199 30 L189 35 L189 82 L14 82 Z"
              fill="url(#truckBedGrad)"
              stroke={highlightKvr ? '#ef232c' : '#4f5663'}
              strokeWidth={highlightKvr ? 2.4 : 1.2}
            />
            {/* Crimson top rail */}
            <rect x="14" y="25" width="174" height="5.5" fill="#C81018" />
            {/* Steel reinforcement ribs */}
            {[32, 166, 180].map((rx) => (
              <rect key={rx} x={rx} y="31" width="4.5" height="47" fill="#181b20" opacity="0.85" />
            ))}
            {/* Reflective amber side conspicuity strip */}
            <rect x="18" y="77" width="166" height="3" fill="#f59e0b" opacity="0.85" />

            {/* Crisp bolted white livery plate with ACTUAL UNMODIFIED KVR SUPPLIERS LOGO */}
            <rect
              x="40"
              y="34"
              width="122"
              height="40"
              rx="4"
              fill="#FFFFFF"
              stroke={highlightKvr ? '#C81018' : '#d1d5db'}
              strokeWidth={highlightKvr ? 2.2 : 1}
            />
            {/* Corner rivets */}
            {[
              [44, 38],
              [158, 38],
              [44, 70],
              [158, 70],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.2" fill="#9ca3af" />
            ))}
            <image
              href={BUSINESS_CONFIG.kvrSuppliers.logoSrc}
              x="46"
              y="36.5"
              width="110"
              height="35"
              preserveAspectRatio="xMidYMid meet"
            />

            {/* Rear hinged tailgate (opens when tipping) */}
            <g transform="translate(12, 27)">
              <motion.g
                initial={false}
                animate={{ rotate: isTipping ? 30 : 0 }}
                transition={{ duration: 0.7 }}
              >
                <rect
                  x="-2.5"
                  y="0"
                  width="5.5"
                  height="55"
                  rx="1"
                  fill="#373c44"
                  stroke="#181a1e"
                  strokeWidth="1"
                />
              </motion.g>
            </g>

            {/* Stage 04 spotlight outline on KVR logo */}
            {highlightKvr && (
              <motion.rect
                x="37"
                y="31"
                width="128"
                height="46"
                rx="6"
                fill="none"
                stroke="#ef232c"
                strokeWidth="2.2"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.3, repeat: Infinity }}
              />
            )}
          </g>
        </motion.g>
      </g>

      {/* Dynamic pouring material cascade during Stage 06 unloading */}
      {showDust && isTipping && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <motion.circle
              key={i}
              cx={14 - (i % 3) * 5}
              cy={74}
              r={material.particleRadius * (0.85 + (i % 3) * 0.25)}
              fill={i % 2 === 0 ? material.highlightColor : material.primaryColor}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{
                opacity: [0.95, 0.9, 0],
                x: [-2, -32 - i * 4.5],
                y: [0, 44],
              }}
              transition={{
                duration: 0.85,
                delay: i * 0.11,
                repeat: Infinity,
                ease: 'easeIn',
              }}
            />
          ))}
        </g>
      )}

      {/* HEAVY-DUTY CAB */}
      <g>
        <path
          d="M204 32 L245 32 L270 57 L274 84 L204 84 Z"
          fill="url(#truckCabGrad)"
          stroke="#1f2328"
          strokeWidth="1.4"
        />
        {/* Sun visor */}
        <path d="M242 32 L252 34 L250 38 L241 36 Z" fill="#181b20" />
        {/* Crimson livery stripe across door */}
        <path d="M204 68 L272 68 L273 75 L204 75 Z" fill="#C81018" />
        {/* Windshield */}
        <path d="M236 38 L244 38 L263 57 L236 57 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
        <line x1="242" y1="53" x2="251" y2="41" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" />
        {/* Side window */}
        <path d="M210 38 L232 38 L232 57 L210 57 Z" fill="#273244" stroke="#0f172a" strokeWidth="1" />
        <line x1="214" y1="53" x2="225" y2="41" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
        {/* Mirrors & door handle */}
        <rect x="262" y="45" width="4.5" height="15" rx="1" fill="#181a1e" />
        <rect x="212" y="62" width="9" height="2.5" rx="1" fill="#181a1e" />
        {/* Front grille */}
        <rect x="265" y="61" width="9" height="19" rx="1" fill="#23272f" />
        {[65, 69, 73, 77].map((gy) => (
          <line key={gy} x1="266" y1={gy} x2="273" y2={gy} stroke="#9ca3af" strokeWidth="1" />
        ))}
        {/* Amber safety roof beacon */}
        <rect x="219" y="27" width="11" height="5" rx="2" fill="#f59e0b" />
        <motion.circle
          cx="224.5"
          cy="29.5"
          r="11"
          fill="#f59e0b"
          animate={{ opacity: [0.12, 0.52, 0.12] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
        {/* Headlight & volumetric beam */}
        <rect x="270" y="75.5" width="5.5" height="6.5" rx="1" fill="#fef08a" />
        <polygon
          points="275,76 365,62 365,98 275,82"
          fill="url(#headlightBeam)"
          opacity={wheelsSpin || highlightKvr ? 0.55 : 0.28}
        />
      </g>

      {/* Multi-axle heavy-duty wheels with tread notches & lug nuts */}
      {[42, 82, 240].map((wx) => (
        <g key={wx} transform={`translate(${wx}, 98)`}>
          <circle r="17.5" fill="#111315" stroke="#2c3038" strokeWidth="2" />
          <motion.g
            animate={wheelsSpin ? { rotate: 360 } : { rotate: 0 }}
            transition={
              wheelsSpin
                ? { duration: 0.8, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
          >
            {/* Outer tire tread ticks */}
            <circle
              r="16"
              fill="none"
              stroke="#2a2f36"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <circle r="10" fill="#4b515a" stroke="#181a1e" strokeWidth="1.5" />
            <circle r="4.2" fill="#d4d4ce" />
            {/* 6 hub lug nuts */}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180
              return (
                <circle
                  key={deg}
                  cx={Math.cos(rad) * 7.2}
                  cy={Math.sin(rad) * 7.2}
                  r="1.2"
                  fill="#181a1e"
                />
              )
            })}
          </motion.g>
        </g>
      ))}
    </g>
  )
}

export function PlantToSiteJourney() {
  const prefersReducedMotion = useReducedMotion()
  const [activeStage, setActiveStage] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [materialId, setMaterialId] = useState<string>(MATERIALS[0].id)

  const material = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0]

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return
    const timer = window.setTimeout(() => {
      setActiveStage((prev) => (prev + 1) % STAGES.length)
    }, STAGES[activeStage].durationMs)
    return () => window.clearTimeout(timer)
  }, [activeStage, isPlaying, prefersReducedMotion])

  const current = STAGES[activeStage]
  const progressPct = ((activeStage + 1) / STAGES.length) * 100

  const truckX =
    activeStage <= 1 ? 488 : activeStage <= 3 ? 452 : activeStage === 4 ? 500 : activeStage === 5 ? 760 : 785
  const truckLoad =
    activeStage === 0 ? 0 : activeStage === 1 ? 0.14 : activeStage === 2 ? 0.94 : activeStage <= 4 ? 1 : activeStage === 5 ? 0.25 : 0
  const tiltAngle = activeStage === 5 ? -36 : 0
  const wheelsSpin = activeStage === 4
  const showProcessing = activeStage === 0 || activeStage === 1 || activeStage === 2
  const showLoadingPour = activeStage === 2
  const showPlant = activeStage <= 3
  const showSite = activeStage >= 4
  const unloadedPileScale = activeStage >= 5 ? 1 : 0.01
  const sceneShiftX = activeStage <= 3 ? 0 : activeStage === 4 ? -320 : -560

  return (
    <section id="journey" className="relative overflow-hidden bg-[#141517] py-20 text-white sm:py-24">
      <div className="bg-industrial-grid absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#ef232c]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                Interactive Plant-to-Site Simulator
              </span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              From Crusher to Construction Site
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Auto Play'}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveStage(0)
                setIsPlaying(true)
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>
          </div>
        </div>

        {/* Interactive Material Grade Switcher */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white/50">
            Simulate Material:
          </span>
          {MATERIALS.map((mat) => {
            const active = mat.id === materialId
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setMaterialId(mat.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? 'border-[#C81018] bg-[#C81018] text-white shadow-lg shadow-[#C81018]/25'
                    : 'border-white/15 bg-white/5 text-white/75 hover:border-white/35 hover:text-white'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/40"
                  style={{ backgroundColor: mat.primaryColor }}
                />
                <span>{mat.label}</span>
                <span className="hidden font-mono-tech text-[10px] opacity-75 sm:inline">
                  {mat.gradation}
                </span>
              </button>
            )
          })}
        </div>

        {/* Main Cinema Stage */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/12 bg-[#0d1014] shadow-2xl">
          {/* Live Telemetry Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1a1d22] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-[#C81018] px-2 py-0.5 font-mono-tech text-[11px] font-bold text-white">
                {current.code} / 07
              </span>
              <span className="text-xs font-semibold text-white/95 sm:text-sm">
                {current.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-tech uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 rounded bg-white/8 px-2.5 py-1 text-emerald-300">
                <Activity className="h-3 w-3" />
                {current.telemetryLabel}: {current.telemetryValue}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${
                  current.entity === 'SP MINERALS'
                    ? 'bg-white text-[#141517]'
                    : current.entity === 'KVR SUPPLIERS'
                      ? 'bg-[#C81018] text-white'
                      : 'bg-white/15 text-white'
                }`}
              >
                {current.entity === 'SP MINERALS' ? (
                  <Factory className="h-3 w-3" />
                ) : (
                  <Truck className="h-3 w-3" />
                )}
                {current.entity}
              </span>
            </div>
          </div>

          {/* Wide Architectural SVG Stage */}
          <div className="relative aspect-[1200/450] w-full overflow-hidden bg-[#10141b]">
            <svg
              viewBox="0 0 1200 450"
              className="h-full w-full"
              role="img"
              aria-label={`Animated journey showing SP MINERALS plant processing ${material.label}, loading a KVR SUPPLIERS tipper truck, driving to a construction site, and unloading.`}
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f141e" />
                  <stop offset="48%" stopColor="#1e2636" />
                  <stop offset="82%" stopColor="#31333d" />
                  <stop offset="100%" stopColor="#3a2f2b" />
                </linearGradient>
                <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2c3038" />
                  <stop offset="100%" stopColor="#15171b" />
                </linearGradient>
                <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="floodBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="siloGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#353b45" />
                  <stop offset="45%" stopColor="#656d7a" />
                  <stop offset="100%" stopColor="#2a2f36" />
                </linearGradient>
                <linearGradient id="truckBedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#333842" />
                  <stop offset="100%" stopColor="#1d2026" />
                </linearGradient>
                <linearGradient id="truckCabGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8f8f6" />
                  <stop offset="100%" stopColor="#dadad5" />
                </linearGradient>
              </defs>

              {/* Twilight sky */}
              <rect x="0" y="0" width="1200" height="360" fill="url(#skyGrad)" />

              {/* Subtle twilight stars */}
              {[
                [72, 42],
                [188, 28],
                [354, 55],
                [610, 32],
                [740, 60],
                [890, 26],
                [1120, 48],
              ].map(([sx, sy]) => (
                <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r="1.2" fill="#e5e7eb" opacity="0.4" />
              ))}

              {/* Warm golden-hour glow on horizon */}
              <ellipse cx="940" cy="340" rx="340" ry="110" fill="#c2410c" opacity="0.14" />
              <circle cx="960" cy="112" r="78" fill="#f59e0b" opacity="0.06" />

              {/* Parallax granite hills & distant quarry ridges */}
              <motion.g
                animate={{ x: sceneShiftX * 0.22 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              >
                <path
                  d="M-80 356 L100 222 L270 278 L440 194 L620 286 L820 212 L1010 270 L1220 198 L1490 284 L1640 356 Z"
                  fill="#1c222d"
                />
                <path
                  d="M-80 356 L150 272 L340 310 L560 248 L780 318 L990 264 L1230 308 L1640 356 Z"
                  fill="#242934"
                />
              </motion.g>

              {/* ========= LEFT WORLD: SP MINERALS MANUFACTURING PLANT ========= */}
              <motion.g
                animate={{ x: sceneShiftX * 0.9, opacity: showPlant ? 1 : 0.22 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              >
                {/* Concrete foundation apron */}
                <rect x="16" y="346" width="606" height="14" fill="#3a3f48" />

                {/* Volumetric floodlight cones illuminating plant */}
                <g>
                  <line x1="28" y1="68" x2="28" y2="346" stroke="#4b5563" strokeWidth="3.5" />
                  <rect x="20" y="64" width="16" height="6" rx="1" fill="#fde68a" />
                  <polygon points="24,70 195,346 -25,346" fill="url(#floodBeam)" />
                </g>

                {/* Primary Jaw Crusher Tower */}
                <rect x="44" y="136" width="90" height="210" fill="#2b313a" stroke="#181b20" strokeWidth="1.5" />
                {/* Feed hopper */}
                <polygon points="32,136 146,136 126,104 52,104" fill="#4b535f" stroke="#181b20" strokeWidth="1.5" />
                {/* Structural cross bracing */}
                <line x1="48" y1="150" x2="130" y2="232" stroke="#4d5561" strokeWidth="2.5" />
                <line x1="130" y1="150" x2="48" y2="232" stroke="#4d5561" strokeWidth="2.5" />
                <line x1="48" y1="242" x2="130" y2="338" stroke="#3f4651" strokeWidth="2" />
                <line x1="130" y1="242" x2="48" y2="338" stroke="#3f4651" strokeWidth="2" />

                {/* Vibrating crusher chamber + spinning flywheel */}
                <motion.rect
                  x="60"
                  y="164"
                  width="58"
                  height="44"
                  rx="3"
                  fill="#C81018"
                  stroke="#7f0a0e"
                  strokeWidth="1.5"
                  animate={showProcessing ? { y: [164, 166.5, 164] } : { y: 164 }}
                  transition={{ duration: 0.2, repeat: Infinity }}
                />
                <motion.g
                  transform="translate(89, 186)"
                  animate={showProcessing ? { rotate: 360 } : { rotate: 0 }}
                  transition={showProcessing ? { duration: 1.4, repeat: Infinity, ease: 'linear' } : undefined}
                >
                  <circle r="13" fill="#181a1e" stroke="#f3f4f6" strokeWidth="1.6" />
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#e5e7eb" strokeWidth="1.8" />
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#e5e7eb" strokeWidth="1.8" />
                </motion.g>

                {/* Primary Lattice Conveyor Belt (Crusher → Vibrating Screen) */}
                <g>
                  <line x1="134" y1="226" x2="294" y2="128" stroke="#181b20" strokeWidth="13" strokeLinecap="round" />
                  <line x1="134" y1="226" x2="294" y2="128" stroke="#535a66" strokeWidth="6" strokeDasharray="9 7" />
                  {showProcessing &&
                    [0, 1, 2, 3, 4, 5].map((i) => (
                      <motion.circle
                        key={i}
                        r={material.particleRadius * 0.9}
                        fill={i % 2 === 0 ? material.highlightColor : material.primaryColor}
                        initial={{ cx: 138, cy: 222, opacity: 0 }}
                        animate={{ cx: 290, cy: 128, opacity: [0, 1, 1, 0] }}
                        transition={{
                          duration: 2.1,
                          delay: i * 0.35,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    ))}
                </g>

                {/* Screening Tower */}
                <rect x="278" y="116" width="110" height="230" fill="#2e3540" stroke="#181b20" strokeWidth="1.5" />
                {/* Catwalk handrail */}
                <line x1="272" y1="168" x2="394" y2="168" stroke="#9ca3af" strokeWidth="1.5" />
                <motion.rect
                  x="286"
                  y="126"
                  width="94"
                  height="28"
                  rx="2.5"
                  fill="#49515f"
                  stroke="#181b20"
                  strokeWidth="1"
                  animate={showProcessing ? { x: [284.5, 287.5, 284.5] } : { x: 286 }}
                  transition={{ duration: 0.15, repeat: Infinity }}
                />
                <text
                  x="333"
                  y="144"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  MULTI-DECK SCREEN
                </text>

                {/* SP MINERALS Prominent Illuminated Gantry Signboard (EXACT ORIGINAL LOGO) */}
                <g>
                  <line x1="158" y1="88" x2="158" y2="132" stroke="#6b7280" strokeWidth="4" />
                  <line x1="262" y1="88" x2="262" y2="132" stroke="#6b7280" strokeWidth="4" />
                  <rect x="132" y="30" width="156" height="72" rx="6" fill="#181a1e" stroke="#C81018" strokeWidth="2.8" />
                  <rect x="139" y="37" width="142" height="58" rx="4" fill="#FFFFFF" />
                  <image
                    href={BUSINESS_CONFIG.spMinerals.logoSrc}
                    x="144"
                    y="40"
                    width="132"
                    height="52"
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <rect x="138" y="106" width="144" height="16" rx="3" fill="rgba(20,21,23,0.92)" />
                  <text
                    x="210"
                    y="117"
                    textAnchor="middle"
                    fill="#ef232c"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="1.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    MANUFACTURING PLANT
                  </text>
                </g>

                {/* Secondary Conveyor (Screen → Overhead Silo) */}
                <line x1="388" y1="168" x2="515" y2="118" stroke="#181b20" strokeWidth="10" strokeLinecap="round" />
                <line x1="388" y1="168" x2="515" y2="118" stroke="#535a66" strokeWidth="5" strokeDasharray="8 6" />
                {showProcessing &&
                  [0, 1, 2, 3].map((i) => (
                    <motion.circle
                      key={i}
                      r={material.particleRadius * 0.85}
                      fill={i % 2 === 0 ? material.highlightColor : material.primaryColor}
                      initial={{ cx: 392, cy: 165, opacity: 0 }}
                      animate={{ cx: 510, cy: 120, opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.37,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  ))}

                {/* 4 Graded Stockpiles — active material highlights dynamically */}
                {STOCKPILES.map((sp, idx) => {
                  const mat = MATERIALS[idx]
                  const selected = idx === material.stockpileIndex
                  return (
                    <g key={sp.label}>
                      <polygon
                        points={`${sp.x},346 ${sp.x + sp.w / 2},${346 - sp.h} ${sp.x + sp.w},346`}
                        fill={mat.primaryColor}
                        stroke={selected ? '#ef232c' : '#262930'}
                        strokeWidth={selected ? 2.2 : 1}
                      />
                      <polygon
                        points={`${sp.x + sp.w / 2},${346 - sp.h} ${sp.x + sp.w},346 ${sp.x + sp.w * 0.65},346`}
                        fill={mat.darkColor}
                        opacity="0.4"
                      />
                      <rect
                        x={sp.x + 8}
                        y={326}
                        width={sp.w - 16}
                        height="14"
                        rx="2"
                        fill={selected ? '#C81018' : 'rgba(20,21,23,0.88)'}
                      />
                      <text
                        x={sp.x + sp.w / 2}
                        y={336}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="7.5"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {sp.label}
                      </text>
                    </g>
                  )
                })}

                {/* Overhead Dispatch Silo & Chute */}
                <g>
                  <rect x="498" y="98" width="114" height="110" rx="4" fill="url(#siloGrad)" stroke="#181b20" strokeWidth="1.5" />
                  <rect x="498" y="120" width="114" height="18" fill="#C81018" />
                  <text
                    x="555"
                    y="132"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="800"
                    letterSpacing="0.8"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {material.label.toUpperCase()} SILO
                  </text>
                  <polygon points="502,208 608,208 575,244 535,244" fill="#3a404a" stroke="#181a1e" strokeWidth="1.5" />
                  <rect x="502" y="208" width="8" height="138" fill="#23272e" />
                  <rect x="600" y="208" width="8" height="138" fill="#23272e" />

                  {/* Falling material stream from silo chute during Stage 03 */}
                  {showLoadingPour && (
                    <g>
                      <motion.rect
                        x="546"
                        y="244"
                        width="18"
                        height="44"
                        fill={material.primaryColor}
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: [0.85, 1, 0.85] }}
                        transition={{ duration: 0.4 }}
                      />
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <motion.circle
                          key={i}
                          cx={546 + (i % 4) * 5.5}
                          cy={246}
                          r={material.particleRadius * 0.85}
                          fill={i % 2 === 0 ? material.highlightColor : material.darkColor}
                          animate={{ y: [0, 44], opacity: [1, 0] }}
                          transition={{
                            duration: 0.5,
                            delay: i * 0.085,
                            repeat: Infinity,
                            ease: 'easeIn',
                          }}
                        />
                      ))}
                      <motion.ellipse
                        cx="555"
                        cy="286"
                        rx="34"
                        ry="13"
                        fill="#e5e7eb"
                        animate={{ opacity: [0.1, 0.34, 0.1], rx: [28, 44, 28] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                      />
                    </g>
                  )}
                </g>

                {/* Drifting fine dust mist above crusher */}
                {showProcessing && (
                  <motion.ellipse
                    cx="92"
                    cy="112"
                    rx="46"
                    ry="16"
                    fill="#d1d5db"
                    animate={{ opacity: [0.05, 0.22, 0.05], x: [0, 14, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                  />
                )}
              </motion.g>

              {/* ========= RIGHT WORLD: CONSTRUCTION SITE ========= */}
              <motion.g
                animate={{
                  x: activeStage <= 3 ? 640 : activeStage === 4 ? 140 : 0,
                  opacity: showSite ? 1 : 0,
                }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              >
                <rect x="640" y="346" width="560" height="14" fill="#46423d" />

                {/* Tower Crane with animated hook trolley */}
                <g transform="translate(1076, 52)">
                  <rect x="-5" y="20" width="10" height="276" fill="#d97706" stroke="#92400e" strokeWidth="1" />
                  <line x1="-190" y1="26" x2="74" y2="26" stroke="#f59e0b" strokeWidth="6" />
                  <polygon points="-5,26 14,0 28,26" fill="#d97706" />
                  <rect x="46" y="18" width="24" height="16" fill="#374151" />
                  <motion.g
                    animate={{ x: [0, -24, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <line x1="-114" y1="29" x2="-114" y2="118" stroke="#e5e7eb" strokeWidth="1.5" />
                    <rect x="-130" y="118" width="32" height="12" rx="1" fill="#4b5563" />
                  </motion.g>
                </g>

                {/* Multi-story concrete frame under construction */}
                <g transform="translate(920, 182)">
                  <rect x="0" y="0" width="130" height="168" fill="#363b44" stroke="#181b20" strokeWidth="1.5" />
                  {[36, 72, 108, 144].map((fy) => (
                    <rect key={fy} x="-4" y={fy} width="138" height="6" fill="#6b7280" />
                  ))}
                  {[16, 48, 82, 114].map((fx) => (
                    <line key={fx} x1={fx} y1="0" x2={fx} y2="168" stroke="#4b5563" strokeWidth="5" />
                  ))}
                  {[8, 36, 64, 92, 120].map((rx) => (
                    <line key={rx} x1={rx} y1="0" x2={rx} y2="-16" stroke="#9ca3af" strokeWidth="1.6" />
                  ))}
                </g>

                {/* Unobstructed Site Drop Signboard */}
                <g transform="translate(570, 294)">
                  <rect x="2" y="20" width="4" height="38" fill="#6b7280" />
                  <rect x="64" y="20" width="4" height="38" fill="#6b7280" />
                  <rect x="0" y="0" width="70" height="24" rx="3" fill="#f59e0b" />
                  <text
                    x="35"
                    y="15"
                    textAnchor="middle"
                    fill="#141517"
                    fontSize="8"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    SITE DROP
                  </text>
                </g>

                {/* Layered unloaded mound matching selected material */}
                <g transform="translate(720, 356)">
                  <motion.g
                    initial={false}
                    animate={{ scaleY: unloadedPileScale, scaleX: unloadedPileScale }}
                    transition={{ duration: 1.45, ease: 'easeOut' }}
                  >
                    <g transform="translate(-720, -356)">
                      <polygon
                        points="642,356 720,286 796,356"
                        fill={material.primaryColor}
                        stroke={material.darkColor}
                        strokeWidth="1.2"
                      />
                      <polygon
                        points="720,286 796,356 738,356"
                        fill={material.darkColor}
                        opacity="0.38"
                      />
                      <polygon
                        points="668,356 718,298 742,356"
                        fill={material.highlightColor}
                        opacity="0.28"
                      />
                    </g>
                  </motion.g>
                </g>

                {/* Unloading dust plume */}
                {activeStage === 5 && (
                  <motion.ellipse
                    cx="724"
                    cy="334"
                    rx="52"
                    ry="22"
                    fill="#e5e7eb"
                    animate={{ opacity: [0.08, 0.36, 0.08], scale: [0.9, 1.28, 0.9] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
              </motion.g>

              {/* ========= HIGHWAY SURFACE ========= */}
              <rect x="0" y="356" width="1200" height="94" fill="url(#roadGrad)" />
              <rect x="0" y="356" width="1200" height="3" fill="#C81018" />
              <motion.g
                animate={wheelsSpin ? { x: [0, -120] } : { x: 0 }}
                transition={
                  wheelsSpin
                    ? { duration: 0.72, repeat: Infinity, ease: 'linear' }
                    : { duration: 0.4 }
                }
              >
                {Array.from({ length: 18 }).map((_, idx) => (
                  <rect
                    key={idx}
                    x={idx * 90 - 40}
                    y={400}
                    width="46"
                    height="5"
                    rx="2"
                    fill="#e5e7eb"
                    opacity="0.38"
                  />
                ))}
              </motion.g>

              {/* ========= HEAVY-DUTY KVR SUPPLIERS TIPPER TRUCK ========= */}
              <motion.g
                initial={false}
                animate={{ x: truckX, y: 241 }}
                transition={{ duration: 1.35, ease: 'easeInOut' }}
              >
                <TipperTruck
                  stage={activeStage}
                  tiltAngle={tiltAngle}
                  wheelsSpin={wheelsSpin}
                  loadLevel={truckLoad}
                  material={material}
                  showDust={activeStage === 5}
                />
              </motion.g>
            </svg>

            {/* Stage 05 Compact Route Progress Overlay */}
            <AnimatePresence>
              {activeStage === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="pointer-events-none absolute left-4 right-4 top-4 mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#141517]/85 px-4 py-2.5 backdrop-blur-md"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-white">
                    <Factory className="h-3.5 w-3.5 text-[#ef232c]" />
                    PLANT
                  </div>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      initial={{ width: '10%' }}
                      animate={{ width: '82%' }}
                      transition={{ duration: 3.4, ease: 'easeInOut' }}
                      className="h-full bg-[#C81018]"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-white">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    SITE
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stage 07 Closing Reveal Overlay (SP MINERALS primary → KVR SUPPLIERS) */}
            <AnimatePresence>
              {activeStage === 6 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#141517]/90 p-5 text-center backdrop-blur-sm sm:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.94, y: 12 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="max-w-3xl"
                  >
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

                    <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
                      &ldquo;Manufactured at{' '}
                      <span className="text-[#ef232c]">SP MINERALS.</span> Delivered by{' '}
                      <span className="text-[#ef232c]">KVR SUPPLIERS.</span>&rdquo;
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildProductWhatsAppUrl(material.label)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#166534]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Enquire for {material.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStage(0)
                          setIsPlaying(true)
                        }}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Replay Journey
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Smooth Progress Track */}
          <div className="h-1.5 w-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C81018] to-[#ef232c]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Stage Details & Selector Grid */}
          <div className="bg-[#1a1d22] px-4 py-5 sm:px-6">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="max-w-3xl text-sm leading-relaxed text-white/80">
                {current.description}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-[11px] text-white/50">
                <Gauge className="h-3.5 w-3.5" />
                {material.label} · {material.gradation}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
              {STAGES.map((stage) => {
                const isActive = stage.id === activeStage
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setActiveStage(stage.id)
                      setIsPlaying(false)
                    }}
                    className={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? 'border-[#C81018] bg-[#C81018]/20 text-white shadow-sm'
                        : 'border-white/10 bg-white/5 text-white/60 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] font-bold ${
                        isActive ? 'text-[#ef232c]' : 'text-white/40'
                      }`}
                    >
                      {stage.code}
                    </span>
                    <span className="mt-0.5 text-xs font-semibold">{stage.shortLabel}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
