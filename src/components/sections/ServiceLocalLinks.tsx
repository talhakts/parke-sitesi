import React from 'react'
import Link from 'next/link'
import { MapPin, Layers, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { isDistrictIndexable } from '@/lib/districtData'

const SUPPORTED_BRANDS = [
  { name: 'AGT', note: '8–12 mm derzli / derzsiz seriler' },
  { name: 'Çamsan', note: 'Modern, Platin & Avangard seriler' },
  { name: 'Yıldız Entegre (Vario)', note: 'VarioClic AC4 / AC5 zeminler' },
  { name: 'Floorpan', note: 'Kastamonu Entegre kilit sistemleri' },
  { name: 'Peli Parquet', note: 'Konut & ofis sınıfı parkeler' },
  { name: 'SPC / LVT Markaları', note: '%100 suya dayanıklı vinil zeminler' },
]

const ANADOLU_LINKS = [
  { name: 'Anadolu Yakası Geneli', href: '/istanbul/anadolu-yakasi', featured: true },
  { name: 'Pendik', slug: 'pendik', href: '/istanbul/pendik', featured: true },
  { name: 'Kartal', slug: 'kartal', href: '/istanbul/kartal', featured: true },
  { name: 'Maltepe', slug: 'maltepe', href: '/istanbul/maltepe', featured: false },
  { name: 'Tuzla', slug: 'tuzla', href: '/istanbul/tuzla', featured: false },
  { name: 'Kadıköy', slug: 'kadikoy', href: '/istanbul/kadikoy', featured: false },
  { name: 'Ataşehir', slug: 'atasehir', href: '/istanbul/atasehir', featured: false },
  { name: 'Ümraniye', slug: 'umraniye', href: '/istanbul/umraniye', featured: false },
  { name: 'Üsküdar', slug: 'uskudar', href: '/istanbul/uskudar', featured: false },
  { name: 'Sancaktepe', slug: 'sancaktepe', href: '/istanbul/sancaktepe', featured: false },
  { name: 'Sultanbeyli', slug: 'sultanbeyli', href: '/istanbul/sultanbeyli', featured: false },
  { name: 'Çekmeköy', slug: 'cekmekoy', href: '/istanbul/cekmekoy', featured: false },
  { name: 'Beykoz', slug: 'beykoz', href: '/istanbul/beykoz', featured: false },
  { name: 'Gebze (Kocaeli)', slug: 'gebze', href: '/kocaeli/gebze', featured: false },
]

interface ServiceLocalLinksProps {
  serviceName: string;
}

export function ServiceLocalLinks({ serviceName }: ServiceLocalLinksProps) {
  const indexableLinks = ANADOLU_LINKS.filter(
    (loc) => !loc.slug || isDistrictIndexable(loc.slug)
  );

  return (
    <section className="py-12 lg:py-16 bg-muted/20 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
        {/* Uygulama Yapılan Markalar */}
        <div className="bg-card p-6 sm:p-8 rounded-3xl border border-border/80 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
              <Layers className="w-5 h-5 shrink-0" />
              <h2>Uygulama ve Montajını Yaptığımız Başlıca Markalar</h2>
            </div>
            <Link
              href="/parke-doseme-fiyatlari"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <span>Tahmini 150–250 TL/m² İşçilik Rehberi</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-sm text-foreground/75 leading-relaxed">
            Kendi temin ettiğiniz veya keşif sırasında birlikte seçilen yerli ve ithal tüm kilitli (AC3 / AC4 / AC5) zemin markalarının{' '}
            <strong>{serviceName}</strong> uygulamasını teknik dilatasyon ve şilte standartlarına uygun biçimde gerçekleştiriyoruz.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SUPPORTED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-background border border-border/70"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-sm text-foreground block">{brand.name}</span>
                  <span className="text-xs text-foreground/65">{brand.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anadolu Yakası & Çevresi Hizmet Bölgeleri */}
        <div className="bg-card p-6 sm:p-8 rounded-3xl border border-border/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
            <MapPin className="w-5 h-5 shrink-0" />
            <h2>{serviceName} — Öncelikli Hizmet Bölgelerimiz</h2>
          </div>
          <p className="text-sm text-foreground/75 leading-relaxed">
            Pendik ve Kartal merkezli mobil usta ekiplerimizle İstanbul Anadolu Yakası, Kocaeli (Gebze hattı) ve Avrupa Yakası ilçelerine yerinde ücretsiz keşif hizmeti sunuyoruz:
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {indexableLinks.map((loc) => (
              <Link
                key={loc.href}
                href={loc.href}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                  loc.featured
                    ? 'bg-primary/10 border-primary/40 text-primary font-semibold hover:bg-primary hover:text-primary-foreground'
                    : 'bg-background border-border/80 text-foreground/85 hover:border-primary hover:text-primary'
                }`}
              >
                {loc.name === 'Anadolu Yakası Geneli' ? 'Anadolu Yakası Parke Ustası' : `${loc.name} ${serviceName}`}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
