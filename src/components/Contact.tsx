import { useState, type FormEvent } from 'react'
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_CONFIG, buildProductWhatsAppUrl } from '../config/business'
import { PRODUCTS } from '../data/products'

const MAP_TABS = [
  {
    id: 'nagari',
    label: 'Nagari, AP',
    mapsUrl: 'https://maps.app.goo.gl/AodimKrKS4hAHTa58',
    embed:
      'https://maps.google.com/maps?q=13.306412,79.60166+(SP+Minerals)&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'utthukottai',
    label: 'Utthukottai, TN',
    mapsUrl: 'https://share.google/PZh2o7FSc1STKMQwr',
    embed:
      'https://maps.google.com/maps?q=SP+MINERALS+Utthukottai+Tamil+Nadu+India&t=&z=12&ie=UTF8&iwloc=&output=embed',
  },
] as const

export function Contact() {
  const [product, setProduct] = useState(PRODUCTS[0].name)
  const [quantity, setQuantity] = useState('')
  const [location, setLocation] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [activeMap, setActiveMap] = useState<'nagari' | 'utthukottai'>('nagari')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const url = buildProductWhatsAppUrl(product, {
      quantity: quantity.trim() || undefined,
      location: location.trim() || undefined,
      name: name.trim() || undefined,
      phone: phone.trim() || undefined,
    })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const currentMapTab = MAP_TABS.find((t) => t.id === activeMap)!

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e4e4e0] bg-[#f5f5f3] px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-[#C81018]" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f6368]">
              Locations &amp; Contact
            </span>
          </div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#141517] sm:text-5xl">
            Visit SP MINERALS or Order Direct
          </h2>
          <p className="mt-3 text-base text-[#5f6368]">{BUSINESS_CONFIG.serviceArea}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Two Real Locations + Interactive Map */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {BUSINESS_CONFIG.locations.map((loc) => (
                <div
                  key={loc.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e4e4e0] bg-[#f5f5f3] p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#141517] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white">
                        {loc.badge}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C81018]/10 text-[#C81018]">
                        <MapPin className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold uppercase text-[#141517]">
                      {loc.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#C81018]">{loc.subtitle}</p>

                    <div className="mt-4 space-y-2.5 text-xs text-[#45494f]">
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#141517]" />
                        <span>{loc.hours}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#141517]" />
                        <a
                          href={loc.phoneHref}
                          className="font-bold text-[#141517] hover:text-[#C81018]"
                        >
                          {loc.phoneDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#e4e4e0] pt-4">
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141517] hover:text-[#C81018]"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveMap(loc.id)}
                      className="ml-auto text-[11px] font-semibold text-[#C81018] underline-offset-2 hover:underline"
                    >
                      View on map
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Embedded Interactive Map Card */}
            <div className="overflow-hidden rounded-2xl border border-[#e4e4e0] bg-[#f5f5f3]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e0] bg-white px-4 py-3">
                <div className="flex items-center gap-2">
                  {MAP_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveMap(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        activeMap === tab.id
                          ? 'bg-[#141517] text-white'
                          : 'bg-[#f5f5f3] text-[#5f6368] hover:text-[#141517]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <a
                  href={currentMapTab.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C81018] hover:underline"
                >
                  Open {currentMapTab.label} Map
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                key={activeMap}
                title={`SP MINERALS map - ${activeMap}`}
                src={currentMapTab.embed}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: SP MINERALS WhatsApp Quote Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#e4e4e0] bg-[#141517] p-6 text-white shadow-xl sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef232c]">
                    SP MINERALS · Direct Enquiry
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide">
                    Request a Quote
                  </h3>
                </div>
                <div className="hidden h-12 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 sm:flex">
                  <img
                    src={BUSINESS_CONFIG.spMinerals.logoSrc}
                    alt={BUSINESS_CONFIG.spMinerals.logoAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-white/85"
                    htmlFor="contact-product"
                  >
                    Select Material
                  </label>
                  <select
                    id="contact-product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-[#1d1f22] px-3.5 py-3 text-sm text-white focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/30"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Multiple Construction Materials">Multiple Products</option>
                  </select>
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-white/85"
                    htmlFor="contact-qty"
                  >
                    Estimated Quantity / Tipper Loads
                  </label>
                  <input
                    id="contact-qty"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 3 Loads / 50 Tons"
                    className="w-full rounded-lg border border-white/15 bg-[#1d1f22] px-3.5 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/30"
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-xs font-semibold text-white/85"
                    htmlFor="contact-location"
                  >
                    Construction Site Location *
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Nagari / Utthukottai / Site landmark"
                    className="w-full rounded-lg border border-white/15 bg-[#1d1f22] px-3.5 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/30"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-semibold text-white/85"
                      htmlFor="contact-name"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg border border-white/15 bg-[#1d1f22] px-3.5 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/30"
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-semibold text-white/85"
                      htmlFor="contact-phone"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-lg border border-white/15 bg-[#1d1f22] px-3.5 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/30"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803d] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </button>

                <div className="flex items-center justify-center gap-2 pt-2 text-xs text-white/60">
                  <Phone className="h-3.5 w-3.5 text-[#ef232c]" />
                  <span>Direct Call:</span>
                  <a
                    href={BUSINESS_CONFIG.phone.href}
                    className="font-bold text-white hover:text-[#ef232c]"
                  >
                    {BUSINESS_CONFIG.phone.display}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
