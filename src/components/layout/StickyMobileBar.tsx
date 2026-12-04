"use client"

import React from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics'

export function StickyMobileBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
    'Merhaba Parke Ustam, parke döşeme hizmeti ve ücretsiz keşif hakkında bilgi almak istiyorum.'
  )}`;

  return (
    <>
      {/* Mobil Alt Sabit Dönüşüm Çubuğu */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-md rounded-2xl bg-[#141413] text-white p-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] border border-white/10 flex items-center gap-1.5">
          {/* Hemen Ara Butonu */}
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            onClick={() => trackPhoneCall('sticky_bar')}
            className="flex-1 flex items-center justify-center gap-2 h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/95 active:scale-[0.98] transition-[background-color,transform] duration-150"
            aria-label="Telefon ile Ustayla Görüş"
          >
            <Phone className="w-4 h-4" />
            <span>Hemen Ara</span>
          </a>

          {/* WhatsApp Butonu */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('sticky_bar')}
            className="flex-1 flex items-center justify-center gap-2 h-12 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20ba59] active:scale-[0.98] transition-[background-color,transform] duration-150"
            aria-label="WhatsApp ile Teklif İste"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Masaüstü Sağ Alt Sabit WhatsApp Butonu */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('desktop_floating')}
        aria-label="WhatsApp üzerinden hızlı fiyat teklifi alın"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 h-13 px-5 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-[0_12px_32px_-6px_rgba(37,211,102,0.55)] border border-white/20 hover:bg-[#20ba59] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 fill-white shrink-0" />
        <span>WhatsApp Teklif</span>
      </a>
    </>
  )
}
