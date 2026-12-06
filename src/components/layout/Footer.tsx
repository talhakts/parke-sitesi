import React from 'react'
import Link from 'next/link'
import { Phone, MapPin, Mail, Clock, ShieldCheck } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { isDistrictIndexable } from '@/lib/districtData'

const ANADOLU_FOOTER_DISTRICTS = [
  { name: 'Pendik', slug: 'pendik', region: 'istanbul', featured: true },
  { name: 'Kartal', slug: 'kartal', region: 'istanbul', featured: true },
  { name: 'Maltepe', slug: 'maltepe', region: 'istanbul' },
  { name: 'Tuzla', slug: 'tuzla', region: 'istanbul' },
  { name: 'Kadıköy', slug: 'kadikoy', region: 'istanbul' },
  { name: 'Ataşehir', slug: 'atasehir', region: 'istanbul' },
  { name: 'Ümraniye', slug: 'umraniye', region: 'istanbul' },
  { name: 'Sancaktepe', slug: 'sancaktepe', region: 'istanbul' },
  { name: 'Sultanbeyli', slug: 'sultanbeyli', region: 'istanbul' },
  { name: 'Çekmeköy', slug: 'cekmekoy', region: 'istanbul' },
  { name: 'Üsküdar', slug: 'uskudar', region: 'istanbul' },
  { name: 'Beykoz', slug: 'beykoz', region: 'istanbul' },
  { name: 'Gebze', slug: 'gebze', region: 'kocaeli' },
  { name: 'Darıca', slug: 'darica', region: 'kocaeli' },
  { name: 'Çayırova', slug: 'cayirova', region: 'kocaeli' },
]

const AVRUPA_FOOTER_DISTRICTS = [
  { name: 'Beşiktaş', slug: 'besiktas' },
  { name: 'Şişli', slug: 'sisli' },
  { name: 'Bakırköy', slug: 'bakirkoy' },
  { name: 'Sarıyer', slug: 'sariyer' },
  { name: 'Başakşehir', slug: 'basaksehir' },
  { name: 'Beylikdüzü', slug: 'beylikduzu' },
  { name: 'Küçükçekmece', slug: 'kucukcekmece' },
  { name: 'Bahçelievler', slug: 'bahcelievler' },
  { name: 'Avcılar', slug: 'avcilar' },
  { name: 'Eyüpsultan', slug: 'eyupsultan' },
  { name: 'Fatih', slug: 'fatih' },
  { name: 'Kâğıthane', slug: 'kagithane' },
]

export function Footer() {
  const currentYear = new Date().getFullYear();
  const indexableAnadolu = ANADOLU_FOOTER_DISTRICTS.filter((d) => isDistrictIndexable(d.slug));
  const indexableAvrupa = AVRUPA_FOOTER_DISTRICTS.filter((d) => isDistrictIndexable(d.slug));

  return (
    <footer className="bg-[#141413] text-[#FAF8F5] py-14 lg:py-20 pb-28 md:pb-16 border-t-2 border-primary/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block text-2xl font-bold tracking-tight text-[#FAF8F5]">
              Parke<span className="text-primary">Ustam</span>
            </Link>
            <p className="text-[#FAF8F5]/75 text-sm leading-relaxed">
              Uzman usta kadromuzla İstanbul (Anadolu & Avrupa Yakası) ve Kocaeli (Gebze) bölgelerinde profesyonel laminat parke döşeme, süpürgelik montajı ve zemin çözümleri sunuyoruz.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#FAF8F5]/70">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.claims.warrantyPeriod}</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-[#FAF8F5]/75">
              <Link href="/hakkimizda" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Hakkımızda</Link>
              <span aria-hidden="true">•</span>
              <Link href="/iletisim" className="hover:text-primary transition-colors underline-offset-4 hover:underline">İletişim & Keşif</Link>
              <span aria-hidden="true">•</span>
              <Link href="/istanbul" className="hover:text-primary transition-colors underline-offset-4 hover:underline">İstanbul Bölgeleri</Link>
              <span aria-hidden="true">•</span>
              <Link href="/kocaeli" className="hover:text-primary transition-colors underline-offset-4 hover:underline">Kocaeli Bölgeleri</Link>
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Hizmetlerimiz
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
              <li><Link href="/hizmetler" className="hover:text-primary transition-colors font-medium text-[#FAF8F5]">Tüm Hizmetlerimiz</Link></li>
              <li><Link href="/hizmetler/laminat-parke-doseme" className="hover:text-primary transition-colors">Laminat Parke Döşeme</Link></li>
              <li><Link href="/hizmetler/supurgelik-montaji" className="hover:text-primary transition-colors">Süpürgelik Montajı</Link></li>
              <li><Link href="/hizmetler/parke-tamiri" className="hover:text-primary transition-colors">Parke Tamiri ve Bakımı</Link></li>
              <li><Link href="/hizmetler/eski-parke-sokumu" className="hover:text-primary transition-colors">Eski Parke Sökümü</Link></li>
              <li><Link href="/hizmetler/pvc-lvt-spc-zemin" className="hover:text-primary transition-colors">PVC, LVT & SPC Zemin</Link></li>
              <li><Link href="/hizmetler/yerden-isitmali-zemin-parke" className="hover:text-primary transition-colors">Yerden Isıtmalı Parke</Link></li>
              <li><Link href="/hizmetler/ofis-ticari-zemin" className="hover:text-primary transition-colors">Ofis & Ticari Zemin</Link></li>
              <li><Link href="/hizmetler/masif-parke-ve-sistre-cila" className="hover:text-primary transition-colors">Masif Parke & Sistre Cila</Link></li>
              <li><Link href="/parke-doseme-fiyatlari" className="hover:text-primary transition-colors">2026 İşçilik Fiyatları</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Zemin Rehberi ve Blog</Link></li>
            </ul>
          </div>

          {/* İletişim */}
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              İletişim & Keşif
            </p>
            <ul className="space-y-3 text-sm text-[#FAF8F5]/75">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{siteConfig.serviceAreas.primary}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary transition-colors font-medium text-[#FAF8F5]">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Çalışma Saatleri */}
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Çalışma Saatleri
            </p>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/75">
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span>{siteConfig.workingHours}</span>
              </li>
            </ul>
            <p className="text-xs text-[#FAF8F5]/70 leading-relaxed pt-1">
              {siteConfig.responseTime}
            </p>
          </div>
        </div>

        {/* Öncelikli İlçeler */}
        <div className="mt-12 pt-8 border-t border-[#FAF8F5]/10 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]/90 mb-3">
              Öncelikli Hizmet Bölgelerimiz (Anadolu Yakası & Gebze)
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF8F5]/75">
              <Link href="/istanbul" className="hover:text-primary transition-colors font-semibold text-[#FAF8F5]">İstanbul Geneli</Link>
              <Link href="/istanbul/anadolu-yakasi" className="hover:text-primary transition-colors font-semibold text-primary">Anadolu Yakası Geneli</Link>
              <Link href="/kocaeli" className="hover:text-primary transition-colors font-semibold text-[#FAF8F5]">Kocaeli Geneli</Link>
              {indexableAnadolu.map((d) => (
                <Link
                  key={d.slug}
                  href={`/${d.region}/${d.slug}`}
                  className={`hover:text-primary transition-colors ${d.featured ? 'font-semibold text-[#FAF8F5]' : ''}`}
                >
                  {d.name} Parke Ustası
                </Link>
              ))}
            </div>
          </div>

          {indexableAvrupa.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]/90 mb-3">
                İstanbul Avrupa Yakası Hizmet Bölgeleri
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF8F5]/75">
                {indexableAvrupa.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/istanbul/${d.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {d.name} Parke Ustası
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Yasal & KVKK Linkleri ve Telif */}
          <div className="pt-6 border-t border-[#FAF8F5]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/70">
            <p>&copy; {currentYear} {siteConfig.name}. Tüm hakları saklıdır.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/aydinlatma-metni" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                KVKK Aydınlatma Metni
              </Link>
              <span aria-hidden="true">•</span>
              <Link href="/gizlilik-politikasi" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Gizlilik ve Çerez Politikası
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
