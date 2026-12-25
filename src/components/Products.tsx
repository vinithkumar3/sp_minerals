import { useState } from 'react'
import { Check, Factory, Maximize2, MessageCircle, Send, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { PRODUCTS, type ProductItem } from '../data/products'
import { buildProductWhatsAppUrl } from '../config/business'

interface ProductsProps {
  onOpenQuote: (productName: string) => void
}

export function Products({ onOpenQuote }: ProductsProps) {
  const [zoomedProduct, setZoomedProduct] = useState<ProductItem | null>(null)

  return (
    <section id="products" className="bg-light-grid bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#e4e4e0] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e4e4e0] bg-[#f5f5f3] px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#C81018]" />
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5f6368]">
                SP MINERALS · Product Range
              </span>
            </div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[#141517] sm:text-5xl">
              Precision-Graded Construction Materials
            </h2>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#e4e4e0] bg-[#f5f5f3] px-3.5 py-2 text-xs font-semibold text-[#141517]">
            <Factory className="h-4 w-4 text-[#C81018]" />
            Direct From SP MINERALS Plant
          </span>
        </div>

        {/* 2x2 Product Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PRODUCTS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e4e4e0] bg-white shadow-sm transition-all duration-300 hover:border-[#C81018]/30 hover:shadow-xl"
            >
              {/* Product Photograph */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1d1f22]">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/75 via-transparent to-transparent" />

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-md bg-[#141517]/90 px-2.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-white backdrop-blur-sm">
                    {product.code}
                  </span>
                  <span className="rounded-md bg-[#C81018] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {product.gradationNote}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomedProduct(product)}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-[#141517] backdrop-blur-sm transition-colors hover:bg-white"
                  aria-label={`Inspect ${product.name} photograph`}
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-white/95">
                  <span>{product.category}</span>
                  <span className="rounded bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                    {product.supplyFormat}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#141517]">
                  {product.name}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-[#141517]/85">{product.tagline}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5f6368]">{product.description}</p>

                <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#e4e4e0] pt-4 sm:grid-cols-2">
                  {product.applications.map((app) => (
                    <div key={app} className="flex items-center gap-2 text-xs font-medium text-[#141517]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#C81018]" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href={buildProductWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#15803d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    WhatsApp Enquiry
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenQuote(product.name)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#141517] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#141517] transition-colors hover:bg-[#141517] hover:text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Quick Quote
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Photo Zoom Lightbox */}
      {zoomedProduct && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedProduct.name} detailed view`}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#141517] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedProduct(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141517] shadow-md transition-colors hover:bg-[#f5f5f3]"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedProduct.image}
              alt={zoomedProduct.imageAlt}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5 text-white">
              <div>
                <p className="font-mono-tech text-xs text-[#ef232c]">{zoomedProduct.gradationNote}</p>
                <h4 className="font-display text-2xl font-bold uppercase">{zoomedProduct.name}</h4>
              </div>
              <a
                href={buildProductWhatsAppUrl(zoomedProduct.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803d] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
