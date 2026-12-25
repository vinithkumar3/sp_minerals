import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { BUSINESS_CONFIG } from '../config/business'

type DumpPhase = 'driving' | 'tilting' | 'pouring' | 'settled'

/**
 * Full-width on-page tipper animation that drives across the edge of the webpage
 * and physically dumps a textured mound of M Sand right onto the bottom-right corner.
 */
export function CornerSandDump() {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<DumpPhase>(prefersReducedMotion ? 'settled' : 'driving')
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('settled')
      return
    }
    setPhase('driving')
    const t1 = window.setTimeout(() => setPhase('tilting'), 2300)
    const t2 = window.setTimeout(() => setPhase('pouring'), 3200)
    const t3 = window.setTimeout(() => setPhase('settled'), 5900)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [runId, prefersReducedMotion])

  const isTilted = phase === 'tilting' || phase === 'pouring'
  const isPouring = phase === 'pouring'
  const showPile = phase === 'pouring' || phase === 'settled'
  const isDriving = phase === 'driving'

  return (
    <div
      className="relative w-full overflow-x-clip bg-gradient-to-b from-[#141517] via-[#141517] to-[#1a1d22]"
      aria-label="Tipper truck dumping sand onto the corner of the page"
    >
      {/* Subtle Replay Trigger in top-left of road strip */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-3 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
          {phase === 'driving' && 'En route from SP MINERALS plant…'}
          {phase === 'tilting' && 'Positioning at page corner · Hydraulic lift'}
          {phase === 'pouring' && 'Unloading M Sand onto site…'}
          {phase === 'settled' && 'Fresh load delivered · Ready 24/7'}
        </span>

        {phase === 'settled' && (
          <button
            type="button"
            onClick={() => setRunId((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white/80 transition-colors hover:border-[#C81018] hover:bg-[#C81018] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Dump Again
          </button>
        )}
      </div>

      {/* Edge-to-Edge On-Page Road & Corner Dump Canvas */}
      <div className="relative h-[170px] w-full sm:h-[205px] lg:h-[225px]">
        <svg
          key={runId}
          viewBox="0 0 1440 225"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cornerRoadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262a31" />
              <stop offset="100%" stopColor="#0f1115" />
            </linearGradient>
            <linearGradient id="sandMoundGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9499a1" />
              <stop offset="52%" stopColor="#6c7078" />
              <stop offset="100%" stopColor="#43474e" />
            </linearGradient>
            <linearGradient id="cornerHeadlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle ambient dust particles floating near right corner when pouring */}
          {isPouring &&
            [0, 1, 2, 3, 4].map((i) => (
              <motion.ellipse
                key={i}
                cx={1125 + i * 24}
                cy={186}
                rx={26 + i * 8}
                ry={12 + (i % 3) * 4}
                fill="#d4d4d8"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0, 0.25, 0], scale: [0.8, 1.45, 1.7], y: [-2, -26 - i * 4] }}
                transition={{ duration: 1.5, delay: i * 0.22, repeat: Infinity }}
              />
            ))}

          {/* Full-width bottom road curb directly bordering the next section */}
          <rect x="0" y="198" width="1440" height="27" fill="url(#cornerRoadGrad)" />
          <rect x="0" y="197" width="1440" height="2.5" fill="#C81018" />
          {/* Road dashes */}
          {Array.from({ length: 22 }).map((_, i) => (
            <rect key={i} x={i * 72 + 12} y="211" width="32" height="3.5" rx="1.5" fill="#e5e7eb" opacity="0.28" />
          ))}

          {/* Remove idle horizontal jitter — keep subtle corner label crisp */}
          <text
            x="24"
            y="186"
            fill="rgba(255,255,255,0.22)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="2"
          >
            SP MINERALS · NAGARI &amp; UTTHUKOTTAI · 24/7
          </text>
          {/* Sculpted sand mound physically resting on the RIGHT CORNER of the page! */}
          <g transform="translate(1245, 200)">
            <motion.g
              initial={{ scaleY: 0.01, scaleX: 0.2, opacity: 0 }}
              animate={
                showPile
                  ? { scaleY: 1, scaleX: 1, opacity: 1 }
                  : { scaleY: 0.01, scaleX: 0.2, opacity: 0 }
              }
              transition={{ duration: isPouring ? 2.4 : 0.4, ease: 'easeOut' }}
            >
              {/* Wide base spilling right into the bottom-right corner edge */}
              <path
                d="M-175 0 Q-95 -16 -38 -96 Q-2 -140 34 -112 Q105 -52 210 0 Z"
                fill="url(#sandMoundGrad)"
              />
              {/* Crisp lit facet */}
              <path
                d="M-175 0 Q-95 -16 -38 -96 Q-12 -128 8 -124 L-32 0 Z"
                fill="#a3a8b0"
                opacity="0.28"
              />
              {/* Scattered granular stones on base */}
              {[
                [-142, -3, 3],
                [-118, -7, 2.2],
                [-88, -14, 2.6],
                [-62, -24, 2],
                [42, -18, 2.5],
                [88, -10, 3],
                [132, -5, 2.2],
              ].map(([px, py, r]) => (
                <circle key={`${px}-${py}`} cx={px} cy={py} r={r} fill="#d4d4d8" opacity="0.45" />
              ))}
            </motion.g>
          </g>

          {/* Animated pouring avalanche stream from truck bed straight into the corner pile */}
          {isPouring && (
            <g>
              <motion.path
                d="M1114 102 L1176 186 L1234 186 L1122 102 Z"
                fill="#7c828a"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.65, 0.92, 0.65] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.circle
                  key={i}
                  r={2.5 + (i % 3) * 1.4}
                  fill={i % 2 === 0 ? '#a1a6ae' : '#585d65'}
                  initial={{ cx: 1118 + (i % 3) * 5, cy: 102, opacity: 1 }}
                  animate={{
                    cx: [1118 + (i % 3) * 5, 1170 + (i % 5) * 14],
                    cy: [102, 194],
                    opacity: [1, 0.9, 0],
                  }}
                  transition={{
                    duration: 0.72,
                    delay: i * 0.08,
                    repeat: Infinity,
                    ease: 'easeIn',
                  }}
                />
              ))}
            </g>
          )}

          {/* Heavy-Duty KVR SUPPLIERS Tipper Truck driving smoothly in forward gear to the right corner */}
          <motion.g
            initial={prefersReducedMotion ? { x: 830, y: 84 } : { x: 1520, y: 84 }}
            animate={{
              x: 830,
              y: 84,
            }}
            transition={{
              x: { duration: phase === 'driving' ? 2.2 : 0.6, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            {/* Wait: flip horizontally? Actually rear tailgate faces LEFT toward x=830+14=844! To pour into pile at x=1200, mirror truck facing LEFT so its rear tailgate faces RIGHT right over the right-corner mound! */}
            <g transform="translate(290, 0) scale(-1, 1)">
              {/* Ground shadow */}
              <ellipse cx="145" cy="116" rx="140" ry="7" fill="rgba(0,0,0,0.55)" />

              {/* Chassis */}
              <rect x="14" y="84" width="256" height="12" rx="2" fill="#20242a" stroke="#0d0e10" strokeWidth="1" />
              <rect x="146" y="89" width="28" height="13" rx="3" fill="#464d57" />
              <rect x="196" y="16" width="5.5" height="64" rx="2" fill="#6b7280" />

              {/* Exhaust while driving */}
              {isDriving &&
                [0, 1, 2].map((i) => (
                  <motion.circle
                    key={i}
                    cx="198"
                    cy="14"
                    r={4 + i * 2}
                    fill="#d1d5db"
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={{ opacity: [0, 0.25, 0], x: [-6, -42 - i * 12], y: [-2, -22] }}
                    transition={{ duration: 1.1, delay: i * 0.32, repeat: Infinity }}
                  />
                ))}

              {/* Hydraulic ram synced to bed tilt */}
              <motion.line
                x1="136"
                y1="84"
                initial={false}
                animate={{ x2: isTilted ? 109 : 136, y2: isTilted ? 26 : 70 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                stroke="#d1d5db"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <motion.line
                x1="136"
                y1="84"
                initial={false}
                animate={{ x2: isTilted ? 120 : 136, y2: isTilted ? 48 : 74 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                stroke="#6b7280"
                strokeWidth="8"
                strokeLinecap="round"
              />

              {/* Cargo Dump Bed pivoting cleanly at rear hinge (26, 82) */}
              <g transform="translate(26, 82)">
                <motion.g
                  initial={false}
                  animate={{ rotate: isTilted ? -38 : 0 }}
                  transition={{ duration: 0.95, ease: 'easeInOut' }}
                >
                  <g transform="translate(-26, -82)">
                    {/* Load inside bed (empties after pouring) */}
                    {phase !== 'settled' && (
                      <motion.path
                        d="M18 32 Q66 10 106 8 Q150 12 184 34 L184 50 L18 50 Z"
                        fill="#737880"
                        animate={{ opacity: phase === 'pouring' ? 0.3 : 1 }}
                        transition={{ duration: 2.2 }}
                      />
                    )}

                    {/* Dump body */}
                    <path
                      d="M14 25 L186 25 L188 20 L199 20 L199 30 L189 35 L189 82 L14 82 Z"
                      fill="#2b3038"
                      stroke="#4b525f"
                      strokeWidth="1.2"
                    />
                    <rect x="14" y="25" width="174" height="5.5" fill="#C81018" />
                    <rect x="18" y="77" width="166" height="3" fill="#f59e0b" opacity="0.8" />

                    {/* Un-mirrored crisp white plate with ACTUAL UNMODIFIED KVR SUPPLIERS LOGO */}
                    <g transform="translate(162, 0) scale(-1, 1)">
                      <rect x="0" y="34" width="122" height="40" rx="4" fill="#FFFFFF" stroke="#d1d5db" strokeWidth="1" />
                      <image
                        href={BUSINESS_CONFIG.kvrSuppliers.logoSrc}
                        x="6"
                        y="36.5"
                        width="110"
                        height="35"
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </g>

                    {/* Tailgate hinged open when tipping */}
                    <g transform="translate(12, 27)">
                      <motion.rect
                        x="-2.5"
                        y="0"
                        width="5"
                        height="55"
                        rx="1"
                        fill="#3b414c"
                        initial={false}
                        animate={{ rotate: isTilted ? 30 : 0 }}
                        transition={{ duration: 0.6 }}
                      />
                    </g>
                  </g>
                </motion.g>
              </g>

              {/* Cab */}
              <path
                d="M204 32 L245 32 L270 57 L274 84 L204 84 Z"
                fill="#f5f5f2"
                stroke="#1f2328"
                strokeWidth="1.2"
              />
              <path d="M204 68 L272 68 L273 75 L204 75 Z" fill="#C81018" />
              <path d="M236 38 L244 38 L263 57 L236 57 Z" fill="#1e293b" />
              <path d="M210 38 L232 38 L232 57 L210 57 Z" fill="#273244" />
              <rect x="219" y="27" width="10" height="5" rx="2" fill="#f59e0b" />
              <motion.circle
                cx="224"
                cy="29.5"
                r="10"
                fill="#f59e0b"
                animate={{ opacity: [0.15, 0.55, 0.15] }}
                transition={{ duration: 0.85, repeat: Infinity }}
              />
              <rect x="270" y="75.5" width="5.5" height="6.5" rx="1" fill="#fef08a" />
              <polygon points="275,76 365,60 365,100 275,82" fill="url(#cornerHeadlight)" opacity="0.4" />

              {/* Rotating multi-axle wheels */}
              {[42, 82, 240].map((wx) => (
                <g key={wx} transform={`translate(${wx}, 98)`}>
                  <circle r="17" fill="#111315" stroke="#2c3038" strokeWidth="2" />
                  <motion.g
                    animate={isDriving ? { rotate: 360 } : { rotate: 0 }}
                    transition={
                      isDriving
                        ? { duration: 0.65, repeat: Infinity, ease: 'linear' }
                        : { duration: 0.3 }
                    }
                  >
                    <circle r="10" fill="#4b515a" stroke="#181a1e" strokeWidth="1.4" />
                    <circle r="4" fill="#d4d4ce" />
                    <line x1="-9" y1="0" x2="9" y2="0" stroke="#181a1e" strokeWidth="1.6" />
                    <line x1="0" y1="-9" x2="0" y2="9" stroke="#181a1e" strokeWidth="1.6" />
                  </motion.g>
                </g>
              ))}
            </g>
          </motion.g>
        </svg>
      </div>
    </div>
  )
}
