import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../config/business'

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SP MINERALS on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#15803d] px-4 py-3.5 text-white shadow-[0_12px_30px_rgba(21,128,61,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
        WhatsApp · SP MINERALS
      </span>
    </a>
  )
}
