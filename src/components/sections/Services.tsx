import React from 'react'
import Link from 'next/link'
import {
  Hammer,
  Layers,
  LayoutGrid,
  Ruler,
  Trash2,
  Briefcase,
  Home,
  Store,
  ArrowUpRight,
} from 'lucide-react'

const services = [
  {
    title: "Laminat Parke Döşeme",
    description: "Hızlı, pratik ve ekonomik derzli/derzsiz laminat parke döşeme çözümleri.",
    icon: Layers,
    href: "/hizmetler/laminat-parke-doseme",
  },
  {
    title: "Süpürgelik Montajı",
    description: "Mekana uygun lake, ahşap veya MDF süpürgeliklerde 45° gönye kesim işçiliği.",
    icon: Ruler,
    href: "/hizmetler/supurgelik-montaji",
  },
  {
    title: "Parke Tamiri ve Bakımı",
    description: "Kabaran, şişen, su hasarı görmüş veya ses yapan parkelerin lokal onarımı.",
    icon: Hammer,
    href: "/hizmetler/parke-tamiri",
  },
  {
    title: "2026 İşçilik Fiyatları",
    description: "Şeffaf metrekare maliyetleri ve canlı fiyat hesaplama rehberi.",
    icon: LayoutGrid,
    href: "/parke-doseme-fiyatlari",
  },
  {
    title: "Eski Parke Sökümü",
    description: "Zemine zarar vermeden mevcut parkelerin sökülmesi, harç temizliği ve moloz çuvallama.",
    icon: Trash2,
    href: "/hizmetler/eski-parke-sokumu",
  },
  {
    title: "Ofis & Ticari Zemin",
    description: "Çalışma alanlarına özel AC5 yoğun trafik ve tekerlekli sandalye dayanımlı zeminler.",
    icon: Briefcase,
    href: "/hizmetler/ofis-ticari-zemin",
  },
  {
    title: "Yerden Isıtmalı Parke",
    description: "Yerden ısıtma uyumlu düşük termal dirençli zeminler ve delikli şilte montajı.",
    icon: Home,
    href: "/hizmetler/yerden-isitmali-zemin-parke",
  },
  {
    title: "PVC & SPC Suya Dayanıklı",
    description: "Mutfak ve ıslak hacimlere özel %100 suya dayanıklı mineral çekirdekli vinil zeminler.",
    icon: Store,
    href: "/hizmetler/pvc-lvt-spc-zemin",
  }
] as const

export function Services() {
  return (
    <section id="hizmetler" className="py-20 lg:py-24 bg-background relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border/80 text-xs font-semibold uppercase tracking-wider text-primary">
            Zemin Çözümleri
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Profesyonel <span className="text-primary">Hizmetlerimiz</span>
          </h2>
          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
            Yaşam alanlarınıza değer katacak, estetik ve dayanıklı zemin kaplama çözümleri sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service, index) => {
            const indexLabel = String(index + 1).padStart(2, '0')
            return (
              <Link
                key={service.href}
                href={service.href}
                className="group relative flex flex-col justify-between rounded-2xl bg-card border border-border/80 p-6 overflow-hidden transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/45 hover:shadow-[0_14px_34px_-16px_rgba(20,20,19,0.16)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-primary scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-secondary border border-border/70 text-primary flex items-center justify-center transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold tracking-widest text-foreground/45 group-hover:text-primary transition-colors duration-200">
                      {indexLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-foreground mb-2.5 group-hover:text-primary transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground/75 group-hover:text-primary transition-colors duration-200">
                  <span>Detaylı İncele</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
