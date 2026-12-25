/**
 * Single source of truth for SP MINERALS (primary brand) & KVR SUPPLIERS (delivery partner).
 */
export const BUSINESS_CONFIG = {
  whatsapp: {
    number: '919597753738',
    displayNumber: '+91 95977 53738',
    defaultGreeting:
      'Hello SP MINERALS, I would like to enquire about M Sand, P Sand, or crushed stone aggregates for my construction project.',
  },
  phone: {
    display: '+91 95977 53738',
    href: 'tel:+919597753738',
  },
  spMinerals: {
    name: 'SP MINERALS',
    role: 'Manufacturing & Processing Plant',
    shortRole: 'Manufacturing Plant',
    logoSrc: '/logos/sp-minerals.png',
    logoAlt: 'SP MINERALS logo',
    hours: 'Open 24 Hours · 7 Days a Week',
    phoneDisplay: '+91 95977 53738',
    phoneHref: 'tel:+919597753738',
    mapsUrl: 'https://maps.app.goo.gl/AodimKrKS4hAHTa58',
  },
  kvrSuppliers: {
    name: 'KVR SUPPLIERS',
    role: 'Supply & Delivery Partner',
    shortRole: 'Delivery Partner',
    logoSrc: '/logos/kvr-suppliers.jpg',
    logoAlt: 'KVR SUPPLIERS logo',
    mapsUrl: 'https://share.google/PZh2o7FSc1STKMQwr',
  },
  locations: [
    {
      id: 'nagari',
      badge: 'Location 01',
      title: 'Nagari, Andhra Pradesh',
      subtitle: 'Manufacturing Plant & Regional Supply',
      hours: 'Open 24 Hours · 7 Days a Week',
      phoneDisplay: '+91 95977 53738',
      phoneHref: 'tel:+919597753738',
      mapsUrl: 'https://maps.app.goo.gl/AodimKrKS4hAHTa58',
    },
    {
      id: 'utthukottai',
      badge: 'Location 02',
      title: 'Utthukottai, Tamil Nadu',
      subtitle: 'Operations & Cross-Border Supply Hub',
      hours: 'Open 24 Hours · 7 Days a Week',
      phoneDisplay: '+91 95977 53738',
      phoneHref: 'tel:+919597753738',
      mapsUrl: 'https://share.google/PZh2o7FSc1STKMQwr',
    },
  ],
  serviceArea:
    'Supplying construction projects across Nagari (Andhra Pradesh), Utthukottai (Tamil Nadu), and surrounding regions.',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Nagari,+Andhra+Pradesh+India&t=&z=12&ie=UTF8&iwloc=&output=embed',
  primaryMapsUrl: 'https://maps.app.goo.gl/AodimKrKS4hAHTa58',
} as const

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || BUSINESS_CONFIG.whatsapp.defaultGreeting)
  return `https://wa.me/${BUSINESS_CONFIG.whatsapp.number}?text=${text}`
}

export function buildProductWhatsAppUrl(
  productName: string,
  details?: { quantity?: string; location?: string; name?: string; phone?: string },
): string {
  const lines = [
    'Hello SP MINERALS,',
    `I would like a quote for *${productName}*.`,
  ]
  if (details?.quantity) lines.push(`Quantity / Loads: ${details.quantity}`)
  if (details?.location) lines.push(`Delivery Location: ${details.location}`)
  if (details?.name) lines.push(`Name: ${details.name}`)
  if (details?.phone) lines.push(`Phone: ${details.phone}`)
  lines.push('Please share pricing and delivery availability.')
  return buildWhatsAppUrl(lines.join('\n'))
}
