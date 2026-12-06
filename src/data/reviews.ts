/**
 * Müşteri ve İşletme Yorumları Veri Dosyası
 *
 * KESİN KURAL: Uydurma/sahte yorum veya sahte yıldız puanı eklenemez.
 * Tüm kayıtlar Google İşletme Profili (Google Haritalar) üzerindeki gerçek
 * müşteri yorumlarından birebir (verbatim) alınmıştır.
 */

export interface ReviewItem {
  id: string;
  authorName: string; // Gerçek isim veya baş harf, örn: "Ahmet Y."
  district: string;   // Hizmet verilen ilçe/bölge, örn: "Anadolu Yakası"
  city: "İstanbul" | "Kocaeli";
  service: string;    // örn: "Laminat Parke Döşeme"
  date: string;       // YYYY-MM-DD (Google Haritalar göreli tarihinden yaklaşık)
  comment: string;
  source: "google" | "direct" | "whatsapp";
  rating?: number;    // 1-5 arası (sadece gerçek Google yorumu ise)
  verified: boolean;
}

export const reviews: ReviewItem[] = [
  {
    id: "google-rev-1",
    authorName: "Serdar Önce",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Laminat Parke Döşeme",
    date: "2026-08-01",
    comment: "Ekrem bey bu işin piri hem ustalığı hemde işçiliği muhteşem şaka yapmıyorum elleri dert görmesin allahbisini gücünü rast getirsin",
    source: "google",
    rating: 5,
    verified: true,
  },
  {
    id: "google-rev-2",
    authorName: "MUSTAFA GBM",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Laminat Parke Döşeme",
    date: "2026-08-01",
    comment: "Ustanın maşallahı var konuştuğumuz zamanda konuştuğumuz gibi işini en güzel şekilde yapıp teslim etti ellerine sağlık Tekrar teşekkür ediyorum elin kolun dert görmesin ustam",
    source: "google",
    rating: 5,
    verified: true,
  },
  {
    id: "google-rev-3",
    authorName: "Selfin Özlük",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Parke Tamiri",
    date: "2026-11-01",
    comment: "İki parkem kırılmıştı,değişim sağladılar.Çok temiz ve özenli çalıştılar",
    source: "google",
    rating: 5,
    verified: true,
  },
  {
    id: "google-rev-4",
    authorName: "Umit Altundas",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Laminat Parke Döşeme",
    date: "2026-08-01",
    comment: "Ekrem ustam eline sağlık işçiliği çok iyi ve hızlı, anlastigimiz gün ve saatte geldiler ,",
    source: "google",
    rating: 5,
    verified: true,
  },
  {
    id: "google-rev-5",
    authorName: "Yonca Karakaş Önce",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Laminat Parke Döşeme",
    date: "2026-08-01",
    comment: "Temiz itinalı çalışmanız ve en önemlisi hızlıca bitirdiğiniz için çok teşekkür ederiz . Elinize emeğinize sağlık",
    source: "google",
    rating: 5,
    verified: true,
  },
  {
    id: "google-rev-6",
    authorName: "Şemsettin peltek",
    district: "Anadolu Yakası",
    city: "İstanbul",
    service: "Laminat Parke Döşeme",
    date: "2026-08-01",
    comment: "Ustamizi iş hayatında başarılar diliyorum her yaptığı işte sorunsuz ve müşteri memnuniyeti %100 tebrikler",
    source: "google",
    rating: 5,
    verified: true,
  },
];
