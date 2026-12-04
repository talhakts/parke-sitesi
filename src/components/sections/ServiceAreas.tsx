"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { MapPin, Phone, MessageCircle, Clock, Compass, Ruler, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { districts } from '@/lib/districts'
import { isDistrictIndexable } from '@/lib/districtData'
import { siteConfig } from '@/config/site.config'
import { trackPhoneCall, trackWhatsAppClick } from '@/lib/analytics'

type RegionTab = 'anadolu' | 'avrupa' | 'kocaeli'

export function ServiceAreas() {
  const [activeTab, setActiveTab] = useState<RegionTab>('anadolu')

  const anadoluOrder = [
    "pendik", "kartal", "maltepe", "tuzla", "kadikoy", "atasehir",
    "umraniye", "sancaktepe", "sultanbeyli", "cekmekoy", "uskudar", "beykoz", "sile", "adalar"
  ];
  const avrupaOrder = [
    "besiktas", "sisli", "bakirkoy", "sariyer", "basaksehir", "beylikduzu",
    "kucukcekmece", "bahcelievler", "avcilar", "fatih", "eyupsultan", "kagithane", "beyoglu", "zeytinburnu"
  ];

  const sortByOrder = (list: typeof districts, order: string[]) =>
    [...list].sort((a, b) => {
      const ia = order.indexOf(a.slug);
      const ib = order.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.name.localeCompare(b.name, "tr");
    });

  const indexableDistricts = districts.filter(d => isDistrictIndexable(d.slug));
  const anadolu = sortByOrder(indexableDistricts.filter(d => d.region === "Anadolu Yakası"), anadoluOrder);
  const avrupa = sortByOrder(indexableDistricts.filter(d => d.region === "Avrupa Yakası"), avrupaOrder);
  const kocaeli = indexableDistricts.filter(d => d.region === "Kocaeli");

  const tabs: { id: RegionTab; label: string; count: number }[] = [
    { id: 'anadolu', label: 'Anadolu Yakası', count: anadolu.length },
    { id: 'avrupa', label: 'Avrupa Yakası', count: avrupa.length },
    { id: 'kocaeli', label: 'Kocaeli & Gebze', count: kocaeli.length },
  ];

  const whatsappDirectText = encodeURIComponent(
    "Merhaba Parke Ustam, ücretsiz yerinde keşif ve fiyat teklifi hakkında bilgi almak istiyorum."
  );

  return (
    <section id="bolgeler" className="py-20 lg:py-24 bg-muted/30 border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Sol Sütun: Bölge Sekmeleri & Tüm İlçe Linkleri */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Hizmet Ağımız</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Hizmet <span className="text-primary">Bölgelerimiz</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/75 max-w-2xl leading-relaxed">
                Pendik ve Kartal başta olmak üzere İstanbul Anadolu Yakası, Avrupa Yakası ve Kocaeli (Gebze, Darıca, Çayırova) genelinde profesyonel parke ustası ve parke döşeme hizmeti sunuyoruz.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/istanbul/anadolu-yakasi"
                  className="text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  Anadolu Yakası Parke Ustası →
                </Link>
                <span className="text-foreground/30" aria-hidden="true">•</span>
                <Link
                  href="/istanbul"
                  className="text-xs sm:text-sm font-semibold text-foreground/75 hover:text-primary hover:underline underline-offset-4"
                >
                  Tüm İstanbul Hizmet Bölgeleri →
                </Link>
              </div>
            </div>

            {/* Segmented Regional Tab Selector */}
            <div
              role="tablist"
              aria-label="Hizmet Bölgeleri"
              className="flex flex-wrap sm:inline-flex gap-1.5 p-1.5 bg-card border border-border/80 rounded-2xl shadow-xs"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer flex-1 sm:flex-initial ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-xs'
                        : 'text-foreground/75 hover:text-foreground hover:bg-muted/60'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                        isActive
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-muted text-foreground/60'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bölge Panelleri — SEO için tüm linkler DOM'da tutulur, pasif sekmeler CSS hidden ile gizlenir */}
            <div className="bg-card border border-border/80 rounded-3xl p-5 sm:p-7 shadow-sm">
              <div
                role="tabpanel"
                id="panel-anadolu"
                aria-labelledby="tab-anadolu"
                className={activeTab === 'anadolu' ? 'flex flex-wrap gap-2.5' : 'hidden'}
              >
                {anadolu.map((district) => {
                  const isTop = district.slug === "pendik" || district.slug === "kartal";
                  return (
                    <Link
                      href={`/istanbul/${district.slug}`}
                      key={district.slug}
                      title={`${district.name} Parke Ustası`}
                      className={`group min-h-[44px] inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full transition-colors border ${
                        isTop
                          ? "bg-primary/15 border-primary text-foreground font-semibold hover:bg-primary hover:text-primary-foreground shadow-xs"
                          : "bg-background border-border/80 text-foreground/85 hover:border-primary hover:text-primary"
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                          isTop
                            ? "text-primary group-hover:text-primary-foreground"
                            : "text-primary/70 group-hover:text-primary"
                        }`}
                      />
                      <span>{district.name}</span>
                      {isTop && (
                        <span className="text-[11px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-primary/20 text-primary group-hover:bg-primary-foreground/20 group-hover:text-primary-foreground">
                          Merkez
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id="panel-avrupa"
                aria-labelledby="tab-avrupa"
                className={activeTab === 'avrupa' ? 'flex flex-wrap gap-2.5' : 'hidden'}
              >
                {avrupa.map((district) => (
                  <Link
                    href={`/istanbul/${district.slug}`}
                    key={district.slug}
                    title={`${district.name} Parke Ustası`}
                    className="group min-h-[44px] inline-flex items-center gap-1.5 text-sm bg-background border border-border/80 text-foreground/85 px-4 py-2 rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/70 group-hover:text-primary transition-colors" />
                    <span>{district.name}</span>
                  </Link>
                ))}
              </div>

              <div
                role="tabpanel"
                id="panel-kocaeli"
                aria-labelledby="tab-kocaeli"
                className={activeTab === 'kocaeli' ? 'flex flex-wrap gap-2.5' : 'hidden'}
              >
                {kocaeli.map((district) => (
                  <Link
                    href={`/kocaeli/${district.slug}`}
                    key={district.slug}
                    title={`${district.name} Parke Ustası`}
                    className="group min-h-[44px] inline-flex items-center gap-1.5 text-sm bg-background border border-border/80 text-foreground/85 px-4 py-2 rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/70 group-hover:text-primary transition-colors" />
                    <span>{district.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sağ Sütun: Bölgesel Servis ve Hızlı Keşif Kartı */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border/80 rounded-3xl p-7 sm:p-8 shadow-xl space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold">
                  <Ruler className="w-3.5 h-3.5 shrink-0" />
                  <span>Ücretsiz Lazerli Keşif & Yerinde Ölçüm</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  Bölgesel Servis ve Hızlı Keşif
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Lazer metre ile net metrekare tespiti, şap nemi kontrolü ve numune kartela sunumu ile şeffaf fiyatlandırma.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-muted/40 border border-border/70">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-foreground/55">
                      Öncelikli Merkez Noktalar
                    </p>
                    <p className="text-sm sm:text-base font-bold text-foreground">
                      Pendik &amp; Kartal Merkezli Hızlı Ekip
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-muted/40 border border-border/70">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-foreground/55">
                      Hizmet Kapsamı
                    </p>
                    <p className="text-sm sm:text-base font-bold text-foreground">
                      İstanbul (Anadolu &amp; Avrupa Yakası) + Gebze Hattı
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-muted/40 border border-border/70">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-foreground/55">
                      Çalışma Saatleri
                    </p>
                    <p className="text-sm sm:text-base font-bold text-foreground">
                      {siteConfig.workingHours}
                    </p>
                    <p className="text-xs text-foreground/65">
                      {siteConfig.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <Button
                  size="lg"
                  className="min-h-[48px] h-12 rounded-2xl font-semibold gap-2 shadow-sm"
                  asChild
                >
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    onClick={() => trackPhoneCall('service_areas')}
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Hemen Ara</span>
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="min-h-[48px] h-12 rounded-2xl font-semibold gap-2 border-border/80 hover:border-primary hover:bg-primary/5 hover:text-primary"
                  asChild
                >
                  <a
                    href={`https://wa.me/${siteConfig.whatsappRaw}?text=${whatsappDirectText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('service_areas')}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-primary" />
                    <span>WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
