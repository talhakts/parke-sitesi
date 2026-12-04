"use client"

import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Phone, ArrowRight, ShieldCheck, Ruler, CheckCircle2, Calculator } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics'

interface HeroProps {
  title?: string;
  highlight?: string;
  subtitle?: string;
  description?: string;
  imageAlt?: string;
  customH1?: React.ReactNode;
}

const discoveryHighlights = [
  "1 Günde Temiz Teslim",
  "8–12 mm Genleşme Payı",
  "45° Gönye Süpürgelik",
] as const;

export function Hero({
  title = "İstanbul",
  highlight = "Parke Döşeme",
  subtitle = "ve Parke Ustası Hizmeti",
  description = "Pendik ve Kartal başta olmak üzere İstanbul Anadolu Yakası, Avrupa Yakası ve Gebze genelinde uzman parke ustası işçiliği ile laminat parke döşeme, süpürgelik montajı ve parke tamiri. Lazer metre ile yerinde ücretsiz keşif.",
  imageAlt = "İstanbul parke ustası profesyonel parke döşeme hizmeti",
  customH1
}: HeroProps) {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
    'Merhaba Parke Ustam, laminat parke döşeme ve süpürgelik işçiliği hakkında keşif ve teklif almak istiyorum.'
  )}`;

  return (
    <section className="relative min-h-[85svh] lg:min-h-[90vh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden">
      {/* Background Image with GPU Ambient Motion & Editorial Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="relative w-full h-full animate-ken-burns">
          <Image
            src="/images/hero-bg.webp"
            alt={imageAlt}
            width={1024}
            height={1024}
            priority
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-background via-background/90 to-background/35 dark:from-background dark:via-background/88 dark:to-background/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-background/45 via-transparent to-background/85"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/95 border border-primary/25 text-primary font-semibold text-xs sm:text-sm shadow-xs">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span>Profesyonel Parke &amp; Zemin İşçiliği</span>
            </div>

            {customH1 ? (
              customH1
            ) : (
              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.25rem] font-bold tracking-tight text-foreground leading-[1.08]">
                <span className="block">{title}</span>{" "}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  {highlight}
                </span>{" "}
                <span className="block">{subtitle}</span>
              </h1>
            )}

            <p className="text-base sm:text-lg text-foreground/80 max-w-xl leading-relaxed">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Button
                size="lg"
                className="rounded-full h-12 sm:h-13 px-7 text-base font-semibold gap-2 shadow-sm hover:bg-primary/95 active:scale-[0.99] transition-[background-color,transform] duration-200"
                asChild
                onClick={() => trackPhoneCall('hero')}
              >
                <a href={`tel:${siteConfig.phoneRaw}`}>
                  <Phone className="w-4 h-4" />
                  Hemen Ara
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-12 sm:h-13 px-7 text-base font-semibold gap-2 bg-card text-foreground border-border/90 hover:bg-secondary hover:border-primary/40 active:scale-[0.99] transition-[background-color,border-color,transform] duration-200"
                asChild
                onClick={() => trackWhatsAppClick('hero')}
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp Danışma
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>

              <a
                href="#hesaplama"
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-2 text-sm font-semibold text-foreground/85 hover:text-primary transition-colors group"
              >
                <Calculator className="w-4 h-4 text-primary shrink-0" />
                <span className="underline underline-offset-4 decoration-border group-hover:decoration-primary transition-colors">
                  Fiyat Hesapla
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right Content / Architectural Discovery Card */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="bg-card border border-border/80 p-8 rounded-3xl shadow-[0_20px_50px_-20px_rgba(20,20,19,0.18)] space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Ruler className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center rounded-full bg-secondary border border-border/80 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-primary">
                  Yerinde Ölçüm
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-2xl font-bold tracking-tight text-foreground">
                  Ücretsiz Lazer Keşif
                </p>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  Evinize veya iş yerinize gelip alanınızı lazer metreyle ölçüyor, zemin düzlüğünü inceliyor ve şeffaf işçilik teklifinizi hazırlıyoruz.
                </p>
              </div>

              <ul className="space-y-3 pt-5 border-t border-border/70">
                {discoveryHighlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className="w-full rounded-full h-12 text-base font-semibold gap-2 shadow-xs"
                asChild
              >
                <a href="#hesaplama">
                  Tahmini Fiyat Hesapla
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
