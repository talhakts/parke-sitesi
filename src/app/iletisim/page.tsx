import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "İletişim & Ücretsiz Keşif Randevusu | Parke Ustam",
  description:
    "Pendik, Kartal, Maltepe ve İstanbul genelinde ücretsiz parke keşfi için hemen arayın veya WhatsApp üzerinden ulaşın. Haftanın 7 günü 09:00 – 20:00 hizmet.",
  alternates: {
    canonical: "/iletisim",
  },
  openGraph: {
    title: "İletişim & Ücretsiz Keşif Randevusu | Parke Ustam",
    description:
      "Telefon, WhatsApp veya keşif formu ile aynı gün ücretsiz ölçüm ve şeffaf işçilik teklifi alın.",
    url: `${siteConfig.url}/iletisim`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Parke Ustam İletişim",
      },
    ],
  },
};

export default function IletisimPage() {
  const hasFullAddress = Boolean(siteConfig.address.streetAddress);
  const hasMapEmbed = Boolean(siteConfig.social.googleMapsEmbedUrl);

  return (
    <div className="flex flex-col w-full">
      <div className="pt-24 pb-4 bg-muted/30 border-b border-border/30">
        <Breadcrumb items={[{ name: "İletişim" }]} />
      </div>

      <section className="py-12 lg:py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              İletişim ve Ücretsiz Yerinde Keşif Talebi
            </h1>
            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
              Pendik, Kartal, Maltepe, Tuzla, Kadıköy, Ataşehir, Ümraniye ve İstanbul genelinde lazer metre ile ücretsiz ölçüm ve net fiyat teklifi için doğrudan ulaşabilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="p-5 rounded-2xl bg-card border border-border/60 hover:border-primary/50 transition-colors space-y-2"
            >
              <Phone className="w-5 h-5 text-primary" />
              <h2 className="text-sm font-semibold text-foreground/70">Telefon</h2>
              <p className="text-base font-bold text-foreground">{siteConfig.phone}</p>
            </a>

            <a
              href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
                "Merhaba Parke Ustam, ücretsiz keşif ve fiyat teklifi almak istiyorum."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-card border border-border/60 hover:border-emerald-500/50 transition-colors space-y-2"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600" />
              <h2 className="text-sm font-semibold text-foreground/70">WhatsApp Hızlı Teklif</h2>
              <p className="text-base font-bold text-foreground">Fotoğraf / m² Gönder</p>
            </a>

            <div className="p-5 rounded-2xl bg-card border border-border/60 space-y-2">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="text-sm font-semibold text-foreground/70">Çalışma Saatleri</h2>
              <p className="text-sm font-semibold text-foreground">{siteConfig.workingHours}</p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border/60 space-y-2">
              <MapPin className="w-5 h-5 text-primary" />
              <h2 className="text-sm font-semibold text-foreground/70">Hizmet Bölgesi</h2>
              <p className="text-sm font-semibold text-foreground">
                {hasFullAddress
                  ? `${siteConfig.address.streetAddress}, ${siteConfig.address.district} / ${siteConfig.address.city}`
                  : siteConfig.serviceAreas.primary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/70">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-primary" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary underline">
                {siteConfig.email}
              </a>
            </span>
            <span>•</span>
            <Link href="/istanbul/pendik" className="text-primary hover:underline">
              Pendik Parke Ustası
            </Link>
            <Link href="/istanbul/kartal" className="text-primary hover:underline">
              Kartal Parke Ustası
            </Link>
            <Link href="/istanbul" className="text-primary hover:underline">
              Tüm İstanbul Bölgeleri
            </Link>
          </div>
        </div>
      </section>

      {/* Google İşletme Profili onaylandığında siteConfig.social.googleMapsEmbedUrl üzerinden otomatik harita gömülür */}
      {hasMapEmbed && (
        <section className="pb-8 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl overflow-hidden border border-border/60 aspect-[16/6]">
              <iframe
                src={siteConfig.social.googleMapsEmbedUrl}
                title="Parke Ustam Google Haritalar Konumu"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}

      {/* Mevcut Keşif Formu */}
      <Contact />
    </div>
  );
}
