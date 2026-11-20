"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

import Link from 'next/link'
import { districts } from '@/lib/districts'

export function ServiceAreas() {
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

  const anadolu = sortByOrder(districts.filter(d => d.region === "Anadolu Yakası"), anadoluOrder);
  const avrupa = sortByOrder(districts.filter(d => d.region === "Avrupa Yakası"), avrupaOrder);
  const kocaeli = districts.filter(d => d.region === "Kocaeli");

  return (
    <section id="bolgeler" className="py-20 bg-muted/20 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-foreground">
              Hizmet <span className="text-primary">Bölgelerimiz</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-lg">
              Pendik ve Kartal başta olmak üzere İstanbul Anadolu Yakası, Avrupa Yakası ve Kocaeli (Gebze, Darıca, Çayırova) genelinde profesyonel parke ustası ve parke döşeme hizmeti sunuyoruz.
            </p>
            
            <div className="space-y-6 pt-4 max-h-[420px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">İstanbul Anadolu Yakası (Öncelikli Bölge)</h3>
                <div className="flex flex-wrap gap-2">
                  {anadolu.map((district, idx) => {
                    const isTop = district.slug === "pendik" || district.slug === "kartal";
                    return (
                      <Link
                        href={`/istanbul/${district.slug}`}
                        key={idx}
                        title={`${district.name} Parke Ustası`}
                        className={`flex items-center gap-1 text-sm px-3 py-1.5 rounded-full transition-colors border ${
                          isTop
                            ? "bg-primary/10 border-primary/50 text-primary font-semibold hover:bg-primary hover:text-primary-foreground"
                            : "bg-background border-border hover:border-primary hover:text-primary"
                        }`}
                      >
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{district.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">İstanbul Avrupa Yakası</h3>
                <div className="flex flex-wrap gap-2">
                  {avrupa.map((district, idx) => (
                    <Link
                      href={`/istanbul/${district.slug}`}
                      key={idx}
                      title={`${district.name} Parke Ustası`}
                      className="flex items-center gap-1 text-sm bg-background border border-border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{district.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Kocaeli & Çevresi</h3>
                <div className="flex flex-wrap gap-2">
                  {kocaeli.map((district, idx) => (
                    <Link
                      href={`/kocaeli/${district.slug}`}
                      key={idx}
                      title={`${district.name} Parke Ustası`}
                      className="flex items-center gap-1 text-sm bg-background border border-border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{district.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl glass border border-white/20 relative bg-muted flex items-center justify-center"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d192697.79327429115!2d29.04071375!3d40.9825555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac790b17ba8ad%3A0xd2d24ea0437a7ee2!2sAnadolu%20Yakas%C4%B1%2C%20%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
              title="Parke Ustam İstanbul ve Kocaeli Hizmet Bölgesi Haritası"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

