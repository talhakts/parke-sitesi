/**
 * Parke Ustam - Merkezi Site ve İletişim Yapılandırması
 * Tüm bileşenler ve meta veriler tek doğruluk kaynağı (Single Source of Truth) olarak burayı kullanır.
 */

export interface SiteConfig {
  name: string;
  legalName: string;
  taxNumber: string;
  url: string;
  logoUrl: string;
  phone: string;
  phoneRaw: string;
  phoneFormatted: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  workingHours: string;
  openingHoursSchema: {
    opens: string;
    closes: string;
    days: string[];
  };
  responseTime: string;
  serviceAreas: {
    primary: string;
    description: string;
    cities: string[];
  };
  address: {
    streetAddress: string;
    district: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    hasPhysicalStore: boolean;
  };
  geo: {
    enabled: boolean;
    latitude: number | null;
    longitude: number | null;
  };
  social: {
    googleBusinessProfile: string;
    googleMapsEmbedUrl: string;
    instagram: string;
    facebook: string;
    youtube: string;
    armut: string;
  };
  claims: {
    googleRating: {
      enabled: boolean;
      score: number | null;
      reviewCount: number | null;
      profileUrl: string;
    };
    experienceYears: number | null;
    warrantyPeriod: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Parke Ustam",
  legalName: "Parke Ustam Zemin Kaplama Hizmetleri",
  taxNumber: "", // TODO(sahibi doldurmalı: Vergi no/dairesi gerekirse)
  url: "https://www.parkeustam.com",
  logoUrl: "https://www.parkeustam.com/logo.png",

  // İletişim Bilgileri
  phone: "+90 535 506 71 30",
  phoneRaw: "+905355067130",
  phoneFormatted: "0535 506 71 30",
  whatsapp: "+90 535 506 71 30",
  whatsappRaw: "905355067130",
  email: "info@parkeustam.com",

  // Çalışma Saatleri ve Dönüş Süresi
  workingHours: "Haftanın 7 Günü: 08:00 – 21:00",
  openingHoursSchema: {
    opens: "08:00",
    closes: "21:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  responseTime: "Mesai saatleri (08:00 – 21:00) içerisinde en kısa sürede dönüş",

  // Hizmet Bölgesi Bilgisi
  serviceAreas: {
    primary: "Pendik, Kartal, İstanbul (Anadolu & Avrupa Yakası) ve Gebze",
    description:
      "Pendik ve Kartal başta olmak üzere İstanbul Anadolu Yakası, Avrupa Yakası ve Kocaeli (Gebze, Darıca, Çayırova) genelinde yerinde ücretsiz keşif.",
    cities: ["İstanbul", "Kocaeli"],
  },

  // Konum / Adres (Google İşletme Profili video doğrulaması tamamlandığında açık adres & koordinat eklenecektir)
  address: {
    streetAddress: "", // TODO(GBP onay sonrası doldurulacak)
    district: "", // TODO(GBP onay sonrası örn. "Pendik")
    city: "İstanbul",
    region: "Anadolu Yakası",
    postalCode: "", // TODO(GBP onay sonrası doldurulacak)
    country: "TR",
    hasPhysicalStore: false,
  },

  // Coğrafi Koordinatlar (GBP doğrulaması sonrası aktif edilir)
  geo: {
    enabled: false,
    latitude: null,
    longitude: null,
  },

  // Resmi Profil & Sosyal Bağlantılar (Doldurulanlar JSON-LD sameAs içine otomatik eklenir)
  social: {
    googleBusinessProfile: "", // TODO(GBP onay sonrası Google Haritalar profil linki)
    googleMapsEmbedUrl: "", // TODO(GBP onay sonrası Google Maps iframe embed URL)
    instagram: "",
    facebook: "",
    youtube: "",
    armut: "",
  },

  // Doğrulanabilir Sosyal Kanıtlar (GBP onaylanana kadar kapalı kalır)
  claims: {
    googleRating: {
      enabled: false, // TODO(GBP onay ve ilk yorumlar sonrası true yapılacak)
      score: null,
      reviewCount: null,
      profileUrl: "",
    },
    experienceYears: null,
    warrantyPeriod: "Uygulama ve işçilik güvencesi",
  },
};
