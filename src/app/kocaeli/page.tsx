import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { siteConfig } from "@/config/site.config";
import { getDistrictsByRegion } from "@/lib/districts";
import { isDistrictIndexable } from "@/lib/districtData";

export const metadata: Metadata = {
  title: "Kocaeli & Gebze Parke Ustası | Laminat Parke Döşeme Hizmeti",
  description:
    "Gebze, Darıca ve Çayırova başta olmak üzere Kocaeli batı hattında laminat parke döşeme, süpürgelik montajı ve parke tamiri için ücretsiz keşif.",
  alternates: {
    canonical: "/kocaeli",
  },
  openGraph: {
    title: "Kocaeli & Gebze Parke Ustası | Laminat Parke Döşeme Hizmeti",
    description:
      "Gebze, Darıca ve Çayırova ilçelerinde uzman parke ustası, laminat parke döşeme ve süpürgelik montajı.",
    url: `${siteConfig.url}/kocaeli`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Kocaeli Gebze Parke Ustası",
      },
    ],
  },
};

export default function KocaeliHubPage() {
  const indexableKocaeli = getDistrictsByRegion("Kocaeli").filter((d) =>
    isDistrictIndexable(d.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/kocaeli#service`,
    name: "Kocaeli Gebze Parke Ustası ve Laminat Parke Döşeme",
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: indexableKocaeli.map((d) => ({
      "@type": "AdministrativeArea",
      name: `${d.name}, Kocaeli`,
    })),
    serviceType: "Laminat Parke Döşeme, Süpürgelik Montajı, Parke Tamiri",
  };

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-24 pb-4 bg-muted/30 border-b border-border/30">
        <Breadcrumb items={[{ name: "Kocaeli Parke Ustası" }]} />
      </div>

      <section className="py-12 lg:py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <MapPin className="w-4 h-4" />
            <span>Gebze, Darıca & Çayırova Hızlı Mobil Ekip</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Kocaeli (Gebze, Darıca, Çayırova) Parke Ustası Hizmetleri
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-3xl">
            İstanbul Anadolu Yakası (Pendik ve Tuzla) sınırındaki Gebze, Darıca ve Çayırova ilçelerinde konut ve iş yerleri için laminat parke döşeme, 45° gönye süpürgelik montajı, eski parke sökümü ve parke tamiri hizmeti sunuyoruz.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {indexableKocaeli.map((district) => (
              <Link
                key={district.slug}
                href={`/kocaeli/${district.slug}`}
                className="group p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/50 transition-all flex items-center justify-between"
              >
                <div>
                  <h2 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {district.name} Parke Ustası
                  </h2>
                  <p className="text-xs text-foreground/60 mt-1">
                    Ücretsiz keşif & laminat döşeme
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary shrink-0" />
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Hemen Ara: {siteConfig.phoneFormatted}</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
                "Merhaba Parke Ustam, Gebze/Kocaeli bölgesinde parke döşeme için keşif talep ediyorum."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ile Yaz</span>
            </a>
          </div>

          <div className="pt-6 border-t border-border/50 flex flex-wrap gap-4 text-sm">
            <Link href="/istanbul/tuzla" className="text-primary font-medium hover:underline">
              Tuzla Parke Ustası →
            </Link>
            <Link href="/istanbul/pendik" className="text-primary font-medium hover:underline">
              Pendik Parke Ustası →
            </Link>
            <Link href="/istanbul" className="text-primary font-medium hover:underline">
              Tüm İstanbul Hizmet Bölgeleri →
            </Link>
            <Link href="/hizmetler" className="text-primary font-medium hover:underline">
              Tüm Hizmetlerimiz →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
