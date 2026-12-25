import { ArrowDownRight, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business'

const TRUST_METRICS = [
  { label: 'Location 01', value: 'Nagari, AP' },
  { label: 'Location 02', value: 'Utthukottai, TN' },
  { label: 'Core Grades', value: 'M Sand · P Sand · 20/40 MM' },
  { label: 'Availability', value: '24 Hours · 7 Days' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#141517] text-white">
      {/* Background plant image with layered dark industrial scrim */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-plant.jpg"
          alt="SP MINERALS stone crushing and aggregate manufacturing plant"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141517] via-[#141517]/88 to-[#141517]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141517] via-transparent to-[#141517]/35" />
        <div className="bg-industrial-grid absolute inset-0 opacity-55" />
      </div>

      {/* Crimson architectural accent */}
      <div className="absolute left-0 top-0 h-full w-1.5 bg-[#C81018]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Primary SP MINERALS Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#ef232c]" aria-hidden="true" />
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  SP MINERALS · Manufacturing Plant
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-bold text-emerald-300 backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" />
                24 Hours Available
              </div>
            </div>

            <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
              FROM OUR PLANT TO YOUR{' '}
              <span className="text-[#ef232c]">CONSTRUCTION SITE.</span>
            </h1>

            <p className="mt-5 font-display text-2xl font-bold tracking-wide text-white/90 sm:text-3xl">
              Quality Materials. Reliable Supply. Stronger Foundations.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              SP MINERALS manufactures and processes quality construction materials, while
              KVR SUPPLIERS ensures reliable supply and delivery to construction projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#journey"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#C81018] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#9e0c12]"
              >
                Explore Plant-to-Site Journey
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#15803d] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>

              <a
                href={BUSINESS_CONFIG.phone.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#ef232c]" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Right SP MINERALS Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/15 bg-[#1d1f22]/92 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ef232c]">
                    Manufacturing Plant
                  </p>
                  <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white">
                    SP MINERALS
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Direct Plant Source
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {BUSINESS_CONFIG.locations.map((loc) => (
                  <a
                    key={loc.id}
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-[#C81018]/60 hover:bg-white/8"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C81018]/20 text-[#ef232c]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white/50">
                          {loc.badge}
                        </p>
                        <p className="text-sm font-bold text-white group-hover:text-[#ef232c]">
                          {loc.title}
                        </p>
                        <p className="text-xs text-white/60">{loc.subtitle}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Clean availability bar (phone number kept once in top header) */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  24 Hours Service &amp; Supply
                </span>
                <a
                  href="#contact"
                  className="text-xs font-bold text-white/80 underline-offset-2 hover:text-[#ef232c] hover:underline"
                >
                  View Maps →
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Operational Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
          {TRUST_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-white/50">
                {item.label}
              </p>
              <p className="mt-1 font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
