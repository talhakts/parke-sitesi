import React from 'react'
import Image from 'next/image'
import { CheckCircle2, ShieldCheck } from 'lucide-react'

const workflowSteps = [
  {
    step: "01",
    title: "Ücretsiz Keşif & Lazer Ölçüm",
    detail: "Net metrekare tespiti ve şeffaf keşif planı."
  },
  {
    step: "02",
    title: "Şap Nem & Mastar Kontrolü",
    detail: "Zemin kotu doğrulama ve nem bariyeri serimi."
  },
  {
    step: "03",
    title: "Hassas Kilitli Montaj",
    detail: "8–12 mm genleşme payı ile sıfır esneme."
  },
  {
    step: "04",
    title: "45° Gönye Süpürgelik & Temiz Teslim",
    detail: "Tozsuz kesim ve süpürülmüş zemin teslimatı."
  }
] as const

const reasons = [
  "Ücretsiz, yerinde ve doğru keşif",
  "Şeffaf fiyatlandırma, sürpriz maliyet yok",
  "Uygulama sonrası temiz teslimat",
  "Kaliteli malzeme kullanımı",
  "Zamanında ve titiz iş teslimi",
  "Uygulama sonrası destek hizmeti"
] as const

export function WhyUs() {
  return (
    <section className="py-20 lg:py-24 bg-background relative border-t border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column: Methodology & Guarantees */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border/80 text-xs font-semibold uppercase tracking-wider text-primary">
                Uygulama Standartlarımız
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
                Neden Bizi <span className="text-primary">Seçmelisiniz?</span>
              </h2>
              <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-xl">
                Sadece zemin döşemiyoruz, yaşam alanlarınıza değer katıyoruz. Her projede titiz usta işçiliği, şeffaf keşif ve uzun ömürlü zemin garantisiyle çalışıyoruz.
              </p>
            </div>

            {/* 4-Step Workflow Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-card border border-border/80 p-4 sm:p-5 transition-colors duration-200 hover:border-primary/40"
                >
                  <span className="inline-block text-xs font-mono font-bold tracking-widest text-primary mb-1.5">
                    {item.step}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/70 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* 6 Key Guarantees */}
            <div className="grid sm:grid-cols-2 gap-3 pt-5 border-t border-border/70">
              {reasons.map((reason) => (
                <div
                  key={reason}
                  className="flex items-center gap-3 rounded-xl bg-secondary/70 border border-border/60 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-medium text-foreground">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[580px] rounded-3xl overflow-hidden border border-border/80 shadow-xl bg-card">
              <Image
                src="/images/service-laminate.webp"
                alt="İstanbul parke döşeme ustası laminat ve lamine parke montajı"
                width={1024}
                height={1024}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 rounded-2xl bg-card border border-border/80 px-5 py-4 shadow-lg flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-foreground tracking-tight truncate">
                      Standart İşçilik &amp; Temiz Teslimat
                    </p>
                    <p className="text-xs text-foreground/70 truncate">
                      Doğru dilatasyon, sıfır çapak, kontrollü zemin teslimi
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex shrink-0 items-center rounded-full bg-secondary border border-border/80 px-3 py-1 text-[11px] font-mono font-semibold tracking-wider text-primary">
                  4 ADIM
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
