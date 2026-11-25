import React from 'react'
import Link from 'next/link'
import { Phone, MapPin, Mail, Clock, ShieldCheck } from 'lucide-react'
import { siteConfig } from '@/config/site.config'

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#141413] text-[#FAF8F5] py-14 lg:py-20 pb-28 md:pb-16 border-t-2 border-primary/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight text-[#FAF8F5]">
              Parke<span className="text-primary">Ustam</span>
            </h3>
            <p className="text-[#FAF8F5]/75 text-sm leading-relaxed">
              Uzman usta kadromuzla İstanbul (Anadolu & Avrupa Yakası) ve Kocaeli (Gebze) bölgelerinde profesyonel laminat parke döşeme, süpürgelik montajı ve zemin çözümleri sunuyoruz.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#FAF8F5]/70">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.claims.warrantyPeriod}</span>
            </div>
          </div>

          {/* Hızlı Linkler */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Hizmetlerimiz
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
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
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              İletişim & Keşif
            </h4>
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
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#FAF8F5]">
              Çalışma Saatleri
            </h4>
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]/90 mb-3">
              Öncelikli Hizmet Bölgelerimiz (Anadolu Yakası & Gebze)
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF8F5]/75">
              <Link href="/istanbul/anadolu-yakasi" className="hover:text-primary transition-colors font-semibold text-primary">Anadolu Yakası Geneli</Link>
              <Link href="/istanbul/pendik" className="hover:text-primary transition-colors font-semibold text-[#FAF8F5]">Pendik Parke Ustası</Link>
              <Link href="/istanbul/kartal" className="hover:text-primary transition-colors font-semibold text-[#FAF8F5]">Kartal Parke Ustası</Link>
              <Link href="/istanbul/maltepe" className="hover:text-primary transition-colors">Maltepe Parke Ustası</Link>
              <Link href="/istanbul/tuzla" className="hover:text-primary transition-colors">Tuzla Parke Ustası</Link>
              <Link href="/istanbul/kadikoy" className="hover:text-primary transition-colors">Kadıköy Parke Ustası</Link>
              <Link href="/istanbul/atasehir" className="hover:text-primary transition-colors">Ataşehir Parke Ustası</Link>
              <Link href="/istanbul/umraniye" className="hover:text-primary transition-colors">Ümraniye Parke Ustası</Link>
              <Link href="/istanbul/sancaktepe" className="hover:text-primary transition-colors">Sancaktepe Parke Ustası</Link>
              <Link href="/istanbul/sultanbeyli" className="hover:text-primary transition-colors">Sultanbeyli Parke Ustası</Link>
              <Link href="/istanbul/cekmekoy" className="hover:text-primary transition-colors">Çekmeköy Parke Ustası</Link>
              <Link href="/istanbul/uskudar" className="hover:text-primary transition-colors">Üsküdar Parke Ustası</Link>
              <Link href="/istanbul/beykoz" className="hover:text-primary transition-colors">Beykoz Parke Ustası</Link>
              <Link href="/kocaeli/gebze" className="hover:text-primary transition-colors">Gebze Parke Ustası</Link>
              <Link href="/kocaeli/darica" className="hover:text-primary transition-colors">Darıca Parke Ustası</Link>
              <Link href="/kocaeli/cayirova" className="hover:text-primary transition-colors">Çayırova Parke Ustası</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5]/90 mb-3">
              İstanbul Avrupa Yakası Hizmet Bölgeleri
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF8F5]/75">
              <Link href="/istanbul/besiktas" className="hover:text-primary transition-colors">Beşiktaş Parke Ustası</Link>
              <Link href="/istanbul/sisli" className="hover:text-primary transition-colors">Şişli Parke Ustası</Link>
              <Link href="/istanbul/bakirkoy" className="hover:text-primary transition-colors">Bakırköy Parke Ustası</Link>
              <Link href="/istanbul/sariyer" className="hover:text-primary transition-colors">Sarıyer Parke Ustası</Link>
              <Link href="/istanbul/basaksehir" className="hover:text-primary transition-colors">Başakşehir Parke Ustası</Link>
              <Link href="/istanbul/beylikduzu" className="hover:text-primary transition-colors">Beylikdüzü Parke Ustası</Link>
              <Link href="/istanbul/kucukcekmece" className="hover:text-primary transition-colors">Küçükçekmece Parke Ustası</Link>
              <Link href="/istanbul/bahcelievler" className="hover:text-primary transition-colors">Bahçelievler Parke Ustası</Link>
              <Link href="/istanbul/avcilar" className="hover:text-primary transition-colors">Avcılar Parke Ustası</Link>
              <Link href="/istanbul/eyupsultan" className="hover:text-primary transition-colors">Eyüpsultan Parke Ustası</Link>
              <Link href="/istanbul/fatih" className="hover:text-primary transition-colors">Fatih Parke Ustası</Link>
              <Link href="/istanbul/kagithane" className="hover:text-primary transition-colors">Kâğıthane Parke Ustası</Link>
            </div>
          </div>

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
