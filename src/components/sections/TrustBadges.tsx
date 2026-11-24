import React from 'react'
import { ShieldCheck, Award, Sparkles } from 'lucide-react'

const features = [
  {
    index: "01",
    icon: Award,
    title: "Usta Tecrübesi",
    description: "Zemin kaplama ve parke montajında saha uzmanlığı."
  },
  {
    index: "02",
    icon: ShieldCheck,
    title: "İşçilik Güvencesi",
    description: "Doğru dilatasyon payı ve teknik montaj standartları."
  },
  {
    index: "03",
    icon: Sparkles,
    title: "Temiz ve Titiz Teslimat",
    description: "Atıkların çuvallanması ve süpürülmüş zemin kontrolü."
  }
] as const

export function TrustBadges() {
  return (
    <section className="py-12 lg:py-14 bg-card border-y border-border/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/70">
          {features.map((feature) => (
            <div
              key={feature.index}
              className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 md:py-2 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div className="w-12 h-12 rounded-2xl bg-background border border-border/80 flex items-center justify-center text-primary shrink-0 shadow-2xs">
                <feature.icon className="w-5 h-5" />
              </div>

              <div className="space-y-1">
                <span className="block text-[11px] font-mono font-semibold tracking-widest text-primary">
                  {feature.index}
                </span>
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
