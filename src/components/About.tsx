import { ArrowRight, CheckCircle2, Factory, Truck } from 'lucide-react'
import { motion } from 'framer-motion'
import { BUSINESS_CONFIG } from '../config/business'

const PLANT_POINTS = [
  'Modern rock crushing, screening & grading infrastructure',
  'Dedicated production of M Sand, P Sand, 20 MM & 40 MM aggregates',
  'Consistent gradation, cubical shape & low silt content',
  'Operations serving Nagari (AP) and Utthukottai (TN)',
]

const SUPPLIER_POINTS = [
  'Connected supply and distribution arm of SP MINERALS',
  'Direct delivery from our plant to customer project sites',
  'Heavy-duty tipper fleet for safe, timely unloading',
  'Dependable bulk support for residential & infrastructure works',
]

export function About() {
  return (
    <section id="about" className="bg-[#f5f5f3] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e4e4e0] bg-white px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-[#C81018]" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f6368]">
              About SP MINERALS
            </span>
          </div>

          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#141517] sm:text-5xl">
            From Manufacturing to Reliable Supply.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#45494f] sm:text-lg">
            SP MINERALS is the manufacturing plant behind the construction materials supplied
            through KVR SUPPLIERS. Together, they provide M Sand, P Sand and crushed stone
            aggregates for construction and infrastructure requirements.
          </p>
        </div>

        {/* Connected Operation Cards — SP MINERALS clearly primary */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1.2fr_auto_1fr]">
          {/* Primary SP MINERALS Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-2xl border-2 border-[#141517] bg-white p-7 shadow-md sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4e4e0] pb-6">
              <div className="flex h-16 w-36 items-center justify-center rounded-lg border border-[#e4e4e0] bg-white p-2">
                <img
                  src={BUSINESS_CONFIG.spMinerals.logoSrc}
                  alt={BUSINESS_CONFIG.spMinerals.logoAlt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141517] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                <Factory className="h-3.5 w-3.5 text-[#ef232c]" />
                Manufacturing Plant
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-wide text-[#141517]">
              SP MINERALS — Production &amp; Quality
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
              Our core manufacturing facility processes hard granite into consistently graded
              construction aggregates and sand for demanding structural applications.
            </p>

            <ul className="mt-6 space-y-3">
              {PLANT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#141517]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C81018]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Animated Flow Connector */}
          <div className="flex flex-row items-center justify-center gap-3 py-2 lg:flex-col lg:px-2">
            <div className="h-px w-12 bg-[#C81018]/30 lg:h-16 lg:w-px" />
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C81018] text-white shadow-md"
              aria-hidden="true"
            >
              <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
            </motion.span>
            <div className="h-px w-12 bg-[#C81018]/30 lg:h-16 lg:w-px" />
          </div>

          {/* KVR SUPPLIERS Delivery Partner Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col rounded-2xl border border-[#e4e4e0] bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4e4e0] pb-6">
              <div className="flex h-16 w-36 items-center justify-center rounded-lg border border-[#e4e4e0] bg-white p-2">
                <img
                  src={BUSINESS_CONFIG.kvrSuppliers.logoSrc}
                  alt={BUSINESS_CONFIG.kvrSuppliers.logoAlt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81018] px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                <Truck className="h-3.5 w-3.5" />
                Supply &amp; Delivery
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-wide text-[#141517]">
              KVR SUPPLIERS — Site Delivery
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
              Working seamlessly alongside SP MINERALS to coordinate reliable supply and deliver
              freshly loaded tipper trucks directly to your construction gate.
            </p>

            <ul className="mt-6 space-y-3">
              {SUPPLIER_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#141517]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C81018]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
