import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Hero } from '@/components/sections/Hero';
import { TrustBadges } from '@/components/sections/TrustBadges';
import { Services } from '@/components/sections/Services';
import { PriceCalculator } from '@/components/sections/PriceCalculator';
import { WhyUs } from '@/components/sections/WhyUs';
import { Gallery } from '@/components/sections/Gallery';
import { Contact } from '@/components/sections/Contact';
import { MapPin, CheckCircle2, Layers, CircleDollarSign, HelpCircle, ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig } from '@/config/site.config';
import { isDistrictIndexable } from '@/lib/districtData';

export const metadata: Metadata = {
  title: "Anadolu Yakası Parke Ustası | Laminat Parke Döşeme",
  description: "İstanbul Anadolu Yakası (Pendik, Kartal, Maltepe, Kadıköy, Ataşehir, Ümraniye, Tuzla) uzman parke ustası. Tahmini 150-250 TL/m² işçilik, ücretsiz keşif.",
  alternates: {
    canonical: "/istanbul/anadolu-yakasi",
  },
  openGraph: {
    title: "Anadolu Yakası Parke Ustası | Laminat Parke Döşeme",
    description: "Pendik, Kartal, Maltepe, Kadıköy, Tuzla, Ataşehir ve Ümraniye'de uzman laminat parke döşeme, süpürgelik montajı ve parke tamiri.",
    url: `${siteConfig.url}/istanbul/anadolu-yakasi`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "İstanbul Anadolu Yakası Parke Ustası ve Laminat Parke Döşeme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anadolu Yakası Parke Ustası | Laminat Parke Döşeme",
    description: "İstanbul Anadolu Yakası'nda laminat parke döşeme, süpürgelik montajı ve parke tamiri hizmeti.",
    images: ["/images/hero-bg.webp"],
  },
};

const anadoluDistrictCards = [
  {
    name: "Pendik",
    slug: "pendik",
    focus: "Kurtköy, Yenişehir, Batı Mah., Kaynarca",
    note: "Sahil nemine bariyerli şilte; Kurtköy yeni sitelerde yerden ısıtma uyumlu montaj.",
    featured: true,
  },
  {
    name: "Kartal",
    slug: "kartal",
    focus: "Kordonboyu, Soğanlık, Yakacık, Cevizli",
    note: "Kentsel dönüşüm sitelerinde AC4/AC5 laminat ve 45° gönye lake süpürgelik.",
    featured: true,
  },
  {
    name: "Maltepe",
    slug: "maltepe",
    focus: "Küçükyalı, İdealtepe, Altayçeşme, Zümrütevler",
    note: "Bağdat Caddesi hattı dairelerinde şap düzeltme ve ses yalıtımlı parke.",
  },
  {
    name: "Kadıköy",
    slug: "kadikoy",
    focus: "Moda, Caddebostan, Suadiye, Bostancı, Göztepe",
    note: "Tarihi apartmanlarda darbe sesi azaltıcı şilte ve sahile dayanıklı derzli seriler.",
  },
  {
    name: "Tuzla",
    slug: "tuzla",
    focus: "Aydınlı, Postane, Yayla, İçmeler, Tepeören",
    note: "Marina sahil hattında suya dirençli laminat ve villa geniş plank uygulamaları.",
  },
  {
    name: "Ataşehir",
    slug: "atasehir",
    focus: "Batı Ataşehir, İçerenköy, Barbaros, Küçükbakkalköy",
    note: "Rezidans ve plazalarda site saatlerine uygun sessiz, hızlı montaj.",
  },
  {
    name: "Ümraniye",
    slug: "umraniye",
    focus: "Şerifali, Çakmak, Atakent, Ihlamurkuyu",
    note: "Konut ve ofis projelerinde çizilmeye dirençli 32./33. sınıf zeminler.",
  },
  {
    name: "Üsküdar",
    slug: "uskudar",
    focus: "Altunizade, Çengelköy, Acıbadem, Kuzguncuk",
    note: "Boğaz iklimine uyumlu neme dirençli HDF çekirdekli parke çözümleri.",
  },
  {
    name: "Sancaktepe",
    slug: "sancaktepe",
    focus: "Samandıra, Sarıgazi, Yenidoğan",
    note: "Yeni teslim sitelerde dijital şap nem testi sonrası temiz teslimat.",
  },
  {
    name: "Sultanbeyli",
    slug: "sultanbeyli",
    focus: "Hasanpaşa, Battalgazi, Mehmet Akif",
    note: "Eski parke sökümü, şap kontrolü ve bütçe dostu dayanıklı montaj.",
  },
  {
    name: "Çekmeköy",
    slug: "cekmekoy",
    focus: "Taşdelen, Alemdağ, Mimar Sinan",
    note: "Orman hattı konutlarında yalıtımlı kapron/mantar şilte ve derzli parkeler.",
  },
  {
    name: "Beykoz",
    slug: "beykoz",
    focus: "Kavacık, Acarkent, Çubuklu, Riva",
    note: "Villa ve ofislerde geniş plank lamine, masif ve ticari AC5 döşeme.",
  },
  {
    name: "Şile",
    slug: "sile",
    focus: "Merkez, Ağva, Kumbaba",
    note: "Yazlık ve müstakil evlerde kış rutubetine dirençli parafinli parkeler.",
  },
  {
    name: "Adalar",
    slug: "adalar",
    focus: "Büyükada, Heybeliada, Burgazada, Kınalıada",
    note: "Vapur ve nakliye saatlerine göre planlanan hassas köşk ve daire montajı.",
  },
];

const anadoluFaqs = [
  {
    question: "İstanbul Anadolu Yakası'nda hangi ilçelere parke ustası servisiniz var?",
    answer: "Pendik ve Kartal merkezli mobil ekiplerimizle Maltepe, Tuzla, Kadıköy, Ataşehir, Ümraniye, Üsküdar, Sancaktepe, Sultanbeyli, Çekmeköy, Beykoz, Şile ve komşu Gebze/Darıca/Çayırova hattına aktif ücretsiz keşif ve uygulama hizmeti sunuyoruz."
  },
  {
    question: "Anadolu Yakası parke döşeme işçilik fiyatları ortalama ne kadar?",
    answer: "Standart laminat parke döşeme işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Ancak bu rakam kesin değildir; lazer metre ölçümü, şap düzlük ve nem testi, eşyalı/boş ev durumu, süpürgelik tül metresi ve eski parke söküm ihtiyacına göre ücretsiz keşif sonrası net fiyat verilir."
  },
  {
    question: "Keşif sırasında şap nemi ve düzlük testi yapıyor musunuz?",
    answer: "Evet. Özellikle Kartal, Pendik, Maltepe, Kadıköy ve Tuzla sahil hattındaki konutlarda ve yeni teslim binalarda 2 metrelik mastarla yüzey düzlüğünü, nem ölçer ile beton nem oranını kontrol ederek kabarma ve gıcırdama riskini en baştan önlüyoruz."
  },
  {
    question: "Hangi parke markalarının montajını yapıyorsunuz?",
    answer: "AGT, Çamsan, Yıldız Entegre (Vario), Floorpan, Peli ve Kastamonu Entegre başta olmak üzere yerli ve ithal tüm kilitli (AC3 / AC4 / AC5) laminat parke ve suya dayanıklı SPC zeminlerin montajını standartlara uygun yapıyoruz."
  },
  {
    question: "Eşyalı evde parke değişimi ve süpürgelik montajı kaç günde biter?",
    answer: "80–100 m² standart boş daireler genellikle 1 iş günü içinde süpürgelikleriyle birlikte teslim edilir. Eşyalı dairelerde mobilyalar oda oda özenle kaydırılarak zemin yenilenir; süre keşifte netleştirilir."
  }
];

export default function AnadoluYakasiHubPage() {
  const indexableAnadoluCards = anadoluDistrictCards.filter((d) => isDistrictIndexable(d.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/istanbul/anadolu-yakasi#service`,
        "name": "İstanbul Anadolu Yakası Parke Ustası ve Laminat Parke Döşeme",
        "serviceType": "Laminat Parke Döşeme, Süpürgelik Montajı, Parke Tamiri",
        "provider": {
          "@id": `${siteConfig.url}/#business`
        },
        "areaServed": anadoluDistrictCards.map((d) => ({
          "@type": "AdministrativeArea",
          "name": `${d.name}, İstanbul`
        })),
        "offers": {
          "@type": "Offer",
          "priceCurrency": "TRY",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "minPrice": 150,
            "maxPrice": 250,
            "priceCurrency": "TRY",
            "unitCode": "MTK",
            "unitText": "m²"
          },
          "description": "Tahmini laminat parke döşeme işçilik aralığı; kesin fiyat ücretsiz keşif sonrası netleşir."
        },
        "description": "İstanbul Anadolu Yakası tüm ilçelerinde laminat parke döşeme, 45° gönye lake süpürgelik montajı, eski parke sökümü ve parke tamiri."
      },
      {
        "@type": "FAQPage",
        "mainEntity": anadoluFaqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  const customH1 = (
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
      <span className="block">Anadolu Yakası Parke Ustası</span>{" "}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent block mt-1">
        ve Laminat Parke Döşeme
      </span>
    </h1>
  );

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-20 bg-background/80 border-b border-border/30">
        <Breadcrumb
          items={[
            { name: 'İstanbul', href: '/istanbul' },
            { name: 'Anadolu Yakası Parke Ustası' },
          ]}
        />
      </div>

      <Hero
        customH1={customH1}
        description="Pendik ve Kartal başta olmak üzere Maltepe, Kadıköy, Tuzla, Ataşehir, Ümraniye ve tüm İstanbul Anadolu Yakası ilçelerinde laminat parke döşeme, 45° gönye süpürgelik ve parke tamiri. Lazer metre ile ücretsiz keşif."
        imageAlt="İstanbul Anadolu Yakası parke ustası ve laminat parke döşeme hizmeti"
      />

      <TrustBadges />

      {/* Anadolu Yakası 14 İlçe Rehberi */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>Öncelikli Hizmet Bölgesi</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Anadolu Yakası <span className="text-primary">İlçe Hizmet Ağımız</span>
              </h2>
              <p className="text-sm sm:text-base text-foreground/75">
                Sahil şeridindeki nemli binalardan yeni teslim rezidanslara kadar her ilçenin konut yapısına uygun şilte, dilatasyon ve parke montajı uyguluyoruz.
              </p>
            </div>
            <Link
              href="/parke-doseme-fiyatlari"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors shrink-0"
            >
              <CircleDollarSign className="w-4 h-4" />
              <span>Tahmini 150–250 TL/m² Fiyat Rehberi</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {indexableAnadoluCards.map((d) => (
              <Link
                key={d.slug}
                href={`/istanbul/${d.slug}`}
                className={`group p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
                  d.featured
                    ? 'bg-primary/[0.04] border-primary/40 hover:border-primary shadow-sm'
                    : 'bg-card border-border/80 hover:border-primary/50 shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {d.name} Parke Ustası
                    </h3>
                    {d.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold uppercase tracking-wider">
                        Öncelikli
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-primary/90">{d.focus}</p>
                  <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">{d.note}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <span>{d.name} Sayfasını İncele</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          {/* Marka & Teknik Standart Özeti */}
          <div className="grid lg:grid-cols-2 gap-6 pt-4">
            <div className="bg-card p-7 rounded-3xl border border-border/80 space-y-4">
              <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
                <Layers className="w-5 h-5" />
                <h3>Uygulanan Parke Markaları ve Sistemler</h3>
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed">
                AGT, Çamsan, Yıldız Entegre (Vario), Floorpan, Peli ve Kastamonu Entegre serileri ile %100 suya dayanıklı SPC/LVT zeminlerin montajını standartlara uygun yapıyoruz.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 text-xs text-foreground/80">
                {[
                  "8mm / 10mm / 12mm Derzli Laminat",
                  "6–10 cm Gönye Lake Süpürgelik",
                  "Yerden Isıtmaya Uygun Termal Şilte",
                  "Eski Parke Sökümü & Lokal Tamir",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 p-2.5 rounded-xl bg-background border border-border/70">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card p-7 rounded-3xl border border-border/80 space-y-4">
              <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
                <CircleDollarSign className="w-5 h-5" />
                <h3>Anadolu Yakası Tahmini İşçilik Yaklaşımı</h3>
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed">
                Laminat parke döşeme işçiliği için ortalama tahmini referans aralığı <strong>150 – 250 TL/m²</strong> seviyesindedir. Bu tutar kesin değildir; ücretsiz keşif sırasında yapılan lazer metraj, şap nem/mastar testi ve süpürgelik uzunluğu ölçümünün ardından net fiyat teklifi sunulur.
              </p>
              <div className="pt-1">
                <Link
                  href="/parke-doseme-fiyatlari"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  <span>Detaylı 2026 Fiyat Tablosu ve Örnek Hesaplar</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <PriceCalculator />
      <WhyUs />
      <Gallery />

      {/* Anadolu Yakası SSS */}
      <section className="py-16 bg-muted/20 border-t border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold">
              <HelpCircle className="w-4 h-4" />
              <span>Bölgesel SSS</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground">
              Anadolu Yakası Parke Döşeme Hakkında Sık Sorulan Sorular
            </h2>
          </div>

          <Accordion defaultValue={["anadolu-0"]} className="w-full space-y-3">
            {anadoluFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`anadolu-${index}`}
                className="bg-card px-6 rounded-2xl border border-border/80"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/75 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Contact initialDistrict="Pendik / Anadolu Yakası (İstanbul)" />
    </div>
  );
}
