import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Ruler,
  CheckCircle2,
  Sparkles,
  Clock,
  Phone,
  MessageCircle,
  Star,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Hakkımızda & İşçilik Standartlarımız | Parke Ustam",
  description:
    "Parke Ustam çalışma ilkeleri: lazer metre ile ücretsiz keşif, şap nem ve mastar kontrolü, 45° gönye lake süpürgelik, temiz teslimat ve şeffaf işçilik fiyatları.",
  alternates: {
    canonical: "/hakkimizda",
  },
  openGraph: {
    title: "Hakkımızda & İşçilik Standartlarımız | Parke Ustam",
    description:
      "Pendik, Kartal ve İstanbul genelinde teknik standartlara bağlı parke döşeme ve süpürgelik montajı anlayışımız.",
    url: `${siteConfig.url}/hakkimizda`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "Parke Ustam Hakkımızda",
      },
    ],
  },
};

const STANDARDS = [
  {
    icon: Ruler,
    title: "Lazer Metre ile Ücretsiz Yerinde Keşif",
    body: "Tahmini metrekare yerine lazer metre ile net ölçüm yapıyoruz. Şap düzlüğünü 2 metrelik mastar ile kontrol edip olası kot farklarını iş başlamadan raporluyoruz.",
  },
  {
    icon: CheckCircle2,
    title: "8–12 mm Genleşme Payı & Kilit Güvenliği",
    body: "Kabarma ve bombeleşmenin en sık nedeni duvar diplerinin sıfır kesilmesidir. Her odada teknik dilatasyon boşluğu bırakarak HDF kilit sisteminin uzun ömürlü kalmasını sağlıyoruz.",
  },
  {
    icon: Sparkles,
    title: "45° Gönye Kesim Lake Süpürgelik",
    body: "İç ve dış duvar köşelerinde plastik köşe parçası yerine hassas 45° gönye kesim uyguluyor, duvar-süpürgelik birleşimlerini akrilik mastik ile temiz biçimde tamamlıyoruz.",
  },
  {
    icon: ShieldCheck,
    title: "Şeffaf Fiyatlandırma & İşçilik Güvencesi",
    body: "Keşif sonrası tüm kalemleri (m² işçilik, süpürgelik tül metre, gerekiyorsa eski parke sökümü) baştan netleştiriyoruz. Uygulama sonrası montaj kaynaklı sorunlarda desteğimiz sürer.",
  },
  {
    icon: Clock,
    title: "Planlı Süre & Temiz Teslimat",
    body: "Standart 80–100 m² boş daireleri genellikle 1 iş günü içinde tamamlıyoruz. Kesim tozlarını ve ambalaj atıklarını çuvallayıp zemini süpürülmüş halde teslim ediyoruz.",
  },
];

export default function HakkimizdaPage() {
  const showGoogleBadge =
    siteConfig.claims.googleRating.enabled &&
    siteConfig.claims.googleRating.score !== null &&
    siteConfig.claims.googleRating.reviewCount !== null;

  return (
    <div className="flex flex-col w-full">
      <div className="pt-24 pb-4 bg-muted/30 border-b border-border/30">
        <Breadcrumb items={[{ name: "Hakkımızda" }]} />
      </div>

      <section className="py-12 lg:py-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>{siteConfig.name} — Teknik Zemin Uygulama Ekibi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            İstanbul&apos;da Titiz İşçilik ve Şeffaf Fiyat Anlayışıyla Parke Uygulaması
          </h1>

          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-3xl">
            <strong>{siteConfig.name}</strong> olarak Pendik ve Kartal öncelikli olmak üzere İstanbul Anadolu Yakası, Avrupa Yakası ve Gebze hattında yalnızca zemin ve parke işçiliğine odaklanıyoruz. Amacımız; kaliteli parke malzemesini doğru alt zemin hazırlığı, hassas gönye kesim ve temiz teslimat ile birleştirerek yıllarca sorunsuz kullanılacak zeminler ortaya çıkarmaktır.
          </p>

          {/* GBP doğrulaması tamamlandığında otomatik aktif olacak Google değerlendirme rozeti */}
          {showGoogleBadge && (
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-card border border-border/60">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="text-sm font-semibold text-foreground">
                Google Puanı: {siteConfig.claims.googleRating.score} / 5 (
                {siteConfig.claims.googleRating.reviewCount} yorum)
              </span>
              {siteConfig.claims.googleRating.profileUrl && (
                <a
                  href={siteConfig.claims.googleRating.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Profili Gör
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Sahada Taviz Vermediğimiz 5 İşçilik Standardı
            </h2>
            <p className="text-foreground/70">
              Parkenin ömrünü en az malzeme kalitesi kadar doğru montaj disiplini belirler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-card border border-border/60 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>

          {/* Hizmet Politikası & Garanti Özeti */}
          <div className="p-7 rounded-2xl bg-muted/30 border border-border/60 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Nasıl Çalışıyoruz?
            </h2>
            <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
              İster parkenizi kendiniz temin edip yalnızca profesyonel montaj işçiliği talep edin, ister malzeme + işçilik komple teklif isteyin; keşif aşamasında zemin nemi, kapı altı kesimi, geçiş profilleri ve süpürgelik tül metresini eksiksiz hesaplıyoruz. {siteConfig.claims.warrantyPeriod} kapsamında montaj sonrası oluşabilecek işçilik kaynaklı ayar ihtiyaçlarında da yanınızdayız.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{siteConfig.phoneFormatted}</span>
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappRaw}?text=${encodeURIComponent(
                  "Merhaba Parke Ustam, ücretsiz keşif ve işçilik hakkında bilgi almak istiyorum."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Danışma</span>
              </a>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background text-foreground font-semibold hover:border-primary/50 transition-colors text-sm"
              >
                <span>İletişim & Keşif Formu</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/istanbul/pendik" className="text-primary font-medium hover:underline">
              Pendik Parke Ustası →
            </Link>
            <Link href="/istanbul/kartal" className="text-primary font-medium hover:underline">
              Kartal Parke Ustası →
            </Link>
            <Link href="/hizmetler" className="text-primary font-medium hover:underline">
              Hizmetlerimiz →
            </Link>
            <Link href="/parke-doseme-fiyatlari" className="text-primary font-medium hover:underline">
              2026 Parke Döşeme Fiyatları →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
