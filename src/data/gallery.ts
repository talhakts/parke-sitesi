/**
 * Galeri ve İş Fotoğrafları Veri Dosyası
 *
 * KURAL: Uydurma referans veya kalıp tekrar alt metinleri eklenmez.
 * Tüm görseller gerçek saha uygulamalarından seçilmiş optimize WebP karelerdir.
 */

export interface GalleryItem {
  id: string | number;
  title: string;
  alt: string; // Doğal ve görsele özgü açıklama
  src: string;
  width?: number; // Opsiyonel doğal genişlik (Gallery <Image fill /> ile her oranı destekler)
  height?: number; // Opsiyonel doğal yükseklik
  district?: string; // İlçe özel eşleşmesi (küçük harf slug)
  service: string;
  isRealPhoto: boolean; // Sahibi gerçek iş fotoğrafı ekleyince true
}

export const galleryConfig = {
  // Gerçek önce/sonra eşleşmeli fotoğraf çiftleri eklenince true yapılacak
  hasRealBeforeAfter: false,
  beforeAfter: {
    title: "Eski Zemin Sökümü ve Yeni Derzli Parke Uygulaması",
    description: "Hasarlı ve kabarmış eski ahşap zeminin sökülerek yerine nem bariyerli laminat ve lake süpürgelik montajı.",
    beforeSrc: "/images/before-after.webp",
    beforeAlt: "Yıpranmış ve su hasarı görmüş eski parke zemin durumu",
    afterSrc: "/images/service-laminate.webp",
    afterAlt: "Yeni döşenmiş derzli laminat parke ve lake süpürgelik sonucu"
  }
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Geniş Salon Laminat Parke Döşeme",
    alt: "Gün ışığı alan geniş salonda montajı tamamlanmış sıcak meşe tonlu laminat parke ve temiz duvar birleşimleri",
    src: "/images/gallery/pendik-salon-laminat-parke-doseme.webp",
    width: 1400,
    height: 1050,
    district: "pendik",
    service: "Laminat Parke",
    isRealPhoto: true
  },
  {
    id: 2,
    title: "45° Gönye Lake Süpürgelik Köşe Birleşimi",
    alt: "45 derece gönye kesimle kolon köşesine sıfır oturtulmuş beyaz lake süpürgelik ve açık gri laminat parke detayı",
    src: "/images/gallery/kartal-lake-supurgelik-45-gonye-kesim.webp",
    width: 1050,
    height: 1400,
    district: "kartal",
    service: "Lake Süpürgelik",
    isRealPhoto: true
  },
  {
    id: 3,
    title: "Açık Gri Derzli Laminat Parke Uygulaması",
    alt: "Boş ve aydınlık odada beyaz süpürgelikleriyle birlikte teslim edilen açık gri tonlu derzli laminat parke zemini",
    src: "/images/gallery/maltepe-acik-gri-derzli-laminat-parke.webp",
    width: 1050,
    height: 1400,
    district: "maltepe",
    service: "Derzli Parke",
    isRealPhoto: true
  },
  {
    id: 4,
    title: "Doğal Meşe Laminat Parke Montajı",
    alt: "Salon zemininde kesintisiz hatla döşenmiş doğal meşe desenli laminat parke ve uyumlu süpürgelik montajı",
    src: "/images/gallery/gebze-mese-laminat-parke-montaji.webp",
    width: 1050,
    height: 1400,
    district: "gebze",
    service: "Laminat Montaj",
    isRealPhoto: true
  },
  {
    id: 5,
    title: "Modern Salon Zemin Yenileme",
    alt: "Koyu yeşil duvarlı salonda sıcak ahşap dokulu laminat parke uygulaması ve süpürgelik bitişi",
    src: "/images/gallery/kadikoy-salon-ahsap-tonlu-parke-yenileme.webp",
    width: 1050,
    height: 1400,
    district: "kadikoy",
    service: "Zemin Yenileme",
    isRealPhoto: true
  },
  {
    id: 6,
    title: "Antre ve Kapı Geçişi Parke İşçiliği",
    alt: "Oda ve koridor kapı geçişinde kot farkı bırakmadan döşenen açık gri laminat parke ve kapı pervazı bitişi",
    src: "/images/gallery/tuzla-antre-koridor-laminat-parke.webp",
    width: 1050,
    height: 1400,
    district: "tuzla",
    service: "Laminat Parke",
    isRealPhoto: true
  },
  {
    id: 7,
    title: "Beyaz Süpürgelik ve Gri Parke Bitişi",
    alt: "Köşe birleşimleri temiz bitirilmiş beyaz lake süpürgelik ve açık gri laminat parke uygulaması",
    src: "/images/gallery/atasehir-beyaz-supurgelik-ve-gri-parke.webp",
    width: 1050,
    height: 1400,
    district: "atasehir",
    service: "Lake Süpürgelik",
    isRealPhoto: true
  },
  {
    id: 8,
    title: "Oda İçi Derzli Parke Uygulaması",
    alt: "Pencere ışığı altında derz hatları belirgin, temiz teslim edilmiş ceviz-meşe tonlu laminat parke zemini",
    src: "/images/gallery/pendik-oda-derzli-parke-uygulamasi.webp",
    width: 1050,
    height: 1400,
    district: "pendik",
    service: "Derzli Parke",
    isRealPhoto: true
  },
  {
    id: 9,
    title: "Hassas Kilit Sistemi Montaj İşçiliği",
    alt: "Saha uygulamasında kilitli laminat parke plakalarının lastik çekiç ve takozla hassas birleştirilmesi",
    src: "/images/gallery/kartal-laminat-parke-montaj-isciligi.webp",
    width: 1050,
    height: 1400,
    district: "kartal",
    service: "Laminat Montaj",
    isRealPhoto: true
  }
];

export function getGalleryItems(districtSlug?: string): GalleryItem[] {
  if (!districtSlug) {
    return galleryItems;
  }
  const normalized = districtSlug.toLowerCase();
  const districtSpecific = galleryItems.filter(item => item.district === normalized);
  if (districtSpecific.length > 0) {
    // İlçe eşleşmesi varsa başa al, geri kalanları ekle
    const others = galleryItems.filter(item => item.district !== normalized);
    return [...districtSpecific, ...others].slice(0, 6);
  }
  return galleryItems;
}
