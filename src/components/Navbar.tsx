import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business'

const NAV_LINKS = [
  { label: 'Journey', href: '#journey' },
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Locations', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#e4e4e0] bg-white/95 shadow-[0_6px_28px_rgba(20,21,23,0.06)] backdrop-blur-md'
          : 'border-b border-[#e4e4e0]/80 bg-white'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* SP MINERALS Primary Brand Logo */}
        <a
          href="#top"
          className="flex items-center focus:outline-none"
          aria-label="SP MINERALS home"
        >
          <div className="flex items-center rounded-lg bg-white py-1">
            <img
              src={BUSINESS_CONFIG.spMinerals.logoSrc}
              alt={BUSINESS_CONFIG.spMinerals.logoAlt}
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold tracking-wide text-[#141517]/80 transition-colors hover:text-[#C81018]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions — Single clean phone number + 24/7 indicator */}
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 md:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            24/7 Open
          </span>

          <a
            href={BUSINESS_CONFIG.phone.href}
            className="hidden items-center gap-1.5 rounded-lg border border-[#e4e4e0] bg-[#f5f5f3] px-3 py-2.5 text-xs font-bold text-[#141517] transition-colors hover:border-[#C81018]/40 hover:text-[#C81018] sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#C81018]" />
            {BUSINESS_CONFIG.phone.display}
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#166534] sm:px-4"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Get Quote</span>
            <span className="sm:hidden">Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e4e4e0] text-[#141517] transition-colors hover:bg-[#f5f5f3] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e4e4e0] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-lg bg-[#f5f5f3] px-3 py-2.5">
            <a
              href={BUSINESS_CONFIG.phone.href}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#141517]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C81018]" />
              {BUSINESS_CONFIG.phone.display}
            </a>
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#5f6368]">
              SP MINERALS
            </span>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#141517] transition-colors hover:bg-[#f5f5f3] hover:text-[#C81018]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
