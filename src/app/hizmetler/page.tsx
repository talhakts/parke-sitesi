import type { Metadata } from "next";
import Link from "next/link";
import {
  Layers,
  Ruler,
  Wrench,
  Hammer,
  Droplets,
  Sparkles,
  Building2,
  Flame,
  ArrowRight,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Parke Döşeme ve Zemin Hizmetlerimiz | İstanbul Parke Ustam",
  description:
    "Laminat parke döşeme, 45° gönye süpürgelik montajı, parke tamiri, eski parke sökümü, SPC/LVT, yerden ısıtmalı zemin ve sistre cila hizmetlerimiz.",
  alternates: {
    canonical: "/hizmetler",
  },
  openGraph: {
    title: "Parke Döşeme ve Zemin Hizmetlerimiz | İstanbul Parke Ustam",
    description:
      "İstanbul genelinde laminat parke döşeme, lake süpürgelik, parke tamiri, SPC zemin ve sistre cila hizmetleri.",
    url: `${siteConfig.url}/hizmetler`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/service-laminate.webp",
        width: 1200,
        height: 630,
        alt: "Parke Ustam Profesyonel Zemin Hizmetleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parke Döşeme ve Zemin Hizmetlerimiz | İstanbul Parke Ustam",
    description:
      "Laminat parke döşeme, süpürgelik montajı, parke tamiri, eski parke sökümü ve SPC zemin uygulamaları.",
    images: ["/images/service-laminate.webp"],
  },
};

const SERVICES = [
  {
    slug: "/hizmetler/laminat-parke-doseme",
    title: "Laminat Parke Döşeme",
    description:
      "8mm, 10mm ve 12mm derzli veya derzsiz kilitli laminat parke montajı. Nem bariyerli şilte serimi ve 8–12 mm genleşme payı standardı.",
    icon: Layers,
  },
  {
    slug: "/hizmetler/supurgelik-montaji",
    title: "Süpürgelik Montajı",
    description:
      "6 cm, 8 cm ve 10 cm lake MDF, MDF veya PVC süpürgeliklerin 45° gönye kesim köşeler ve akrilik mastik dolgusuyla temiz montajı.",
    icon: Ruler,
  },
  {
    slug: "/hizmetler/parke-tamiri",
    title: "Parke Tamiri ve Lokal Onarım",
    description:
      "Kabaran, şişen, açılan veya gıcırdayan parkelerde komple söküme gerek kalmadan dilatasyon açma ve lokal panel değişimi.",
    icon: Wrench,
  },
  {
    slug: "/hizmetler/eski-parke-sokumu",
    title: "Eski Parke Sökümü ve Zemin Hazırlığı",
    description:
      "Mevcut yıpranmış laminat veya ahşap parkelerin sökülmesi, şap temizliği, çivi/harç kazıma ve atıkların çuvallanması.",
    icon: Hammer,
  },
  {
    slug: "/hizmetler/pvc-lvt-spc-zemin",
    title: "PVC, LVT & SPC Suya Dayanıklı Zemin",
    description:
      "Mutfak, koridor ve ıslak hacimler için %100 suya dayanıklı taş kompozit (SPC) ve vinil (LVT/PVC) zemin kaplama montajı.",
    icon: Droplets,
  },
  {
    slug: "/hizmetler/yerden-isitmali-zemin-parke",
    title: "Yerden Isıtmalı Zemin Parke Döşeme",
    description:
      "Isıl direnç (R-değeri) standartlarına uygun termal delikli/folyolu şilte ve yerden ısıtma uyumlu parke uygulaması.",
    icon: Flame,
  },
  {
    slug: "/hizmetler/ofis-ticari-zemin",
    title: "Ofis & Ticari Zemin Kaplama",
    description:
      "Yoğun yaya trafiğine dayanıklı AC5 / 33. sınıf laminat ve ticari zeminlerin mesai saatlerini aksatmadan hızlı montajı.",
    icon: Building2,
  },
  {
    slug: "/hizmetler/masif-parke-ve-sistre-cila",
    title: "Masif Parke ve Sistre Cila",
    description:
      "Doğal ahşap masif ve lamine parkelerin toz emişli sistre makineleriyle zımparalanması, dolgu ve su bazlı/çift komponentli cila yenilemesi.",
    icon: Sparkles,
  },
];

export default function HizmetlerHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Parke Ustam Zemin ve Parke Hizmetleri",
    itemListElement: SERVICES.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: s.title,
      url: `${siteConfig.url}${s.slug}`,
    })),
  };

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 pb-4 bg-muted/30 border-b border-border/30">
        <Breadcrumb items={[{ name: "Hizmetlerimiz" }]} />
      </div>

      <section className="py-12 lg:py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground max-w-4xl">
            Profesyonel Parke Döşeme ve Zemin Uygulama Hizmetlerimiz
          </h1>
          <p className="text-base sm:text-lg text-foreground/75 max-w-3xl leading-relaxed">
            Pendik ve Kartal başta olmak üzere İstanbul genelinde konut, ofis ve ticari alanlar için uçtan uca zemin işçiliği sunuyoruz. İhtiyacınız olan hizmetin teknik detaylarını aşağıdan inceleyebilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={service.slug}
                  className="group p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <span>Hizmet Detaylarını İncele</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Alt CTA */}
          <div className="p-8 rounded-3xl bg-muted/40 border border-border/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-bold text-foreground">
                Ücretsiz Yerinde Keşif ve Şeffaf Fiyat Teklifi
              </h2>
              <p className="text-sm sm:text-base text-foreground/75">
                Lazer metre ile net metraj ölçümü yapıyor, şap durumunu inceleyip sürpriz ek masraf olmadan işçilik teklifimizi sunuyoruz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/parke-doseme-fiyatlari"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-background text-foreground font-semibold hover:border-primary/50 transition-colors"
              >
                <span>Fiyat Rehberi</span>
              </Link>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phoneFormatted}</span>
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
                  "Merhaba Parke Ustam, parke hizmetleri ve ücretsiz keşif hakkında bilgi almak istiyorum."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/istanbul/pendik" className="text-primary font-medium hover:underline">
              Pendik Parke Ustası →
            </Link>
            <Link href="/istanbul/kartal" className="text-primary font-medium hover:underline">
              Kartal Parke Ustası →
            </Link>
            <Link href="/istanbul" className="text-primary font-medium hover:underline">
              Tüm İstanbul İlçeleri →
            </Link>
            <Link href="/blog" className="text-primary font-medium hover:underline">
              Parke & Zemin Rehberi Blog →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
