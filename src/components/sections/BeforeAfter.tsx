"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { galleryConfig } from '@/data/gallery'
import { MoveHorizontal, Sparkles } from 'lucide-react'

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50)

  // Gerçek fotoğraflar gelene kadar bileşen tamamen gizli kalır
  if (!galleryConfig.hasRealBeforeAfter) {
    return null;
  }

  const { beforeAfter } = galleryConfig;

  return (
    <section className="py-20 lg:py-24 bg-background relative overflow-hidden border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/80 text-primary text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dönüşüm Örneği</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Önce / Sonra <span className="text-primary">Uygulama Sonucu</span>
          </h2>
          <p className="text-sm sm:text-base text-foreground/70 max-w-xl mx-auto leading-relaxed">
            {beforeAfter.description}
          </p>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden bg-card border border-border shadow-xl select-none">
          {/* Sonra Görseli (Altta - Tam Genişlik) */}
          <Image
            src={beforeAfter.afterSrc}
            alt={beforeAfter.afterAlt}
            width={1024}
            height={1024}
            loading="lazy"
            className="w-full h-full object-cover"
            sizes="(max-width: 1024px) 100vw, 960px"
          />
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md z-20 pointer-events-none">
            Sonra
          </div>

          {/* Önce Görseli (Üstte - Tam Genişlik, clipPath ile responsive kırpma) */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src={beforeAfter.beforeSrc}
              alt={beforeAfter.beforeAlt}
              width={1024}
              height={1024}
              loading="lazy"
              className="w-full h-full object-cover"
              sizes="(max-width: 1024px) 100vw, 960px"
            />
            <div className="absolute top-4 left-4 bg-card border border-border/80 text-foreground text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md">
              Önce
            </div>
          </div>

          {/* Sürgü Çizgisi ve Tutamaç */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-30 pointer-events-none flex items-center justify-center"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-11 h-11 rounded-full bg-card text-foreground shadow-lg flex items-center justify-center border-2 border-primary">
              <MoveHorizontal className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* Range Input Overlay */}
          <input
            type="range"
            min={0}
            max={100}
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40 m-0"
            aria-label="Önce ve sonra karşılaştırma sürgüsü"
          />
        </div>
      </div>
    </section>
  )
}
