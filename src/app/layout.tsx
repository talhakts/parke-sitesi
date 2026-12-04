import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { siteConfig } from "@/config/site.config";
import { districts } from "@/lib/districts";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "İstanbul Parke Ustası | Laminat Parke Döşeme & Ücretsiz Keşif",
  description:
    "İstanbul Anadolu ve Avrupa Yakası'nda garantili parke ustası. Laminat parke döşeme (150–250 TL/m²), 45° lake süpürgelik ve tamir için aynı gün ücretsiz keşif.",
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
  openGraph: {
    title: "İstanbul Parke Ustası | Laminat Parke Döşeme & Ücretsiz Keşif",
    description:
      "İstanbul Anadolu ve Avrupa Yakası'nda garantili parke ustası. Laminat parke döşeme (150–250 TL/m²), 45° lake süpürgelik ve tamir için aynı gün ücretsiz keşif.",
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.webp",
        width: 1200,
        height: 630,
        alt: "İstanbul Parke Ustası - Laminat Parke Döşeme ve Süpürgelik Montajı",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "İstanbul Parke Ustası | Laminat Parke Döşeme & Ücretsiz Keşif",
    description:
      "İstanbul Anadolu ve Avrupa Yakası'nda garantili parke ustası. Laminat parke döşeme (150–250 TL/m²), 45° lake süpürgelik ve tamir için aynı gün ücretsiz keşif.",
    images: ["/images/hero-bg.webp"],
  },
  verification: {
    google: "nxNAelE9Xq4PEkBsAt_2pd6MJv2gfB8jfbX00f1LKeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const anadoluDistricts = districts
    .filter((d) => d.region === "Anadolu Yakası")
    .sort((a, b) => {
      const order = ["pendik", "kartal", "maltepe", "tuzla", "kadikoy", "atasehir", "umraniye"];
      const ia = order.indexOf(a.slug);
      const ib = order.indexOf(b.slug);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.name.localeCompare(b.name, "tr");
    });
  const avrupaDistricts = districts.filter((d) => d.region === "Avrupa Yakası");
  const kocaeliDistricts = districts.filter((d) => ["gebze", "darica", "cayirova"].includes(d.slug));

  const allAreas = [
    "Pendik, İstanbul",
    "Kartal, İstanbul",
    "İstanbul Anadolu Yakası",
    "İstanbul Avrupa Yakası",
    "İstanbul",
    ...anadoluDistricts
      .filter((d) => d.slug !== "pendik" && d.slug !== "kartal")
      .map((d) => `${d.name}, İstanbul`),
    ...avrupaDistricts.map((d) => `${d.name}, İstanbul`),
    ...kocaeliDistricts.map((d) => `${d.name}, Kocaeli`),
  ];

  // Doldurulmuş sosyal / GBP profillerini sameAs dizisine ekle
  const sameAs = [
    siteConfig.social.googleBusinessProfile,
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.youtube,
    siteConfig.social.armut,
  ].filter(Boolean);

  // PostalAddress yalnızca doğrulanmış gerçek şehir/ülke (ve varsa açık adres) ile oluşturulur
  const postalAddress = {
    "@type": "PostalAddress",
    ...(siteConfig.address.streetAddress
      ? { streetAddress: siteConfig.address.streetAddress }
      : {}),
    addressLocality: siteConfig.address.district || siteConfig.address.city,
    addressRegion: siteConfig.address.city,
    ...(siteConfig.address.postalCode
      ? { postalCode: siteConfig.address.postalCode }
      : {}),
    addressCountry: siteConfig.address.country,
  };

  const geoNode =
    siteConfig.geo.enabled &&
    siteConfig.geo.latitude !== null &&
    siteConfig.geo.longitude !== null
      ? {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        }
      : undefined;

  const aggregateRatingNode =
    siteConfig.claims.googleRating.enabled &&
    siteConfig.claims.googleRating.score !== null &&
    siteConfig.claims.googleRating.reviewCount !== null
      ? {
          "@type": "AggregateRating",
          ratingValue: siteConfig.claims.googleRating.score,
          reviewCount: siteConfig.claims.googleRating.reviewCount,
          bestRating: 5,
          worstRating: 1,
        }
      : undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        alternateName: ["Parke Ustam İstanbul", "Parke Ustam Anadolu Yakası"],
        url: `${siteConfig.url}/`,
        logo: siteConfig.logoUrl,
        image: `${siteConfig.url}/images/hero-bg.webp`,
        telephone: siteConfig.phoneRaw,
        email: siteConfig.email,
        priceRange: "₺₺",
        address: postalAddress,
        ...(geoNode ? { geo: geoNode } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(aggregateRatingNode ? { aggregateRating: aggregateRatingNode } : {}),
        areaServed: allAreas,
        knowsAbout: [
          "Parke Ustası",
          "Laminat Parke Döşeme",
          "Süpürgelik Montajı",
          "Parke Tamiri",
          "Eski Parke Sökümü",
          "SPC ve LVT Zemin Kaplama",
          "Yerden Isıtmalı Parke Döşeme",
          "Masif Parke ve Sistre Cila",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Parke Döşeme ve Zemin İşçiliği Hizmetleri",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Laminat Parke Döşeme İşçiliği",
              },
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                minPrice: 150,
                maxPrice: 250,
                priceCurrency: "TRY",
                unitCode: "MTK",
                unitText: "m²",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "45° Gönye Lake ve MDF Süpürgelik Montajı",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Kabaran Parke Tamiri ve Lokal Değişim",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Eski Parke Sökümü ve Zemin Hazırlığı",
              },
            },
          ],
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: siteConfig.openingHoursSchema.days,
            opens: siteConfig.openingHoursSchema.opens,
            closes: siteConfig.openingHoursSchema.closes,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description:
          "Pendik, Kartal ve İstanbul genelinde parke ustası ve profesyonel laminat parke döşeme hizmetleri",
        publisher: {
          "@id": `${siteConfig.url}/#business`,
        },
        inLanguage: "tr-TR",
      },
    ],
  };

  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-sans antialiased text-foreground bg-background">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen overflow-x-clip">
            <Navbar />
            <main className="flex-1 pb-24 md:pb-0">{children}</main>
            <Footer />
            <StickyMobileBar />
            <CookieConsent />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
