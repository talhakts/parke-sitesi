"use client"

import React from 'react'
import { MessageSquareQuote, CheckCircle2, Star } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import { reviews } from '@/data/reviews'
import { Reveal } from '@/components/ui/Reveal'

interface TestimonialsProps {
  districtName?: string;
}

export function Testimonials({ districtName }: TestimonialsProps) {
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true })

  // Eğer gerçek veri eklenmemişse bölümü gizle (Anti-fake review kuralı)
  if (!reviews || reviews.length === 0) {
    return null;
  }

  // İlçeye özel filtreleme veya genel yorumlar
  const filteredReviews = districtName
    ? reviews.filter(r => r.district.toLowerCase() === districtName.toLowerCase())
    : reviews;

  const displayReviews = filteredReviews.length > 0 ? filteredReviews : reviews;

  return (
    <section id="yorumlar" className="py-20 lg:py-28 bg-background border-t border-border/60 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <Reveal className="text-center mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/80 text-primary font-semibold text-xs tracking-wide uppercase">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            <span>Müşteri Geri Bildirimleri</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Gerçek Müşteri <span className="text-primary">Deneyimleri</span>
          </h2>
          <p className="text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Hizmet verdiğimiz müşterilerimizin tamamlanan zemin ve parke döşeme projeleri sonrasındaki değerlendirmeleri.
          </p>
        </Reveal>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-6 pb-4">
            {displayReviews.map((t) => (
              <div
                key={t.id}
                className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6"
              >
                <article className="h-full bg-card border border-border/80 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-primary/30 transition-[box-shadow,border-color] duration-300 relative flex flex-col justify-between">
                  <MessageSquareQuote className="absolute top-6 right-6 w-9 h-9 text-primary/15 pointer-events-none" />

                  <div className="space-y-4 mb-6 relative z-10">
                    {typeof t.rating === 'number' && t.rating > 0 && (
                      <div className="flex items-center gap-1" aria-label={`${t.rating} yıldız`}>
                        {Array.from({ length: Math.min(5, Math.round(t.rating)) }).map((_, starIdx) => (
                          <Star key={starIdx} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                    )}
                    <p className="text-foreground/85 leading-relaxed text-sm sm:text-base">
                      &ldquo;{t.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <h4 className="font-bold text-foreground tracking-tight">{t.authorName}</h4>
                    <p className="text-xs text-foreground/65 mt-0.5">
                      {t.district}, {t.city} • <span className="text-primary font-medium">{t.service}</span>
                    </p>
                    <p className="text-[11px] text-foreground/50 mt-1">
                      Kaynak: {t.source === 'google' ? 'Google Haritalar' : 'Doğrulanmış İş Müşterisi'}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
