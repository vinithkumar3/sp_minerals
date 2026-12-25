import { useEffect, useState, type FormEvent } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { BUSINESS_CONFIG, buildProductWhatsAppUrl } from '../config/business'

interface QuoteModalProps {
  isOpen: boolean
  initialProduct: string
  onClose: () => void
}

export function QuoteModal({ isOpen, initialProduct, onClose }: QuoteModalProps) {
  const [product, setProduct] = useState(initialProduct || PRODUCTS[0].name)
  const [quantity, setQuantity] = useState('')
  const [location, setLocation] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (initialProduct) setProduct(initialProduct)
  }, [initialProduct])

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const url = buildProductWhatsAppUrl(product, {
      quantity: quantity.trim() || undefined,
      location: location.trim() || undefined,
      name: name.trim() || undefined,
      phone: phone.trim() || undefined,
    })
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote via WhatsApp"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e4e4e0] bg-[#141517] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-20 items-center justify-center rounded bg-white p-1">
              <img
                src={BUSINESS_CONFIG.spMinerals.logoSrc}
                alt={BUSINESS_CONFIG.spMinerals.logoAlt}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#ef232c]">
                Direct Quote Request
              </p>
              <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide">
                SP MINERALS
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
            aria-label="Close quote modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <p className="text-xs text-[#5f6368]">
            Enter your project requirement to open a pre-filled WhatsApp message directly with
            our team ({BUSINESS_CONFIG.phone.display}).
          </p>

          <div>
            <label
              className="mb-1 block text-xs font-semibold text-[#141517]"
              htmlFor="modal-product"
            >
              Material
            </label>
            <select
              id="modal-product"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full rounded-lg border border-[#d4d4ce] bg-white px-3.5 py-2.5 text-sm text-[#141517] focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/20"
            >
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Multiple Construction Materials">Multiple Products</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1 block text-xs font-semibold text-[#141517]"
                htmlFor="modal-qty"
              >
                Quantity / Loads
              </label>
              <input
                id="modal-qty"
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 2 Loads / 40 Tons"
                className="w-full rounded-lg border border-[#d4d4ce] px-3.5 py-2.5 text-sm text-[#141517] focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/20"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-xs font-semibold text-[#141517]"
                htmlFor="modal-location"
              >
                Delivery Location *
              </label>
              <input
                id="modal-location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Nagari / Utthukottai / Area"
                className="w-full rounded-lg border border-[#d4d4ce] px-3.5 py-2.5 text-sm text-[#141517] focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/20"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1 block text-xs font-semibold text-[#141517]"
                htmlFor="modal-name"
              >
                Your Name
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-[#d4d4ce] px-3.5 py-2.5 text-sm text-[#141517] focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/20"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-xs font-semibold text-[#141517]"
                htmlFor="modal-phone"
              >
                Phone Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full rounded-lg border border-[#d4d4ce] px-3.5 py-2.5 text-sm text-[#141517] focus:border-[#C81018] focus:outline-none focus:ring-2 focus:ring-[#C81018]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#15803d] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry on WhatsApp
          </button>
        </form>
      </div>
    </div>
  )
}
