import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business'
import { PRODUCTS } from '../data/products'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#141517] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Primary Brand Block */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-16 w-36 items-center justify-center rounded-xl bg-white p-2">
                <img
                  src={BUSINESS_CONFIG.spMinerals.logoSrc}
                  alt={BUSINESS_CONFIG.spMinerals.logoAlt}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono-tech text-[9px] font-semibold uppercase tracking-widest text-white/50">
                  Delivered by
                </span>
                <div className="flex h-10 w-24 items-center justify-center rounded-lg bg-white px-1.5 py-1">
                  <img
                    src={BUSINESS_CONFIG.kvrSuppliers.logoSrc}
                    alt={BUSINESS_CONFIG.kvrSuppliers.logoAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              <strong className="text-white">SP MINERALS</strong> manufactures quality M Sand,
              P Sand, and crushed stone aggregates — delivered reliably to your site by{' '}
              <strong className="text-white">KVR SUPPLIERS</strong>.
            </p>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-white/50">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#journey" className="hover:text-white">
                  Plant-to-Site Journey
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Locations &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-white/50">
              Materials
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href="#products" className="hover:text-white">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Contact */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-white/50">
              Locations &amp; Direct Line
            </h4>
            <ul className="mt-4 space-y-2 text-xs text-white/75">
              {BUSINESS_CONFIG.locations.map((loc) => (
                <li key={loc.id} className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#ef232c]" />
                  <span>{loc.title}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={BUSINESS_CONFIG.phone.href}
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#ef232c]"
              >
                <Phone className="h-4 w-4 text-[#ef232c]" />
                {BUSINESS_CONFIG.phone.display}
              </a>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#166534]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={BUSINESS_CONFIG.primaryMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white/85 hover:border-white/50 hover:text-white"
                >
                  Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {year} SP MINERALS. All rights reserved.</p>
          <p>Manufactured at SP MINERALS · Delivered by KVR SUPPLIERS.</p>
        </div>
      </div>
    </footer>
  )
}
