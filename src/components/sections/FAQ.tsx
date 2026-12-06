"use client"

import React from 'react'
import { HelpCircle } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Parke döşeme işlemi ne kadar sürer?",
    answer: "Standart, boş ve zemin hazırlığı tamamlanmış 80-100 m² bir dairenin laminat parke döşeme ve süpürgelik montajı genellikle 1-2 iş günü içerisinde tamamlanmaktadır. Eşyalı dairelerde mobilyaların oda oda aktarılması veya zemin tesviye ihtiyacı süreyi değiştirebilir."
  },
  {
    question: "Eşyalı evde parke değişimi yapılıyor mu?",
    answer: "Evet, yapıyoruz. Eşyalarınızı oda oda güvenle kaydırarak parke yenilemesini gerçekleştiriyoruz. Bu süreç ek iş gücü ve mesai gerektirdiğinden toplam işçilik bedeline cüzi bir eşya taşıma payı yansıtılmaktadır."
  },
  {
    question: "Fiyatlarınıza malzeme dahil mi?",
    answer: "Sitemizdeki fiyat hesaplama aracı hem sadece profesyonel 'işçilik' hem de malzeme dahil 'Anahtar Teslim (Malzeme + İşçilik)' seçeneklerini ayrı ayrı hesaplamanıza imkân tanır. İsterseniz parke ve süpürgelikleri kendiniz temin edip sadece montaj işçiliği alabilir, isterseniz malzeme dahil anahtar teslim teklif isteyebilirsiniz."
  },
  {
    question: "Keşif hizmetiniz ücretli mi?",
    answer: "Hayır. İstanbul Anadolu Yakası ve Kocaeli/Gebze başta olmak üzere hizmet verdiğimiz tüm bölgelerde yerinde keşif hizmetimiz ücretsizdir. Alanınızı lazer metreyle ölçüp şap durumunu inceleyerek net ve şeffaf fiyat teklifi sunuyoruz."
  },
  {
    question: "Süpürgelik montajı fiyata dahil mi?",
    answer: "Süpürgelik montajı tül metre (uzunluk) üzerinden hesaplanan ayrı bir işçilik kalemidir. Seçtiğiniz süpürgeliğin yüksekliğine (6 cm, 8 cm, 10 cm lake MDF veya PVC) ve köşe gönye kesim ihtiyacına göre keşif sırasında netleştirilerek teklife eklenir."
  },
  {
    question: "Laminat parke altına hangi şilte kullanılmalıdır?",
    answer: "Parke altına 2-3 mm yüksek yoğunluklu, nem bariyerli kapalı hücreli şilteler serilmelidir. 5 mm ve üzeri aşırı kalın veya yumuşak şilteler esneme yaratarak parke kilit tırnaklarının kırılmasına yol açabilir. Yerden ısıtmalı evlerde ise termal iletkenliği onaylı folyolu özel şilte tercih edilmelidir."
  },
  {
    question: "Parke döşenmeden önce zemin nasıl olmalıdır?",
    answer: "Uygulama yapılacak şapın tamamen kurumuş (nem oranı %2'nin altında), temiz ve düzgün olması şarttır. 2 metrelik mastar altında 2 milimetreden fazla sapma olan engebeli zeminlerde kilit kırılması ve gıcırdama olmaması için önceden self-leveling tesviye şapı veya lokal tamir harcı uygulanmalıdır."
  },
  {
    question: "Hizmet bölgeleriniz nerelerdir?",
    answer: "Öncelikli olarak İstanbul Anadolu Yakası (Pendik, Kartal, Maltepe, Kadıköy, Ataşehir, Ümraniye, Tuzla, Sancaktepe, Sultanbeyli, Çekmeköy) ve Kocaeli Gebze, Darıca, Çayırova bölgelerine hızlı mobil keşif ve usta hizmeti sunuyoruz."
  }
]

export function FAQ() {
  return (
    <section id="sss" className="py-20 lg:py-24 bg-background border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <Reveal>
          <div className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Merak Edilenler</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              Sık Sorulan <span className="text-primary">Sorular</span>
            </h2>
            <p className="text-base text-foreground/70 max-w-xl mx-auto">
              Parke döşeme, zemin hazırlığı ve uygulama süreçleri hakkında merak edilenlerin doğru yanıtları.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <Accordion defaultValue={["item-0"]} className="w-full space-y-3.5">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border/80 px-5 sm:px-6 rounded-2xl shadow-xs hover:border-primary/40 transition-colors"
              >
                <AccordionTrigger className="py-4 sm:py-5 min-h-[56px] text-left text-base font-semibold text-foreground hover:no-underline hover:text-primary transition-colors gap-4">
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
        </Reveal>

        {/* FAQ Schema for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map(faq => ({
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
    </section>
  )
}
