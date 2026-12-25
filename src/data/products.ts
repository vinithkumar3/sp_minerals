export interface ProductItem {
  id: string
  code: string
  name: string
  category: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  applications: string[]
  gradationNote: string
  supplyFormat: string
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'm-sand',
    code: 'PRD-01',
    name: 'M Sand',
    category: 'Manufactured Sand',
    tagline: 'Consistent crushed granite sand engineered for high-strength concrete.',
    description:
      'Precision-crushed and graded at the SP MINERALS plant for uniform cubical particle shape, minimal silt, and dependable compressive strength across structural concrete work.',
    image: '/images/m-sand.jpg',
    imageAlt: 'M Sand manufactured crushed granite sand stockpile',
    applications: [
      'RCC slabs, beams & columns',
      'Ready-mix concrete (RMC)',
      'Block & brick masonry',
      'Foundations & footings',
    ],
    gradationNote: 'Well-graded 0 – 4.75 mm',
    supplyFormat: 'Tipper Loads & Bulk Tonnage',
  },
  {
    id: 'p-sand',
    code: 'PRD-02',
    name: 'P Sand',
    category: 'Plastering Sand',
    tagline: 'Ultra-fine washed sand for smooth, crack-resistant wall finishes.',
    description:
      'Finely screened and processed at SP MINERALS for velvety workability and low water demand, giving masons cleaner adhesion and even interior and exterior plastering.',
    image: '/images/p-sand.jpg',
    imageAlt: 'P Sand fine graded plastering sand mound',
    applications: [
      'Interior wall plastering',
      'Exterior facade rendering',
      'Ceiling finishing coats',
      'Tile bedding & mortar',
    ],
    gradationNote: 'Fine-graded 0 – 2.36 mm',
    supplyFormat: 'Tipper Loads & Bulk Tonnage',
  },
  {
    id: 'agg-20mm',
    code: 'PRD-03',
    name: '20 MM Aggregates',
    category: 'Coarse Crushed Stone',
    tagline: 'Clean angular blue-metal jelly for core structural concrete.',
    description:
      'Crushed from hard granite rock and multi-stage screened at SP MINERALS to deliver sharp interlocking faces and clean, dust-controlled concrete performance.',
    image: '/images/agg-20mm.jpg',
    imageAlt: '20 MM angular crushed stone granite aggregates',
    applications: [
      'Structural RCC concrete',
      'Pavements & driveways',
      'Precast concrete elements',
      'Highway surface layers',
    ],
    gradationNote: 'Nominal size 20 mm',
    supplyFormat: 'Tipper Loads & Bulk Tonnage',
  },
  {
    id: 'agg-40mm',
    code: 'PRD-04',
    name: '40 MM Aggregates',
    category: 'Heavy Crushed Stone',
    tagline: 'High-load coarse stone for foundations, drainage, and base layers.',
    description:
      'Heavy angular granite aggregate produced at SP MINERALS for superior load distribution, compaction stability, and long-term drainage across major civil projects.',
    image: '/images/agg-40mm.jpg',
    imageAlt: '40 MM heavy coarse crushed granite stone aggregates',
    applications: [
      'Heavy building foundations',
      'Road sub-base & WMM prep',
      'French drains & soak pits',
      'Retaining wall backfilling',
    ],
    gradationNote: 'Nominal size 40 mm',
    supplyFormat: 'Tipper Loads & Bulk Tonnage',
  },
]
