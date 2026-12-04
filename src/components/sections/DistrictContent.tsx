"use client"

import React from 'react'
import Link from 'next/link'
import { MapPin, CheckCircle, HelpCircle, ArrowRight, Home, Wrench, Shield, Layers, CircleDollarSign } from 'lucide-react'
import { DistrictInfo, isDistrictIndexable } from '@/lib/districtData'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface DistrictContentProps {
  district: DistrictInfo;
}

const quickServiceLinks = [
  { href: "/hizmetler/laminat-parke-doseme", label: "Laminat Parke Döşeme" },
  { href: "/hizmetler/supurgelik-montaji", label: "Süpürgelik Montajı" },
  { href: "/hizmetler/parke-tamiri", label: "Parke Tamiri" },
  { href: "/hizmetler/eski-parke-sokumu", label: "Eski Parke Sökümü" },
  { href: "/hizmetler/pvc-lvt-spc-zemin", label: "SPC & LVT Zemin" },
  { href: "/parke-doseme-fiyatlari", label: "Fiyat Rehberi" },
];

export function DistrictContent({ district }: DistrictContentProps) {
  const indexableNeighbors = (district.neighbors ?? []).filter(
    (neighbor) => neighbor.slug === "anadolu-yakasi" || isDistrictIndexable(neighbor.slug)
  );

  return (
    <section className="py-16 lg:py-20 bg-muted/25 border-y border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-16">

        {/* 1. İlçe Özel Giriş Bölümü */}
        <div className="bg-card p-6 sm:p-8 md:p-10 rounded-3xl border border-border/80 shadow-sm">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold">
              <Home className="w-4 h-4 shrink-0" />
              <span>{district.name} Bölgesel Zemin ve Parke Uzmanlığı</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              {district.name} Parke Döşeme ve Zemin Uygulama Hizmetleri
            </h2>

            <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
              {district.intro}
            </p>

            {district.housingNotes && (
              <div className="p-4 sm:p-5 rounded-2xl bg-muted/40 border border-border/80 border-l-4 border-l-primary space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {district.name} Konut Tipi ve Bölgesel Zemin Notu
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {district.housingNotes}
                </p>
              </div>
            )}

            {/* Hizmet ve Ana Sayfa Hızlı Bağlantıları */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-sm">
              <span className="inline-flex items-center gap-1.5 text-foreground/70 font-medium mr-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>Hizmet Detayları:</span>
              </span>
              {quickServiceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="min-h-[38px] inline-flex items-center px-3 py-1.5 rounded-xl bg-muted/50 border border-border/70 text-xs sm:text-sm font-medium text-foreground/85 hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 2. İlçeye Özel Hizmet Detayları (Eğer Varsa) */}
        {district.servicesDetail && district.servicesDetail.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                <span>Uygulama Alanlarımız</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {district.name} İçin Sunduğumuz <span className="text-primary">Uzman Hizmetler</span>
              </h3>
              <p className="text-foreground/70">
                {district.name} bölgesinde ihtiyacınıza uygun kaliteli malzeme ve titiz usta işçiliğiyle sunduğumuz çözümler.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {district.servicesDetail.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-card p-6 sm:p-7 rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors space-y-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                      <Layers className="w-5 h-5" />
                    </div>
                    {service.link && (
                      <Link
                        href={service.link}
                        className="min-h-[36px] text-xs font-semibold text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
                      >
                        <span>Detayları İncele</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                  <h4 className="text-xl font-bold tracking-tight text-foreground">
                    {service.title}
                  </h4>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Profesyonel Montaj ve İşçilik Süreci */}
        {district.processSteps && district.processSteps.length > 0 && (
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>Standartlarımız</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {district.name} Parke Döşeme <span className="text-primary">Uygulama Aşamaları</span>
              </h3>
              <p className="text-foreground/70">
                Uzun ömürlü ve kabarma yapmayan bir zemin için adım adım teknik standartlarımız.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {district.processSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors space-y-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary font-mono font-bold text-sm inline-flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground/50">
                      Adım {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                    {step.title.replace(/^\d+\.\s*/, '')}
                  </h4>
                  <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Neden [İlçe] İçin Bizi Tercih Etmelisiniz? */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Neden <span className="text-primary">{district.name}</span> İçin Parke Ustam?
            </h3>
            <p className="text-foreground/70">
              {district.name} genelinde sunduğumuz profesyonel ve özenli zemin işçiliğinin avantajları.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {district.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors space-y-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold tracking-tight text-foreground">
                  {idx === 0 ? "Hızlı ve Yerinde Keşif" : idx === 1 ? "Bölgeye Özel Malzeme" : "Kusursuz İşçilik"}
                </h4>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Fiyat Belirleme Faktörleri Şeffaflık Kutusu */}
        {district.priceFactors && district.priceFactors.length > 0 && (
          <div className="bg-card p-6 sm:p-8 rounded-3xl border border-border/80 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <CircleDollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-foreground tracking-tight">
                {district.name} Parke Döşeme Fiyatlarını Belirleyen Temel Unsurlar
              </h3>
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed">
              Zemin kaplama ve işçilik maliyetleri her projenin teknik gereksinimlerine göre şekillenir. Şeffaf fiyat politikamız gereği maliyeti etkileyen ana kalemler:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-sm text-foreground/85">
              {district.priceFactors.map((factor, idx) => (
                <li key={idx} className="flex items-start gap-2.5 bg-muted/40 p-4 rounded-xl border border-border/70">
                  <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="text-xs text-foreground/65">
                * Kesin işçilik bedeli, mekanınızda yapılacak ücretsiz keşif ve lazerli ölçümün ardından netleşir.
              </span>
              <ButtonLink href="/parke-doseme-fiyatlari">
                2026 İşçilik Fiyat Rehberini İnceleyin
              </ButtonLink>
            </div>
          </div>
        )}

        {/* 6. Hizmet Verilen Mahalleler (Varsa) */}
        {district.neighborhoods && district.neighborhoods.length > 0 && (
          <div className="bg-card p-6 sm:p-8 rounded-2xl border border-border/80 shadow-xs space-y-4">
            <h3 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>{district.name} Genelinde Hizmet Verdiğimiz Mahalleler</span>
            </h3>
            <p className="text-sm text-foreground/75">
              {district.name} ilçesindeki mahallelerde randevulu yerinde ücretsiz keşif ve planlı montaj hizmeti sunuyoruz:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {district.neighborhoods.map((n, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-muted/50 border border-border/80 text-foreground/85"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 7. Komşu İlçelere Doğal İç Linkler */}
        {indexableNeighbors.length > 0 && (
          <div className="bg-card p-6 sm:p-8 rounded-2xl border border-border/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <MapPin className="w-5 h-5 shrink-0" />
              <h3 className="text-foreground tracking-tight">
                {district.name} ve Çevresinde Hizmet Verdiğimiz Komşu İlçeler
              </h3>
            </div>

            <p className="text-sm text-foreground/75 leading-relaxed">
              {district.name} parke ustası kadromuz ilçe genelindeki tüm mahallelerde aktif olarak çalışmaktadır. Ayrıca {district.name}&apos;e komşu bölgelerdeki projeleriniz için de ücretsiz keşif ve profesyonel parke montajı hizmeti veriyoruz:
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {indexableNeighbors.map((neighbor) => {
                const neighborRegion = neighbor.region === "kocaeli" ? "Kocaeli" : "İstanbul";
                const href = `/${neighbor.region}/${neighbor.slug}`;
                return (
                  <Link
                    key={`${neighbor.region}-${neighbor.slug}`}
                    href={href}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-muted/40 border border-border/80 hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors shadow-xs"
                  >
                    <span>{neighbor.name} Parke Ustası | {neighborRegion} Parke Döşeme</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* 8. İlçeye Özel SSS Bölümü ve Schema */}
        {district.faqs && district.faqs.length > 0 && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Merak Edilenler</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {district.name} Parke Döşeme Hakkında Sık Sorulan Sorular
              </h3>
            </div>

            <Accordion defaultValue={["district-faq-0"]} className="w-full space-y-3.5">
              {district.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`district-faq-${index}`}
                  className="bg-card px-5 sm:px-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/40 transition-colors"
                >
                  <AccordionTrigger className="py-4 sm:py-5 min-h-[52px] text-left font-semibold text-foreground hover:no-underline hover:text-primary transition-colors gap-4">
                    <span className="flex items-center gap-3.5 text-left">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground/75 text-sm sm:text-base leading-relaxed pb-5 sm:pl-12">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* İlçe FAQ Schema */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  "mainEntity": district.faqs.map((faq) => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": faq.answer
                    }
                  }))
                })
              }}
            />
          </div>
        )}

      </div>
    </section>
  )
}

function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs"
    >
      <span>{children}</span>
      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
    </Link>
  );
}
