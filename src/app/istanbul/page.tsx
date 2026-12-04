import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowRight, CheckCircle2, Ruler, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { siteConfig } from "@/config/site.config";
import { getDistrictsByRegion } from "@/lib/districts";
import { isDistrictIndexable } from "@/lib/districtData";

export const metadata: Metadata = {
  title: "İstanbul Parke Ustası | Anadolu & Avrupa Yakası Hizmet Bölgeleri",
  description:
    "Pendik ve Kartal başta olmak üzere İstanbul Anadolu ve Avrupa Yakası ilçelerinde laminat parke döşeme, 45° gönye süpürgelik ve tamir için ücretsiz keşif.",
  alternates: {
    canonical: "/istanbul",
  },
  openGraph: {
    title: "İstanbul Parke Ustası | Anadolu & Avrupa Yakası Hizmet Bölgeleri",
    description:
      "Pendik, Kartal, Maltepe, Tuzla, Kadıköy ve İstanbul genelinde garantili parke ustası ve laminat parke döşeme hizmeti.",
    url: `${siteConfig.url}/istanbul`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "İstanbul Parke Ustası Hizmet Bölgeleri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "İstanbul Parke Ustası | Anadolu & Avrupa Yakası Hizmet Bölgeleri",
    description:
      "Pendik ve Kartal başta olmak üzere İstanbul genelinde laminat parke döşeme, süpürgelik montajı ve ücretsiz keşif.",
    images: ["/images/hero-bg.webp"],
  },
};

const PRIORITY_ANADOLU_ORDER = [
  "pendik",
  "kartal",
  "maltepe",
  "tuzla",
  "kadikoy",
  "atasehir",
  "umraniye",
  "sancaktepe",
  "sultanbeyli",
  "cekmekoy",
  "uskudar",
  "beykoz",
];

export default function IstanbulHubPage() {
  const anadoluDistricts = getDistrictsByRegion("Anadolu Yakası")
    .filter((d) => isDistrictIndexable(d.slug))
    .sort((a, b) => {
      const ia = PRIORITY_ANADOLU_ORDER.indexOf(a.slug);
      const ib = PRIORITY_ANADOLU_ORDER.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.name.localeCompare(b.name, "tr");
    });

  const avrupaDistricts = getDistrictsByRegion("Avrupa Yakası")
    .filter((d) => isDistrictIndexable(d.slug))
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}/istanbul#webpage`,
        url: `${siteConfig.url}/istanbul`,
        name: "İstanbul Parke Ustası Hizmet Bölgeleri",
        description:
          "İstanbul Anadolu ve Avrupa Yakası ilçelerinde laminat parke döşeme, süpürgelik montajı ve parke tamiri hizmeti.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/istanbul#service`,
        name: "İstanbul Parke Ustası ve Laminat Parke Döşeme",
        provider: { "@id": `${siteConfig.url}/#business` },
        areaServed: {
          "@type": "AdministrativeArea",
          name: "İstanbul",
        },
        serviceType: "Laminat Parke Döşeme, Süpürgelik Montajı, Parke Tamiri",
      },
    ],
  };

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 pb-4 bg-muted/30 border-b border-border/30">
        <Breadcrumb items={[{ name: "İstanbul Parke Ustası" }]} />
      </div>

      {/* Hero Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <MapPin className="w-4 h-4" />
            <span>Pendik & Kartal Merkezli İstanbul Geneli Mobil Servis</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-tight">
            İstanbul Parke Ustası ve İlçe Bazlı Laminat Parke Döşeme Hizmetleri
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 max-w-3xl leading-relaxed">
            Pendik, Kartal, Maltepe, Tuzla, Kadıköy, Ataşehir ve Ümraniye başta olmak üzere İstanbul&apos;un Anadolu ve Avrupa Yakası ilçelerinde kilitli laminat parke döşeme, 45° gönye lake süpürgelik montajı, kabaran parke tamiri ve eski zemin sökümü hizmeti veriyoruz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Hemen Ara: {siteConfig.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
                "Merhaba Parke Ustam, İstanbul için ücretsiz parke keşfi hakkında bilgi almak istiyorum."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ile Keşif İste</span>
            </a>
            <Link
              href="/parke-doseme-fiyatlari"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-card text-foreground font-semibold hover:border-primary/50 transition-colors"
            >
              <span>2026 İşçilik Fiyatları</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Öncelikli Bölgeler: Pendik, Kartal ve Anadolu Yakası */}
      <section className="py-12 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/50 pb-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                İstanbul Anadolu Yakası Hizmet Bölgelerimiz
              </h2>
              <p className="text-foreground/70 max-w-2xl">
                Pendik ve Kartal öncelikli mobil ekibimizle Anadolu Yakası ilçelerine aynı gün lazer metre ile ücretsiz keşif sağlıyoruz.
              </p>
            </div>
            <Link
              href="/istanbul/anadolu-yakasi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              <span>Anadolu Yakası Rehberi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {anadoluDistricts.map((district) => {
              const isPrimary = district.slug === "pendik" || district.slug === "kartal";
              return (
                <Link
                  key={district.slug}
                  href={`/istanbul/${district.slug}`}
                  className={`group p-5 rounded-2xl border transition-all flex items-center justify-between ${
                    isPrimary
                      ? "bg-primary/5 border-primary/30 hover:border-primary"
                      : "bg-card border-border/60 hover:border-primary/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {district.name} Parke Ustası
                      </h3>
                      {isPrimary && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                          Öncelikli
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-foreground/60 mt-1">
                      Laminat parke döşeme, süpürgelik & tamir
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Avrupa Yakası */}
      <section className="py-12 bg-muted/20 border-y border-border/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              İstanbul Avrupa Yakası Hizmet Bölgelerimiz
            </h2>
            <p className="text-foreground/70 max-w-2xl">
              Avrupa Yakası&apos;ndaki konut, ofis ve ticari projelerde planlı keşif ve anahtar teslim işçilik desteği sunuyoruz.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {avrupaDistricts.map((district) => (
              <Link
                key={district.slug}
                href={`/istanbul/${district.slug}`}
                className="group p-4 rounded-xl bg-card border border-border/60 hover:border-primary/50 transition-colors flex items-center justify-between"
              >
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {district.name} Parke Ustası
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-foreground/40 group-hover:text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Standartlar ve Yakın Bölge Bağlantıları */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl font-bold text-foreground">
            İstanbul Genelinde Uygulama Standartlarımız
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-2">
              <Ruler className="w-6 h-6 text-primary" />
              <h3 className="font-semibold text-foreground">Lazer Metre & Şap Kontrolü</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Montaj öncesi net metraj ölçülür; 2 metrelik mastar ve nem kontrolü ile kabarma veya gıcırdama riski önlenir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-2">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              <h3 className="font-semibold text-foreground">8–12 mm Genleşme & 45° Gönye</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Duvar diplerinde teknik dilatasyon payı bırakılır; lake ve MDF süpürgelikler gönye kesimle kusursuz birleştirilir.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border/60 space-y-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <h3 className="font-semibold text-foreground">Şeffaf İşçilik & Temiz Teslimat</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Keşif sonrası yazılı ve sürprizsiz fiyat verilir; kesim tozları ve atıklar temizlenerek zemin kullanıma hazır teslim edilir.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-4 text-sm">
            <Link href="/hizmetler" className="text-primary font-medium hover:underline">
              Tüm Parke Hizmetlerimiz →
            </Link>
            <Link href="/kocaeli" className="text-primary font-medium hover:underline">
              Kocaeli & Gebze Hizmet Bölgeleri →
            </Link>
            <Link href="/hakkimizda" className="text-primary font-medium hover:underline">
              Hakkımızda & İşçilik Standartlarımız →
            </Link>
            <Link href="/iletisim" className="text-primary font-medium hover:underline">
              Ücretsiz Keşif & İletişim →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
