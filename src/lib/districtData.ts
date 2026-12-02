export interface DistrictInfo {
  slug: string;
  name: string;
  region: "Avrupa Yakası" | "Anadolu Yakası" | "Kocaeli";
  indexable: boolean; // Sahibi onaylayana kadar false; true olunca indexlenir ve sitemap'e girer
  verified: boolean;  // Mahalle ve yerel konut notu sahibi tarafından onaylandı mı?
  intro: string;
  housingNotes?: string; // Bölgeye özgü konut/bina tipi notları
  neighbors: { name: string; slug: string; region: "istanbul" | "kocaeli" }[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
  metaTitle?: string;
  metaDescription?: string;
  customH1Text?: string;
  servicesDetail?: { title: string; desc: string; link?: string }[];
  processSteps?: { title: string; desc: string }[];
  priceFactors?: string[];
  neighborhoods?: string[];
}

export const districtData: Record<string, DistrictInfo> = {
  // --- İSTANBUL ANADOLU YAKASI ---
  "kadikoy": {
    slug: "kadikoy",
    name: "Kadıköy",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Kadıköy Parke Ustası & Parkeci | Aynı Gün Ücretsiz Keşif",
    metaDescription: "Kadıköy Moda, Caddebostan, Suadiye, Bostancı ve Göztepe'de garantili parke ustası. Laminat parke döşeme, lake süpürgelik ve tamir için hemen arayın.",
    customH1Text: "Kadıköy Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Moda ve Fenerbahçe'nin yüksek tavanlı köklü apartmanlarında darbe sesi yalıtımlı şilte ve 8–10 cm 45° gönye lake süpürgelik; Caddebostan, Suadiye ve Bostancı sahil şeridinde neme dirençli AC4/AC5 derzli parkeler.",
    neighborhoods: ['Caferağa (Moda)', 'Fenerbahçe', 'Caddebostan', 'Suadiye', 'Bostancı', 'Erenköy', 'Göztepe', 'Kozyatağı', 'Feneryolu', 'Acıbadem', 'Rasimpaşa', 'Sahrayıcedit'],
    intro: "Kadıköy'ün tarihi apartmanlarından Bağdat Caddesi ve sahil şeridindeki yenilenen dairelerine kadar tüm konut tiplerinde uzman zemin çözümleri sunuyoruz. Moda, Caddebostan, Suadiye, Göztepe ve Bostancı'da yüksek dayanımlı laminat, lamine ve suya dayanıklı SPC parke montajı yapıyoruz. Kadıköy parke ustası ekibimiz lazer metre ile ücretsiz keşif, şap nem/mastar kontrolü ve tozsuz süpürgelik işçiliğiyle temiz teslimat sağlar.",
    neighbors: [
      { name: "Üsküdar", slug: "uskudar", region: "istanbul" },
      { name: "Ataşehir", slug: "atasehir", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Moda, Caddebostan, Suadiye ve Bostancı dahil tüm Kadıköy'e ücretsiz keşif",
      "Tarihi ve yüksek katlı apartmanlara özel darbe sesi yalıtımlı zemin şiltesi",
      "AGT, Çamsan, Vario ve Floorpan başta olmak üzere tüm kilitli sistemlerde 45° gönye işçiliği"
    ],
    servicesDetail: [
      {
        title: "Kadıköy Laminat Parke Döşeme",
        desc: "Kadıköy daire ve ofislerinde AC4/AC5 8mm, 10mm ve 12mm derzli laminat parkelerin 8–12 mm duvar genleşme payı bırakılarak sessiz montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Kadıköy Lake Süpürgelik Montajı",
        desc: "Bağdat Caddesi ve Moda yüksek tavanlı dairelere yakışan 8–10 cm beyaz lake MDF süpürgeliklerde 45° gönye kesim ve mastik bitişi.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Kadıköy Parke Tamiri & Sistre",
        desc: "Sahil nemi veya sıkışma sebebiyle kabaran, gıcırdayan parkelerin lokal panel değişimi ile kurtarılması ve masif zemin bakımı.",
        link: "/hizmetler/parke-tamiri"
      },
      {
        title: "Eski Zemin Sökümü ve SPC",
        desc: "Eski halıfleks veya yıpranmış ahşap parkelerin sökülmesi, şap tesviyesi ve mutfak/antreler için %100 suya dayanıklı SPC montajı.",
        link: "/hizmetler/eski-parke-sokumu"
      }
    ],
    processSteps: [
      {
        title: "Lazer Keşif ve Şap Kontrolü",
        desc: "Kadıköy'deki adresinizde lazer metre ile net metraj çıkarılır; 2 metrelik mastar ve nem ölçer ile mevcut şap veya eski zemin kontrol edilir."
      },
      {
        title: "Eski Zemin Hazırlığı ve Şilte",
        desc: "Harç kalıntıları temizlenir; alt kata ayak sesi geçişini azaltan yüksek yoğunluklu akustik ve nem bariyerli şilte serilir."
      },
      {
        title: "Işık Yönünde Kilitli Montaj",
        desc: "Paneller doğal pencere ışığı açısına göre hizalanır, duvar diplerinde mevsimsel kabarmayı önleyen 8–12 mm dilatasyon boşluğu bırakılır."
      },
      {
        title: "Gönye Süpürgelik & Eşik Profili",
        desc: "Köşelerde 45 derecelik gönye kesimli lake süpürgelikler uygulanır; seramik geçişlerine uygun alüminyum kot çıtaları sabitlenir."
      },
      {
        title: "Kapı Ayarı ve Temiz Teslim",
        desc: "Kapı altları yeni zemin kotuna göre kontrol edilir, kesim artıkları çuvallanır ve zemin tertemiz teslim edilir."
      }
    ],
    priceFactors: [
      "Toplam Metrekare: Kadıköy'deki daire veya iş yerinin net alanı büyüdükçe m² birim işçilik maliyeti daha ekonomik hale gelir.",
      "Eşyalı veya Boş Daire: Eşyalı evlerde mobilyaların oda oda korunarak kaydırılması ek iş gücü gerektirir.",
      "Eski Parke / Halıfleks Sökümü: Eski kaplamanın sökülüp çuvallanması ve şap düzeltme ihtiyacı toplam süreyi ve bedeli etkiler.",
      "Süpürgelik Yüksekliği ve Tipi: Standart süpürgelik ile 8–10 cm beyaz lake MDF gönye işçiliği farklıdır.",
      "Kat ve Nakliye Koşulları: Asansörsüz tarihi Kadıköy apartmanlarında malzeme taşıma planlaması keşifte değerlendirilir."
    ],
    faqs: [
      {
        question: "Kadıköy'de parke döşeme işçilik fiyatları ortalama ne kadardır?",
        answer: "Kadıköy'de standart laminat parke döşeme işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Bu rakam kesin değildir; ücretsiz keşif sırasında yapılan ölçüm, şap kontrolü, süpürgelik tül metresi ve eşya durumuna göre net fiyat belirlenir."
      },
      {
        question: "Kadıköy'de parke döşeme işlemi ne kadar sürer?",
        answer: "Kadıköy bölgesindeki standart 2+1 ve 3+1 boş dairelerde laminat parke ve süpürgelik montajını genellikle 1 iş günü içinde tamamlayıp teslim ediyoruz."
      },
      {
        question: "Moda ve Caddebostan sahil binaları için hangi parkeyi öneriyorsunuz?",
        answer: "Sahil hattındaki yüksek bağıl nem nedeniyle kenarları parafin korumalı AC4/32. sınıf suya dirençli laminat veya mutfak/antre alanları için %100 suya dayanıklı SPC zemin öneriyoruz."
      },
      {
        question: "Eski apartman dairelerinde alt kata ses gitmemesi için ne yapıyorsunuz?",
        answer: "Parke altına darbe sesini sönümleyen yüksek yoğunluklu akustik şilte veya mantar/kauçuk esaslı taban sererek adım seslerini belirgin ölçüde azaltıyoruz."
      },
      {
        question: "Kadıköy'de eski parke sökümü ve eşyalı evde değişim yapıyor musunuz?",
        answer: "Evet, eski halıfleks veya parke sökümünü moloz çuvallamasıyla birlikte yapıyor, eşyalı dairelerde mobilyaları oda oda kaydırarak zemini yeniliyoruz."
      }
    ]
  },
  "uskudar": {
    slug: "uskudar",
    name: "Üsküdar",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Üsküdar Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Üsküdar Çengelköy, Altunizade, Acıbadem, Beylerbeyi ve Kuzguncuk'ta parke ustası. Neme dayanıklı laminat parke döşeme ve süpürgelik için ücretsiz keşif.",
    customH1Text: "Üsküdar Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Kuzguncuk, Beylerbeyi ve Çengelköy'deki Boğaz hattı apartmanlarında yüksek neme karşı bariyerli şilte ve kapı kotunu bozmayan hassas montaj; Altunizade ve Acıbadem sitelerinde derzli laminat ve lake süpürgelik.",
    neighborhoods: ['Altunizade', 'Çengelköy', 'Beylerbeyi', 'Kuzguncuk', 'Acıbadem', 'Bulgurlu', 'Ünalan', 'Kısıklı', 'Salacak', 'Mimar Sinan', 'Valide-i Atik'],
    intro: "Üsküdar'ın köklü semtleri Kuzguncuk, Çengelköy, Beylerbeyi ve Salacak'tan Altunizade, Acıbadem ve Bulgurlu'daki modern sitelere kadar zemin sıcaklığını titiz usta işçiliğiyle buluşturuyoruz. Boğaz ikliminin nemine dayanıklı AGT, Çamsan, Vario ve Floorpan seri laminatların yanı sıra masif sistre cila ve süpürgelik montajı sunuyoruz. Üsküdar parke ustası ekibimiz ücretsiz keşif ve net işçilik planıyla çalışır.",
    neighbors: [
      { name: "Kadıköy", slug: "kadikoy", region: "istanbul" },
      { name: "Ümraniye", slug: "umraniye", region: "istanbul" },
      { name: "Beykoz", slug: "beykoz", region: "istanbul" },
      { name: "Ataşehir", slug: "atasehir", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Altunizade, Çengelköy, Acıbadem ve tüm Üsküdar mahallelerine ücretsiz keşif",
      "Boğaz hattındaki yapılara uygun nem bariyerli şilte ve kot koruyan montaj",
      "Süpürgelik gönyeleri, kapı geçiş profilleri ve derzlerde milimetrik işçilik"
    ],
    servicesDetail: [
      {
        title: "Üsküdar Laminat Parke Döşeme",
        desc: "Konut ve çalışma alanlarında neme dirençli HDF çekirdekli, 8–12 mm derzli veya derzsiz laminat parkelerin nizami montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Üsküdar Süpürgelik Montajı",
        desc: "Eski süpürgeliklerin sökümü ve 6–10 cm beyaz lake veya MDF süpürgeliklerin 45° gönye kesimle duvar köşelerine sıfır oturtulması.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Üsküdar Masif Parke & Sistre Cila",
        desc: "Köklü Üsküdar apartmanlarındaki doğal ahşap masif ve lamine zeminlerin tozsuz zımparalama ve cila ile yenilenmesi.",
        link: "/hizmetler/masif-parke-ve-sistre-cila"
      },
      {
        title: "Üsküdar Parke Tamiri & Bakım",
        desc: "Boğaz nemi veya genleşme boşluğu eksikliğinden kabaran, gıcırdayan parkelerin komple değişime gerek kalmadan lokal tamiri.",
        link: "/hizmetler/parke-tamiri"
      }
    ],
    processSteps: [
      {
        title: "Yerinde Ölçüm ve Nem Analizi",
        desc: "Üsküdar'daki dairenizde lazer metre ile alan ölçülür, mevcut şap veya eski parkenin düzlük ve rutubet durumu incelenir."
      },
      {
        title: "Alt Zemin ve Buhar Bariyeri",
        desc: "Zemin pürüzleri temizlenir; betondan yükselebilecek nemi kesen kapalı hücreli nem bariyerli şilte serilir."
      },
      {
        title: "Kilitli Döşeme ve Genleşme Payı",
        desc: "Parkeler odanın ışık yönüne göre kilitlenir, tüm duvar kenarlarında 8–12 mm genleşme boşluğu bırakılır."
      },
      {
        title: "Süpürgelik ve Eşik Birleşimi",
        desc: "45° gönye kesimli süpürgelikler ve banyo/mutfak seramik geçiş çıtaları boşluksuz biçimde uygulanır."
      },
      {
        title: "Kapı Kotu ve Temiz Teslimat",
        desc: "Kapı kanatlarının zemine sürtmediği kontrol edilir, montaj artıkları temizlenerek teslim edilir."
      }
    ],
    priceFactors: [
      "Metrekare Alanı: Üsküdar'da döşenecek toplam alan arttıkça birim m² işçilik bedeli avantajlı hale gelir.",
      "Boş / Eşyalı Daire: Eşyalı evlerde mobilyaların oda içinde dikkatle kaydırılması ilave çalışma gerektirir.",
      "Eski Zemin Söküm Durumu: Eski halıfleks veya masif kaplama sökümü ve şap tamir ihtiyacı maliyete yansır.",
      "Süpürgelik Modeli: Standart profil ile 8–10 cm lake MDF gönye süpürgelik montaj süresi farklıdır.",
      "Eski Bina Taşıma Koşulları: Asansörsüz binalarda paket taşıma durumu keşifte netleştirilir."
    ],
    faqs: [
      {
        question: "Üsküdar'da parke döşeme işçilik fiyatları ne kadar?",
        answer: "Standart laminat parke montaj işçiliği için tahmini aralık 150 – 250 TL/m² düzeyindedir. Kesin tutar; ücretsiz keşif sonrası zemin durumu, eşya varlığı ve süpürgelik tül metresine göre netleştirilir."
      },
      {
        question: "Üsküdar'da keşif için ücret alıyor musunuz?",
        answer: "Hayır, Kuzguncuk, Çengelköy, Altunizade, Acıbadem dahil Üsküdar'ın tüm semtlerine ücretsiz keşif hizmeti sunuyoruz."
      },
      {
        question: "Boğaz kıyısındaki nemli konutlarda hangi parke tercih edilmeli?",
        answer: "Neme dayanıklı HDF çekirdekli ve kenarları parafin kaplamalı AC4 laminat parkeler ya da mutfak/girişlerde %100 suya dayanıklı SPC zeminler en sağlıklı tercihtir."
      },
      {
        question: "Eski parke üzerine direkt laminat parke döşenir mi?",
        answer: "Alttaki zemin oynama yapmıyor, kuru ve mastar altında düz ise uygun şilte ile kapı kotları kontrol edilerek üzerine uygulama yapılabilir; eğrilik varsa söküm gerekir."
      },
      {
        question: "Üsküdar'da tek oda parke veya kabaran parke tamiri yapıyor musunuz?",
        answer: "Evet, tek oda yenileme, lokal kabarma onarımı ve süpürgelik değişimi için de Üsküdar genelinde hizmet veriyoruz."
      }
    ]
  },
  "atasehir": {
    slug: "atasehir",
    name: "Ataşehir",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Ataşehir Parke Ustası & Parkeci | Yerden Isıtma & Laminat",
    metaDescription: "Ataşehir Batı Ataşehir, İçerenköy, Barbaros ve Küçükbakkalköy'de garantili parke ustası. Laminat parke döşeme, süpürgelik ve tamir için aynı gün ücretsiz keşif.",
    customH1Text: "Ataşehir Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Batı Ataşehir, Barbaros ve Finans Merkezi rezidanslarında akustik ses yalıtımlı AC4/AC5 parke ve yerden ısıtmaya uygun termal şilte; İçerenköy ve Kayışdağı konutlarında şap kontrolü ve eski zemin yenileme.",
    neighborhoods: ['Atatürk', 'Barbaros', 'Küçükbakkalköy', 'İçerenköy', 'Kayışdağı', 'İnönü', 'Mevlana', 'Örnek', 'Esatpaşa', 'Yeniçamlıca'],
    intro: "Ataşehir'in yüksek katlı rezidansları, site içi modern daireleri ve kurumsal ofisleri için yerden ısıtma uyumlu, ses yalıtımlı ve dayanıklı parke uygulamaları yapıyoruz. Batı Ataşehir, İçerenköy, Küçükbakkalköy ve Barbaros bölgelerinde AGT, Çamsan, Vario ve Floorpan laminat parkeleri site kurallarına ve çalışma saatlerine uygun şekilde hızlıca uyguluyoruz. Ataşehir parke ustası ekibimiz ücretsiz lazer keşif ile şeffaf işçilik teklifi sunar.",
    neighbors: [
      { name: "Kadıköy", slug: "kadikoy", region: "istanbul" },
      { name: "Ümraniye", slug: "umraniye", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Sancaktepe", slug: "sancaktepe", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Yerden ısıtmalı Ataşehir rezidanslarına özel termal iletken delikli şilte uygulaması",
      "Site yönetimlerinin tadilat saatlerine ve koridor koruma kurallarına tam uyum",
      "Konut ve ofis projelerinde AC4/AC5 dayanım ve 45° gönye lake süpürgelik işçiliği"
    ],
    servicesDetail: [
      {
        title: "Ataşehir Yerden Isıtmalı Parke",
        desc: "Batı Ataşehir sitelerindeki yerden ısıtma sistemlerine uyumlu düşük ısıl dirençli laminat ve delikli alüminyum folyolu şilte montajı.",
        link: "/hizmetler/yerden-isitmali-zemin-parke"
      },
      {
        title: "Ataşehir Laminat Parke Döşeme",
        desc: "8mm, 10mm ve 12mm derzli/derzsiz laminat parkelerin çizilmeye dayanıklı AC4/AC5 kilitli sistemle temiz montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Ataşehir Ofis & Ticari Zemin",
        desc: "Finans Merkezi çevresi ofis, klinik ve mağazalarda yoğun trafiğe dayanıklı ticari laminat ve modüler LVT/SPC çözümleri.",
        link: "/hizmetler/ofis-ticari-zemin"
      },
      {
        title: "Ataşehir Lake Süpürgelik Montajı",
        desc: "8 cm ve 10 cm beyaz lake MDF süpürgeliklerin köşelerde 45 derece gönye kesimle duvar diplerine boşluksuz sabitlenmesi.",
        link: "/hizmetler/supurgelik-montaji"
      }
    ],
    processSteps: [
      {
        title: "Lazer Ölçüm ve Termal Kontrol",
        desc: "Ataşehir'deki daire veya ofisinizde lazer metre ile net alan ölçülür, şap düzlüğü ve yerden ısıtma çalışma durumu kontrol edilir."
      },
      {
        title: "Site Uyumlu Şilte Serimi",
        desc: "Yüzey süpürülüp temizlendikten sonra daire tipine göre akustik ses yalıtımlı veya delikli termal şilte serilir."
      },
      {
        title: "Kilitli Parke ve Dilatasyon Payı",
        desc: "Isı genleşmelerinde kabarmayı önlemek için duvar diplerinde 8–12 mm boşluk bırakılarak parkeler ışık yönünde döşenir."
      },
      {
        title: "Gönye Süpürgelik ve Eşik Çıtaları",
        desc: "Lake veya MDF süpürgelikler 45° gönye testereyle kesilip monte edilir, oda geçiş çıtaları sabitlenir."
      },
      {
        title: "Kontrol ve Temiz Teslimat",
        desc: "Tüm kapı altları ve kilit birleşimleri kontrol edilir, kesim artıkları çuvallanarak zemin kullanıma hazır teslim edilir."
      }
    ],
    priceFactors: [
      "Toplam Metrekare: Geniş site daireleri ve ofislerde metrekare arttıkça birim m² işçilik maliyeti daha ekonomikleşir.",
      "Eşyalı / Boş Durum: Eşyalı konutlarda mobilyaların oda içinde güvenle kaydırılması ek iş gücü gerektirir.",
      "Eski Zemin Sökümü ve Tesviye: Mevcut kaplama sökümü, yapışkan kazıma veya kot farkı düzeltmesi bedeli etkiler.",
      "Yerden Isıtma & Süpürgelik Tipi: Termal şilte detayları ve 8–10 cm lake süpürgelik gönye işçiliği fiyatlamada dikkate alınır.",
      "Site Taşıma ve Çalışma Saatleri: Yük asansörü rezervasyonu ve mesai dışı çalışma talepleri keşifte planlanır."
    ],
    faqs: [
      {
        question: "Ataşehir'de parke döşeme işçilik fiyatları ne kadar?",
        answer: "Ataşehir genelinde standart laminat parke montaj işçiliği için tahmini referans aralığı 150 – 250 TL/m² şeklindedir. Kesin fiyat; ücretsiz keşif sonrası metrekare, şap durumu, süpürgelik metrajı ve eşya durumuna göre netleşir."
      },
      {
        question: "Yerden ısıtmalı Ataşehir dairelerinde parke kabarma yapar mı?",
        answer: "Montaj öncesi ısıtmanın 48 saat önce kapatılması, ısıya uygun delikli şilte kullanılması ve 8–12 mm genleşme payı bırakılması halinde kabarma yaşanmaz."
      },
      {
        question: "Ataşehir'de site kurallarına ve çalışma saatlerine uyuyor musunuz?",
        answer: "Evet, sitenizin yönetim kurallarına, gürültü saatlerine ve yük asansörü kullanım şartlarına tam uyum sağlayarak çalışıyoruz."
      },
      {
        question: "İçerenköy ve Küçükbakkalköy'de eski parke sökümü yapıyor musunuz?",
        answer: "Evet, eski parke veya halıfleksi duvara zarar vermeden söküp çuvallıyor, ardından zemini yeni montaja hazır hale getiriyoruz."
      },
      {
        question: "Eşyalı dairelerde parke değişimi mümkün mü?",
        answer: "Evet, mobilyalarınızı oda oda zarar görmeyecek şekilde kaydırarak evinizi boşaltmadan zemin değişimini tamamlıyoruz."
      }
    ]
  },
  "maltepe": {
    slug: "maltepe",
    name: "Maltepe",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Maltepe Parke Ustası & Parkeci | Aynı Gün Ücretsiz Keşif",
    metaDescription: "Maltepe Küçükyalı, İdealtepe, Altayçeşme, Bağlarbaşı ve Zümrütevler'de garantili parke ustası. Laminat parke döşeme, süpürgelik ve tamir için hemen arayın.",
    customH1Text: "Maltepe Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Bağdat Caddesi uzantısı Küçükyalı, İdealtepe ve Yalı sahil dairelerinde nem bariyerli şilte ve lake süpürgelikli derzli laminat; Zümrütevler, Gülsuyu ve Başıbüyük hattında şap kot farkı tesviyesi ve eski zemin yenileme.",
    neighborhoods: ['Bağlarbaşı', 'Yalı', 'Feyzullah', 'Altayçeşme', 'İdealtepe', 'Küçükyalı', 'Çınar', 'Zümrütevler', 'Başıbüyük', 'Gülsuyu', 'Aydınevler', 'Cevizli'],
    intro: "Maltepe sahil şeridinden Küçükyalı, İdealtepe, Altayçeşme ve Bağlarbaşı'na, Zümrütevler ve Başıbüyük'ten Cevizli'ye kadar tüm konut ve iş yerlerinde uzman parke döşeme hizmeti veriyoruz. AGT, Çamsan, Yıldız Entegre (Vario) ve Floorpan laminat parkelerin montajını, 45° gönye lake süpürgelik işçiliğini ve kabaran parke tamirini ücretsiz lazer keşif sonrasında şeffaf teklifle tamamlıyoruz.",
    neighbors: [
      { name: "Kadıköy", slug: "kadikoy", region: "istanbul" },
      { name: "Kartal", slug: "kartal", region: "istanbul" },
      { name: "Ataşehir", slug: "atasehir", region: "istanbul" },
      { name: "Sancaktepe", slug: "sancaktepe", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Küçükyalı, İdealtepe, Altayçeşme ve Zümrütevler dahil tüm Maltepe'ye ücretsiz keşif",
      "Sahil nemine dirençli şilte, 8–12 mm genleşme payı ve mastar ile düzlük kontrolü",
      "Eşyalı dairelerde oda oda kaydırarak 45° gönye süpürgelikli temiz teslimat"
    ],
    servicesDetail: [
      {
        title: "Maltepe Laminat Parke Döşeme",
        desc: "Boş ve eşyalı dairelerde 8mm, 10mm ve 12mm derzli/derzsiz AC4-AC5 laminat parkelerin sessiz ve nizami montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Maltepe Süpürgelik Montajı",
        desc: "6, 8 ve 10 cm beyaz lake, MDF veya polimer süpürgeliklerin köşelerde 45° gönye kesimle duvarlara sıfır oturtulması.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Maltepe Parke Tamiri & Bakımı",
        desc: "Su teması veya sıkışma nedeniyle kabaran, şişen ve gıcırdayan parkelerin komple yenilenmeden lokal onarımı.",
        link: "/hizmetler/parke-tamiri"
      },
      {
        title: "Eski Zemin Sökümü ve Hazırlık",
        desc: "Tadilattaki Maltepe dairelerinde eski halıfleks veya parkelerin sökülmesi, harç kazıma ve moloz çuvallama.",
        link: "/hizmetler/eski-parke-sokumu"
      }
    ],
    processSteps: [
      {
        title: "Yerinde Keşif ve Mastar Kontrolü",
        desc: "Maltepe'deki adresinizde lazer metre ile net ölçüm yapılır; şaptaki kot farkları ve zemin nemi yerinde test edilir."
      },
      {
        title: "Temizlik ve Nem Bariyerli Şilte",
        desc: "Yüzey toz ve harç kalıntılarından arındırılır; ses emici ve nem kesici 2–3 mm kapalı hücreli şilte serilir."
      },
      {
        title: "Kilitli Montaj ve Dilatasyon",
        desc: "Parkeler ışık doğrultusunda kilitlenerek döşenir; duvar kenarlarında 8–12 mm genleşme boşluğu bırakılır."
      },
      {
        title: "45° Gönye Süpürgelik & Profiller",
        desc: "Lake veya MDF süpürgelikler hassas gönye kesimle uygulanır, oda ve ıslak hacim geçiş çıtaları takılır."
      },
      {
        title: "Kapı Ayarı ve Temiz Teslim",
        desc: "Kapıların rahat açılıp kapandığı kontrol edilir, kesim atıkları toplanıp zemin tertemiz teslim edilir."
      }
    ],
    priceFactors: [
      "Net Metrekare: Toplam döşeme alanı arttıkça Maltepe genelinde birim m² işçilik bedeli daha avantajlı hale gelir.",
      "Eşyalı / Boş Daire: Eşyalı dairelerde mobilyaların oda içinde korunup kaydırılması ek iş gücü gerektirir.",
      "Zemin Hazırlığı & Söküm: Eski parke/halıfleks sökümü ve Zümrütevler gibi eğimli bölgelerde şap tesviye ihtiyacı maliyeti etkiler.",
      "Süpürgelik Tipi ve Tül Metresi: Standart profil ile 8–10 cm beyaz lake MDF gönye işçiliği arasında fark vardır.",
      "Kat ve Asansör Durumu: Yüksek katlı ve asansörsüz binalarda paket taşıma süreci keşifte planlanır."
    ],
    faqs: [
      {
        question: "Maltepe'de parke döşeme işçilik fiyatları ortalama ne kadardır?",
        answer: "Maltepe'de standart laminat parke döşeme işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Kesin fiyat; ücretsiz keşif testi sırasında ölçülen net metrekare, şap durumu, eşya varlığı ve süpürgelik seçimine göre verilir."
      },
      {
        question: "Maltepe'de eşyalı evlerde parke değişimi yapıyor musunuz?",
        answer: "Evet, eşyalarınızı özenle oda oda kaydırarak günlük yaşamınızı aksatmadan parke ve süpürgelik yenilemesi yapıyoruz."
      },
      {
        question: "Küçükyalı ve İdealtepe'de keşif hizmetiniz ücretli mi?",
        answer: "Hayır, Maltepe'nin tüm mahallelerine ücretsiz yerinde keşif yapıp şap durumunu inceledikten sonra net teklif sunuyoruz."
      },
      {
        question: "Maltepe sahil kesiminde parke kabarmaması için neye dikkat ediyorsunuz?",
        answer: "Şap nem ölçümü yapıyor, nem bariyerli şilte seriyor ve tüm duvar diplerinde 8–12 mm genleşme boşluğu bırakarak sıkışmaya bağlı kabarmayı önlüyoruz."
      },
      {
        question: "Standart bir Maltepe dairesi kaç günde teslim edilir?",
        answer: "Zemini hazır 80–100 m² boş bir dairenin laminat parke ve süpürgelik montajını genellikle 1 iş günü içinde tamamlayıp teslim ediyoruz."
      }
    ]
  },
  "kartal": {
    slug: "kartal",
    name: "Kartal",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Kartal Parke Ustası & Parkeci | Aynı Gün Ücretsiz Keşif",
    metaDescription: "Kartal Kordonboyu, Soğanlık, Yakacık, Cevizli ve Atalar'da garantili parke ustası. Laminat parke döşeme, 45° lake süpürgelik ve tamir için ücretsiz keşif.",
    customH1Text: "Kartal Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Kordonboyu ve Atalar sahil şeridinde deniz nemine karşı buhar bariyerli şilte ve parafin korumalı derzli parke; Soğanlık, Karlıktepe, Cevizli ve Yakacık hattında kentsel dönüşümle yenilenen yeni nesil sitelerde akustik şilte ve 8–10 cm lake süpürgelik uygulamaları.",
    neighborhoods: [
      'Kordonboyu', 'Atalar', 'Petrol İş', 'Karlıktepe', 'Soğanlık Yeni', 'Soğanlık Orta',
      'Uğur Mumcu', 'Cevizli', 'Çavuşoğlu', 'Yakacık Yeni', 'Yakacık Çarşı', 'Hürriyet',
      'Esentepe', 'Orhantepe', 'Topselvi', 'Yalı'
    ],
    intro: "Kartal'ın Kordonboyu sahil hattından Soğanlık, Yakacık, Uğur Mumcu, Cevizli ve Atalar'a kadar kentsel dönüşümle yenilenen modern sitelerinde ve mevcut apartman dairelerinde uzman parke döşeme çözümleri sunuyoruz. Kartal parke ustası ekibimiz; 8mm, 10mm ve 12mm derzli/derzsiz laminat parke montajı, 45° gönye kesim lake süpürgelik, eski parke sökümü ve kabaran parke tamiri alanında titiz işçilik ve yerinde ücretsiz keşif hizmeti verir.",
    neighbors: [
      { name: "Pendik", slug: "pendik", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Sancaktepe", slug: "sancaktepe", region: "istanbul" },
      { name: "Sultanbeyli", slug: "sultanbeyli", region: "istanbul" },
      { name: "Tuzla", slug: "tuzla", region: "istanbul" }
    ],
    highlights: [
      "Kartal merkez, Soğanlık, Yakacık, Cevizli ve tüm mahallelere yerinde ücretsiz keşif",
      "Kordonboyu sahil nemine uygun buhar bariyerli şilte ve 8–12 mm genleşme payı standardı",
      "Kentsel dönüşüm ve eşyalı dairelerde 45° gönye süpürgelik işçiliği ve temiz teslimat"
    ],
    servicesDetail: [
      {
        title: "Kartal Laminat Parke Döşeme",
        desc: "Kartal'daki yeni site ve yenileme daireleri için AC4/AC5 32. ve 33. sınıf derzli veya derzsiz laminat parke montajı. Lazer ölçüm ve doğru kilit yerleşimiyle sessiz, uzun ömürlü zeminler.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Kartal Süpürgelik Montajı",
        desc: "6 cm, 8 cm ve 10 cm beyaz lake, MDF veya suya dayanıklı polimer süpürgeliklerin 45 derece gönye kesimle duvar köşelerine sıfır oturtulması.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Kartal Parke Tamiri ve Lokal Onarım",
        desc: "Sahil nemi veya yetersiz dilatasyon nedeniyle kabaran, gıcırdayan ya da su hasarı gören parkelerin komple sökülmeden lokal tamiri ve parça değişimi.",
        link: "/hizmetler/parke-tamiri"
      },
      {
        title: "Kartal Eski Parke Sökümü ve Zemin Hazırlığı",
        desc: "Tadilat sürecindeki Kartal dairelerinde eski laminat, halıfleks veya yapışkanlı parkelerin sökümü, harç kazıma, moloz çuvallama ve şap kontrolü.",
        link: "/hizmetler/eski-parke-sokumu"
      }
    ],
    processSteps: [
      {
        title: "1. Ücretsiz Keşif ve Mastar Kontrolü",
        desc: "Kartal'daki adresinize gelerek lazer metre ile net metrekare ölçümü yapar, şapın düzlüğünü ve nem durumunu kontrol ederiz."
      },
      {
        title: "2. Eski Zemin Temizliği ve Şilte Serimi",
        desc: "Zemindeki harç kalıntıları temizlenir; sahil nemini ve adımlama sesini kesen 2–3 mm kapalı hücreli nem bariyerli şilte serilir."
      },
      {
        title: "3. Kilitli Parke Döşeme ve Dilatasyon",
        desc: "Doğal ışık yönüne uygun dizilimle parkeler kilitlenir. Kabarmayı önlemek için duvar diplerinde 8–12 mm genleşme payı bırakılır."
      },
      {
        title: "4. 45° Gönye Süpürgelik ve Eşik Profilleri",
        desc: "Seçilen lake veya MDF süpürgelikler gönye testere ile boşluksuz kesilip monte edilir; seramik geçişlerine uygun kot çıtaları takılır."
      },
      {
        title: "5. Kapı Kontrolü ve Temiz Teslim",
        desc: "Kapı altı sürtmeleri kontrol edilir, kesim atıkları çuvallanır ve zemin tertemiz şekilde teslim edilir."
      }
    ],
    priceFactors: [
      "Toplam Metrekare: Kartal'daki daire veya ofisin net alanı arttıkça birim m² işçilik bedeli daha avantajlı hale gelir.",
      "Boş / Eşyalı Daire Durumu: Eşyalı evlerde mobilyaların oda oda kaydırılarak korunması ek iş gücü gerektirir.",
      "Eski Parke Sökümü ve Şap Hazırlığı: Mevcut zemin sökümü, çivi temizliği ve lokal tesviye ihtiyacı maliyeti etkiler.",
      "Süpürgelik Tipi ve Tül Metresi: Standart süpürgelik ile 8–10 cm lake MDF gönye kesimli süpürgelik işçiliği farklıdır.",
      "Kat ve Asansör Erişimi: Özellikle asansörsüz eski apartmanlarda malzeme taşıma planlaması keşifte netleştirilir."
    ],
    faqs: [
      {
        question: "Kartal'da parke döşeme işlemi kaç günde tamamlanır?",
        answer: "Kartal genelinde standart 80–100 m² boş bir dairenin laminat parke döşeme ve süpürgelik montajını genellikle 1 iş günü içinde tamamlayıp teslim ediyoruz."
      },
      {
        question: "Kartal Soğanlık, Yakacık, Cevizli ve Kordonboyu'na ücretsiz keşif geliyor musunuz?",
        answer: "Evet, Kartal'ın tüm mahallelerine ücretsiz yerinde keşif hizmeti sunuyoruz. Lazer metre ile ölçüm alıp şap durumunu inceledikten sonra net işçilik teklifi veriyoruz."
      },
      {
        question: "Kartal'da metrekare parke işçilik fiyatları nasıl hesaplanır?",
        answer: "Fiyatlar net metrekare, süpürgelik tül metresi, dairenin eşyalı veya boş olması ve eski parke söküm ihtiyacına göre belirlenir. Keşif sonrası sürpriz ek masraf çıkmaz."
      },
      {
        question: "Kordonboyu ve Atalar sahil kesiminde hangi parkeyi önerirsiniz?",
        answer: "Sahil hattındaki yüksek bağıl nem nedeniyle kenarları parafin korumalı AC4/32. sınıf suya dirençli laminat parke veya mutfak/antre alanları için %100 suya dayanıklı SPC zemin öneriyoruz."
      },
      {
        question: "Kartal'da eşyalı evde parke değişimi yapıyor musunuz?",
        answer: "Evet, evi tamamen boşaltmanıza gerek kalmadan mobilyaları oda oda dikkatlice kaydırarak parke ve süpürgelik yenilemesi yapıyoruz."
      },
      {
        question: "Kartal'da sadece tek oda parke veya süpürgelik montajı için geliyor musunuz?",
        answer: "Evet, tek oda laminat değişimi, kabaran parke tamiri, kapı geçiş profili ve lake süpürgelik yenileme işleriniz için de Kartal genelinde hizmet veriyoruz."
      }
    ]
  },
  "pendik": {
    slug: "pendik",
    name: "Pendik",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    housingNotes: "Kurtköy ve Yenişehir bölgesinde yerden ısıtmalı yeni site ve villa tipi konutlar; Batı Mahallesi, Kaynarca ve Güzelyalı sahil hattında eski apartmanlar ve nem bariyerli şilte ihtiyacı.",
    metaTitle: "Pendik Parke Ustası & Parkeci | Aynı Gün Ücretsiz Keşif",
    metaDescription: "Pendik Kurtköy, Yenişehir, Kaynarca ve Batı Mahallesi'nde garantili parke ustası. Laminat parke döşeme (150–250 TL/m²), süpürgelik ve tamir için hemen arayın.",
    customH1Text: "Pendik Parke Ustası ve Laminat Parke Döşeme",
    intro: "Pendik genelinde Batı Mahallesi sahil kesiminden Kurtköy, Yenişehir, Çamlık ve Kaynarca'ya kadar konut, ofis ve villa projelerinde uzman parke döşeme çözümleri sunuyoruz. Pendik parke ustası ekibimiz; 8mm, 10mm ve 12mm derzli laminat parke, 6-10 cm lake süpürgelik montajı, kabaran parke tamiri ve eski zemin yenileme alanında titiz usta işçiliği sağlar. Yerinde ücretsiz keşif yaparak net metraj ve şeffaf işçilik teklifi veriyoruz.",
    neighbors: [
      { name: "Kartal", slug: "kartal", region: "istanbul" },
      { name: "Tuzla", slug: "tuzla", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Sultanbeyli", slug: "sultanbeyli", region: "istanbul" },
      { name: "Gebze", slug: "gebze", region: "kocaeli" }
    ],
    highlights: [
      "Pendik merkez, Kurtköy ve tüm mahallelere yerinde ücretsiz keşif ve numune desteği",
      "Kilit sistemini koruyan 8-12 mm duvar genleşme payı ve nem bariyerli kapalı hücreli şilte serimi",
      "Köşe birleşimlerinde 45° gönye kesimli 1. sınıf süpürgelik işçiliği ve temiz teslimat"
    ],
    servicesDetail: [
      {
        title: "Pendik Laminat Parke Döşeme",
        desc: "Yoğun kullanıma dayanıklı 32. ve 33. sınıf AC4/AC5 laminat parkelerin tozsuz ve nizami montajı. Derzli veya derzsiz modellerde neme dayanıklı HDF kilit sistemiyle uzun ömürlü zeminler.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Pendik Süpürgelik Montajı",
        desc: "6 cm, 8 cm ve 10 cm lake, ahşap veya MDF süpürgeliklerin hassas 45 derece gönye kesimle montajı. Duvar diplerindeki genleşme boşluklarını kusursuz şekilde kapatan estetik bitişler.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Pendik Parke Tamiri ve Bakımı",
        desc: "Su teması veya genleşme yetersizliğinden kabaran, şişen ve ses yapan parkelerin onarımı. Kilit hasarı görmüş panellerin lokal değişimi ve kapı altı sürtme ayarları.",
        link: "/hizmetler/parke-tamiri"
      },
      {
        title: "Pendik Parke Döşeme İşçilik Fiyatları",
        desc: "Pendik genelinde metrekareye, eşyalı/boş daire durumuna ve eski zemin hazırlığına göre şeffaf işçilik maliyetleri. Sürpriz ek maliyet olmadan yerinde net fiyatlandırma.",
        link: "/parke-doseme-fiyatlari"
      }
    ],
    processSteps: [
      {
        title: "1. Zemin Hazırlığı ve Kot Kontrolü",
        desc: "Mevcut şapın veya eski zeminin 2 metrelik mastar ile düzlüğü ve nem seviyesi ölçülür. 2 mm üzerindeki kot sapmaları traşlanır veya doldurulur; yüzey tozdan arındırılır."
      },
      {
        title: "2. Nem Bariyeri ve Akustik Şilte Serimi",
        desc: "Betondan gelebilecek nemi kesmek ve adımlama seslerini yutmak amacıyla 2-3 mm yüksek yoğunluklu kapalı hücreli şilte serilir."
      },
      {
        title: "3. Kilitli Sistem Montajı ve Genleşme Boşluğu",
        desc: "Parkeler ışık açısına uygun yönde döşenir. Mevsimsel ortam nemi genleşmelerine karşı tüm duvar diplerinde 8-12 mm dilatasyon boşluğu bırakılarak kabarma riski önlenir."
      },
      {
        title: "4. Süpürgelik ve Eşik Profillerinin Takılması",
        desc: "Köşe birleşimleri 45 derecelik gönye testere ile kesilerek boşluksuz monte edilir. Islak hacim veya seramik geçişlerine uygun kot profilleri sabitlenir."
      },
      {
        title: "5. Temiz Teslimat ve Müşteri Kabulü",
        desc: "Uygulama sonrası montaj atıkları temizlenir, müşterimizle birlikte tüm zemin ve kapı altı geçişleri kontrol edilerek eksiksiz teslim edilir."
      }
    ],
    priceFactors: [
      "Metrekare Büyüklüğü: Toplam alan arttıkça m² birim işçilik fiyatı daha ekonomik hale gelir.",
      "Mekan Durumu (Eşyalı / Boş): Eşyalı evlerde mobilyaların oda içinde kaydırılması ekstra iş gücü ve mesai gerektirir.",
      "Zemin Düzlüğü ve Altyapı: Eski halıfleks veya parke sökümü, şap tamiri ve zemin tesviye ihtiyacı süreyi ve işçiliği etkiler.",
      "Süpürgelik Türü ve Yüksekliği: Standart plastik süpürgelik ile 8-10 cm beyaz lake MDF süpürgelik gönye kesim montaj işçiliği farklıdır.",
      "Kat ve Asansör Durumu: Parke ve süpürgelik paketlerinin kata taşınması operasyonel bir faktördür."
    ],
    neighborhoods: [
      "Kurtköy", "Yenişehir", "Batı Mahallesi", "Kaynarca", "Çamlık", "Güzelyalı",
      "Doğu Mahallesi", "Velibaba", "Yayalar", "Fevzi Çakmak", "Esenyalı", "Şeyhli",
      "Kavakpınar", "Harmandere", "Sapanbağları", "Bahçelievler", "Yeşilbağlar", "Dumlupınar"
    ],
    faqs: [
      {
        question: "Pendik'te laminat parke döşeme işlemi ne kadar sürer?",
        answer: "Pendik bölgesindeki ortalama 80-100 m² standart boş bir dairenin laminat parke döşeme ve süpürgelik montajını profesyonel usta ekibimizle genellikle 1 iş günü içerisinde tamamlayıp teslim ediyoruz. Zemin düzeltme veya eşyalı mekanlarda süre keşif sonrası netleşir."
      },
      {
        question: "Kurtköy, Yenişehir ve diğer Pendik mahallelerine keşif hizmetiniz ücretli mi?",
        answer: "Hayır, Pendik'in tüm mahallelerinde yerinde keşif hizmetimiz tamamen ücretsizdir. Numunelerimizle gelerek alanınızı lazer metre ile ölçüyor, şap durumunu inceliyor ve kesin fiyat teklifimizi sunuyoruz."
      },
      {
        question: "Pendik'te eşyalı evlerde parke değişimi yapıyor musunuz?",
        answer: "Evet, Pendik genelinde eşyalı dairelerde de parke yenileme yapıyoruz. Odadaki mobilyaları dikkatle odaya kaydırarak zemini yeniliyor ve işlemi tamamladıktan sonra eşyaları yerine yerleştiriyoruz."
      },
      {
        question: "Kabaran veya gıcırdayan parkeler için komple değişim şart mı, tamir yapılır mı?",
        answer: "Genellikle komple değişime gerek kalmaz. Kabarma çoğunlukla duvar kenarlarında 8-12 mm genleşme payı bırakılmamasından kaynaklanır. Kenar dilatasyon payını traşlayarak açıp hasarlı kilitli parçaları lokal olarak değiştirerek parkenizi kurtarıyoruz."
      },
      {
        question: "Pendik parke döşeme işçilik fiyatları nasıl belirlenir?",
        answer: "Fiyatlar döşenecek alanın net metrekaresine, evin eşyalı olup olmamasına, eski parke söküm ihtiyacına ve seçilen süpürgelik tipine göre belirlenir. Net maliyet için ücretsiz keşif talep edebilir veya sitemizdeki hesaplama modülünü kullanabilirsiniz."
      },
      {
        question: "Pendik sahil hattı (Batı Mah.) ile Kurtköy arasındaki nem farkı parke seçimini etkiler mi?",
        answer: "Evet. Sahil hattındaki yüksek ortam nemi için parafin korumalı HDF kilit sistemine sahip AC4 sınıfı parkeler önerilir. Kurtköy ve Yenişehir gibi yüksek kesimlerdeki yerden ısıtmalı yeni binalarda ise termal geçirgenliği onaylı delikli/folyolu şilteler tercih edilmelidir."
      },
      {
        question: "Pendik'te sadece tek oda veya süpürgelik değişimi gibi küçük işlere geliyor musunuz?",
        answer: "Evet, Pendik merkez ve tüm çevre mahallelerde tek oda parke yenileme, balkon geçiş profili montajı, lokal kabarma onarımı ve lake süpürgelik değişimi gibi ihtiyaçlarınız için de mobil servis sağlıyoruz."
      }
    ]
  },
  "tuzla": {
    slug: "tuzla",
    name: "Tuzla",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Tuzla Parke Ustası & Parkeci | Aynı Gün Ücretsiz Keşif",
    metaDescription: "Tuzla Aydınlı, Postane, Yayla, İçmeler ve Tepeören'de garantili parke ustası. Neme dayanıklı laminat parke döşeme, süpürgelik ve tamir için ücretsiz keşif.",
    customH1Text: "Tuzla Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Marina, Postane ve Yayla sahil hattında deniz nemine karşı buhar bariyerli şilte ve suya dirençli derzli laminat; Tepeören ve Akfırat villalarında yerden ısıtma uyumlu geniş planklar ve 10 cm lake süpürgelik.",
    neighborhoods: ['Postane', 'Cami', 'İstasyon', 'Aydınlı', 'Yayla', 'Şifa', 'Mimarsinan', 'İçmeler', 'Tepeören', 'Akfırat', 'Orhanlı'],
    intro: "Tuzla Marina ve Postane sahilinden Aydınlı, Yayla, İçmeler, Şifa ve Tepeören–Akfırat villa sitelerine kadar tüm konut ve ticari alanlarda profesyonel parke döşeme hizmeti veriyoruz. Kocaeli Gebze sınırına komşu konumuyla Tuzla parke ustası ekibimiz; neme dirençli AGT, Çamsan, Vario ve Floorpan laminat parkelerin montajı, yerden ısıtmalı zemin uygulamaları ve lake süpürgelik işçiliğinde yerinde ücretsiz keşif sunar.",
    neighbors: [
      { name: "Pendik", slug: "pendik", region: "istanbul" },
      { name: "Çayırova", slug: "cayirova", region: "kocaeli" },
      { name: "Gebze", slug: "gebze", region: "kocaeli" },
      { name: "Darıca", slug: "darica", region: "kocaeli" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Postane, Aydınlı, İçmeler, Tepeören ve tüm Tuzla mahallelerine ücretsiz keşif",
      "Marina sahil nemine karşı kapalı hücreli bariyer şilte ve parafinli derzli parkeler",
      "Tepeören villalarında yerden ısıtma uyumlu termal şilte ve 45° gönye süpürgelik"
    ],
    servicesDetail: [
      {
        title: "Tuzla Laminat Parke Döşeme",
        desc: "Konut ve site dairelerinde 8mm, 10mm ve 12mm suya dirençli AC4/AC5 laminat parkelerin doğru dilatasyonla temiz montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Tuzla Villa & Yerden Isıtma Parke",
        desc: "Tepeören ve Akfırat villaları için yüksek termal iletkenlikli delikli şilte eşliğinde geniş plank parke uygulamaları.",
        link: "/hizmetler/yerden-isitmali-zemin-parke"
      },
      {
        title: "Tuzla SPC & Suya Dayanıklı Zemin",
        desc: "Mutfak, kış bahçesi ve sahil yakını giriş holleri için %100 su geçirmez taş-polimer SPC vinil zemin kaplamaları.",
        link: "/hizmetler/pvc-lvt-spc-zemin"
      },
      {
        title: "Tuzla Süpürgelik & Parke Tamiri",
        desc: "8–10 cm beyaz lake süpürgelik montajı, kabaran parke kenar traşlaması ve lokal panel değişimi hizmeti.",
        link: "/hizmetler/parke-tamiri"
      }
    ],
    processSteps: [
      {
        title: "Keşif ve Nem Ölçümü",
        desc: "Tuzla'daki daire veya villanızda lazer metre ile ölçü alınır; sahil veya şap nemi ile yüzey düzlüğü yerinde test edilir."
      },
      {
        title: "Bariyerli veya Termal Şilte Serimi",
        desc: "Mekana göre yüksek yoğunluklu nem bariyerli şilte ya da yerden ısıtma uyumlu delikli termal şilte uygulanır."
      },
      {
        title: "Kilitli Montaj ve Genleşme Payı",
        desc: "Paneller ışık açısına göre kilitlenir; yaz-kış nem değişiminde şişme olmaması için kenarlarda 8–12 mm boşluk bırakılır."
      },
      {
        title: "45° Gönye Süpürgelik & Profiller",
        desc: "Lake veya suya dayanıklı polimer süpürgelikler gönye kesimle monte edilir, kapı eşik profilleri sabitlenir."
      },
      {
        title: "Son Kontrol ve Temiz Teslim",
        desc: "Kapı altı geçişleri ve kilit birleşimleri kontrol edilir, kesim artıkları çuvallanıp alan temiz teslim edilir."
      }
    ],
    priceFactors: [
      "Toplam Metrekare: Tuzla'daki villa veya dairenin net alanı büyüdükçe m² birim işçilik maliyeti daha avantajlı hale gelir.",
      "Eşyalı / Boş Durum: Eşyalı evlerde mobilyaların oda içinde kaydırılması ve korunması ek çalışma gerektirir.",
      "Eski Zemin Sökümü ve Şap: Mevcut kaplamanın sökülmesi, harç kazıma ve kot tesviyesi toplam bedeli etkiler.",
      "Süpürgelik & Termal Şilte: Lake süpürgelik yüksekliği (6–10 cm) ve özel ısı yalıtımlı şilte seçimi fiyatlamaya yansır.",
      "Kat ve Taşıma Durumu: Asansörsüz binalarda veya çok katlı villalarda kat içi dağıtım planlanır."
    ],
    faqs: [
      {
        question: "Tuzla'da parke döşeme işçilik fiyatları ne kadar?",
        answer: "Tuzla genelinde standart laminat parke döşeme işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Kesin fiyat; ücretsiz keşif sonrası şap durumu, metrekare, eşyalı/boş ev durumu ve süpürgelik metresine göre netleşir."
      },
      {
        question: "Tuzla Tepeören ve Akfırat villaları için hangi zeminleri öneriyorsunuz?",
        answer: "Geniş salonlar ve yerden ısıtmalı villalar için ısı iletkenliği onaylı 8–10 mm derzli laminat veya doğal ahşap lamine parkeleri delikli termal şilteyle uyguluyoruz."
      },
      {
        question: "Tuzla sahil ve Marina bölgesinde parke kabarması nasıl önlenir?",
        answer: "Montaj öncesi şap nemini ölçüp nem bariyerli şilte sererek ve duvar kenarlarında 8–12 mm genleşme boşluğu bırakarak nem kaynaklı kabarmaları önlüyoruz."
      },
      {
        question: "Aydınlı ve Şifa mahallelerine ücretsiz keşif yapıyor musunuz?",
        answer: "Evet, Tuzla'nın tüm mahallelerine ücretsiz keşif yapıyor, lazer metre ile net ölçüm ve şeffaf teklif sunuyoruz."
      },
      {
        question: "Tuzla'da mutfak veya girişler için suya dayanıklı parke yapıyor musunuz?",
        answer: "Evet, su temasının yoğun olduğu mutfak ve girişlerde ahşap lifi içermeyen %100 suya dayanıklı SPC zemin montajı gerçekleştiriyoruz."
      }
    ]
  },
  "umraniye": {
    slug: "umraniye",
    name: "Ümraniye",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Ümraniye Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Ümraniye Şerifali, Çakmak, Atakent ve Ihlamurkuyu'da uzman parke ustası. Konut ve ofis laminat parke döşeme, süpürgelik montajı için ücretsiz keşif.",
    customH1Text: "Ümraniye Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Şerifali, Atakent ve Çakmak yeni konut sitelerinde ses yalıtımlı temiz montaj ve lake süpürgelik; Alemdağ Caddesi, Tepeüstü ve Finans Merkezi çevresi ticari ofislerde AC5 yoğun trafik dayanımlı laminat ve LVT/SPC.",
    neighborhoods: ['Atakent', 'Atatürk', 'Çakmak', 'Ihlamurkuyu', 'Şerifali', 'Tepeüstü', 'Madenler', 'Armağanevler', 'İstiklal', 'Namık Kemal', 'Yamanevler'],
    intro: "Ümraniye'nin Şerifali, Çakmak, Atakent, Ihlamurkuyu ve Madenler'deki aile sitelerinden Alemdağ Caddesi ve Finans Merkezi çevresindeki ofis ve mağazalara kadar profesyonel zemin çözümleri sunuyoruz. AGT, Çamsan, Vario ve Floorpan laminat serilerinde AC4/AC5 dayanımlı parke döşeme, 45° gönye süpürgelik ve eski zemin yenileme işleriniz için Ümraniye parke ustası ekibimizle yerinde ücretsiz keşif sağlıyoruz.",
    neighbors: [
      { name: "Üsküdar", slug: "uskudar", region: "istanbul" },
      { name: "Ataşehir", slug: "atasehir", region: "istanbul" },
      { name: "Çekmeköy", slug: "cekmekoy", region: "istanbul" },
      { name: "Beykoz", slug: "beykoz", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Şerifali, Çakmak, Atakent, Ihlamurkuyu ve tüm Ümraniye mahallelerine ücretsiz keşif",
      "Konutlar için akustik ses yalıtımlı şilte, ofisler için AC5 tekerlekli sandalye dayanımı",
      "8–12 mm duvar genleşme payı ve 45° gönye süpürgelik ile temiz teslimat"
    ],
    servicesDetail: [
      {
        title: "Ümraniye Laminat Parke Döşeme",
        desc: "Boş veya eşyalı Ümraniye dairelerinde 8mm, 10mm ve 12mm derzli/derzsiz laminat parkelerin hızlı ve nizami montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Ümraniye Ofis & Mağaza Zeminleri",
        desc: "Finans Merkezi ve Tepeüstü çevresi iş yerleri için hafta sonu veya mesai dışı planlamalı 33. sınıf AC5 zemin döşeme.",
        link: "/hizmetler/ofis-ticari-zemin"
      },
      {
        title: "Ümraniye Süpürgelik Montajı",
        desc: "6, 8 ve 10 cm beyaz lake MDF veya PVC süpürgeliklerin köşelerde 45 derece gönye kesimle boşluksuz montajı.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Eski Zemin Sökümü & Tamir",
        desc: "Eski parke veya halıfleksin temiz sökümü, şap kontrolü, gıcırdayan ve kabaran parkelerin lokal tamiri.",
        link: "/hizmetler/parke-tamiri"
      }
    ],
    processSteps: [
      {
        title: "Lazer Ölçüm ve Şap Kontrolü",
        desc: "Ümraniye'deki adresinizde lazer metre ile net alan ölçülür, şap düzlüğü ve nem oranı yerinde incelenir."
      },
      {
        title: "Zemin Temizliği ve Şilte Serimi",
        desc: "Eski zemin artıkları temizlenir, daire veya ofis kullanımına uygun akustik veya nem bariyerli şilte serilir."
      },
      {
        title: "Kilitli Montaj ve Genleşme Payı",
        desc: "Paneller ışık açısına göre kilitlenir, duvar kenarlarında 8–12 mm dilatasyon boşluğu bırakılarak kabarma önlenir."
      },
      {
        title: "45° Gönye Süpürgelik ve Eşik",
        desc: "Süpürgelikler gönye testereyle hatasız kesilip monte edilir, oda ve koridor geçiş profilleri takılır."
      },
      {
        title: "Kontrol ve Temiz Teslimat",
        desc: "Kapı altı boşlukları kontrol edilir, kesim atıkları çuvallanıp mekan kullanıma hazır teslim edilir."
      }
    ],
    priceFactors: [
      "Net Metrekare: Ümraniye'deki konut veya ofis büyüdükçe m² birim işçilik bedeli daha ekonomik hale gelir.",
      "Eşyalı / Boş Mekan: Eşyalı dairelerde mobilyaların oda oda kaydırılarak korunması ek işçilik gerektirir.",
      "Söküm ve Zemin Hazırlığı: Eski parke sökümü, yapışkan temizliği ve şap düzeltme ihtiyacı maliyete yansır.",
      "Süpürgelik Yüksekliği ve Tipi: Standart süpürgelik ile 8–10 cm lake MDF gönye işçiliği arasında fark vardır.",
      "Ofis Çalışma Takvimi: Ticari projelerde akşam veya hafta sonu çalışma planı keşifte belirlenir."
    ],
    faqs: [
      {
        question: "Ümraniye'de parke döşeme işçilik fiyatları ne kadardır?",
        answer: "Ümraniye genelinde standart laminat parke döşeme işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Kesin tutar ücretsiz keşifteki alan ölçümü, zemin durumu ve süpürgelik metrajına göre netleştirilir."
      },
      {
        question: "Ofis zeminleri için mesai saatleri dışında montaj yapıyor musunuz?",
        answer: "Evet, Ümraniye ve Finans Merkezi çevresindeki iş yerlerinin çalışmasını aksatmamak için akşam veya hafta sonu montaj planlaması yapabiliyoruz."
      },
      {
        question: "Şerifali ve Çakmak sitelerinde keşif ücretli mi?",
        answer: "Hayır, Ümraniye'nin tüm mahallelerine ücretsiz keşif yapıyor, lazer ölçüm sonrası şeffaf fiyat teklifi sunuyoruz."
      },
      {
        question: "Eski apartman zeminlerinde gıcırdama veya çökme önlenebilir mi?",
        answer: "Evet, montaj öncesi 2 metrelik mastar ile kot farkları tespit edilir, gereken noktalarda tesviye veya uygun şilte desteği sağlanarak gıcırdama önlenir."
      },
      {
        question: "Ümraniye'de kabaran parke tamiri veya tek oda değişimi yapıyor musunuz?",
        answer: "Evet, sadece tek oda laminat yenileme, lokal şişme/kabarma tamiri ve lake süpürgelik değişimi işleri için de hizmet veriyoruz."
      }
    ]
  },
  "cekmekoy": {
    slug: "cekmekoy",
    name: "Çekmeköy",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Çekmeköy Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Çekmeköy Taşdelen, Alemdağ, Madenler ve Mimar Sinan'da parke ustası. Villa ve site daireleri için laminat parke döşeme ve süpürgelik montajı.",
    housingNotes: "Taşdelen ve Alemdağ'daki orman kenarı villa sitelerinde nem bariyerli ısı yalıtımlı şilte; yeni site dairelerinde yerden ısıtmaya uyumlu derzli laminat parke.",
    neighborhoods: ['Taşdelen', 'Alemdağ', 'Mimar Sinan', 'Mehmet Akif', 'Hamidiye', 'Merkez', 'Çamlık', 'Ekşioğlu', 'Nişantepe', 'Ömerli'],
    intro: "Çekmeköy'ün doğayla iç içe villa siteleri, Alemdağ ve Taşdelen bölgesindeki modern konutları için estetik parke uygulamaları yapıyoruz. Orman havasının nem dengesini gözeten yalıtımlı şilteler ve yüksek kaliteli laminat parkelerle zeminlerinizi koruyoruz. Çekmeköy parke ustası hizmetimizle yaşam alanlarınıza değer katıyoruz.",
    neighbors: [
      { name: "Ümraniye", slug: "umraniye", region: "istanbul" },
      { name: "Sancaktepe", slug: "sancaktepe", region: "istanbul" },
      { name: "Beykoz", slug: "beykoz", region: "istanbul" },
      { name: "Şile", slug: "sile", region: "istanbul" }
    ],
    highlights: [
      "Taşdelen ve Alemdağ villa projelerine uygun ahşap dokulu parkeler",
      "Doğal yalıtım sağlayan mantar ve kapron şilte uygulamaları",
      "Garantili işçilik ve ücretsiz yerinde katalog inceleme"
    ],
    faqs: [
      {
        question: "Müstakil evlerde parke altı yalıtımı nasıl yapılmalıdır?",
        answer: "Zeminden gelebilecek soğuk ve nemi kesmek için 5mm kapron veya alüminyum folyolu bariyerli şilteler kullanıyoruz."
      }
    ]
  },
  "sancaktepe": {
    slug: "sancaktepe",
    name: "Sancaktepe",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Sancaktepe Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Sancaktepe Samandıra, Sarıgazi, Yenidoğan ve Abdurrahmangazi'de parke ustası. Yeni site ve daireler için laminat parke döşeme ve ücretsiz keşif.",
    customH1Text: "Sancaktepe Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Samandıra, Sarıgazi, Abdurrahmangazi ve Yenidoğan'daki yeni teslim site projelerinde şap nem ölçümü sonrası kilitli laminat montajı; eski dairelerde eski parke sökümü, lokal tesviye ve 45° gönye süpürgelik.",
    neighborhoods: ['Abdurrahmangazi', 'Akpınar', 'Atatürk', 'Emek', 'Eyüp Sultan', 'Fatih', 'Hilal', 'İnönü', 'Kemal Türkler', 'Meclis', 'Merve', 'Osmangazi', 'Safa', 'Sarıgazi', 'Veysel Karani', 'Yenidoğan'],
    intro: "Sancaktepe'nin Samandıra, Sarıgazi, Abdurrahmangazi, Osmangazi ve Yenidoğan mahallelerindeki yeni teslim sitelerden yenilenen aile apartmanlarına kadar her mekanda kaliteli laminat parke döşeme hizmeti veriyoruz. Sancaktepe parke ustası ekibimiz; montaj öncesi şap nem/düzlük kontrolü, AGT, Çamsan, Vario ve Floorpan seri parkelerin döşenmesi, lake süpürgelik montajı ve eski zemin sökümü için ücretsiz keşif sunar.",
    neighbors: [
      { name: "Çekmeköy", slug: "cekmekoy", region: "istanbul" },
      { name: "Ataşehir", slug: "atasehir", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Kartal", slug: "kartal", region: "istanbul" },
      { name: "Sultanbeyli", slug: "sultanbeyli", region: "istanbul" },
      { name: "Anadolu Yakası", slug: "anadolu-yakasi", region: "istanbul" }
    ],
    highlights: [
      "Samandıra, Sarıgazi, Osmangazi ve tüm Sancaktepe'ye yerinde ücretsiz keşif",
      "Yeni teslim dairelerde şap nem ve mastar düzlük testi sonrası güvenli montaj",
      "45° gönye kesimli süpürgelik, kapı altı kontrolü ve temiz teslimat"
    ],
    servicesDetail: [
      {
        title: "Sancaktepe Laminat Parke Döşeme",
        desc: "8mm, 10mm ve 12mm derzli/derzsiz laminat parkelerin 8–12 mm genleşme payı ve nem bariyerli şilte ile döşenmesi.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Sancaktepe Süpürgelik Montajı",
        desc: "6–10 cm beyaz lake, MDF ve PVC süpürgeliklerin köşe birleşimlerinde 45 derece gönye kesimli estetik uygulaması.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Sancaktepe Eski Parke Sökümü",
        desc: "Tadilattaki evlerde yıpranmış parke veya halıflekslerin sökümü, çivi/harç kazıma ve moloz çuvallama.",
        link: "/hizmetler/eski-parke-sokumu"
      },
      {
        title: "Sancaktepe Parke Tamiri",
        desc: "Yetersiz dilatasyon veya su teması yüzünden kabaran ve açılan parkelerin lokal tamiri ve parça değişimi.",
        link: "/hizmetler/parke-tamiri"
      }
    ],
    processSteps: [
      {
        title: "Lazer Ölçüm ve Şap Nem Testi",
        desc: "Sancaktepe'deki adresinizde lazer metre ile ölçüm yapılır; yeni veya mevcut şapın nemi ve mastar düzlüğü kontrol edilir."
      },
      {
        title: "Temizlik ve Şilte Serimi",
        desc: "Şap üzerindeki harç tümsekleri temizlenir, yüksek yoğunluklu kapalı hücreli nem bariyerli şilte serilir."
      },
      {
        title: "Kilitli Montaj ve Dilatasyon",
        desc: "Parkeler ışık açısına uygun dizilir ve duvar diplerinde mevsimsel kabarmaya karşı 8–12 mm boşluk bırakılır."
      },
      {
        title: "Gönye Süpürgelik & Eşik Profilleri",
        desc: "Seçilen süpürgelikler 45° gönye kesimle monte edilir, ıslak hacim geçişlerine kot profilleri sabitlenir."
      },
      {
        title: "Kapı Kontrolü ve Temiz Teslim",
        desc: "Kapı kanatlarının zemine sürtmediği doğrulanır, kesim atıkları toplanarak daire temiz teslim edilir."
      }
    ],
    priceFactors: [
      "Net Metrekare: Sancaktepe'deki daire veya dükkanın alanı arttıkça birim m² işçilik bedeli daha avantajlı hale gelir.",
      "Boş / Eşyalı Daire: Eşyalı evlerde mobilyaların oda oda kaydırılması ek iş gücü gerektirir.",
      "Eski Zemin Sökümü ve Şap: Mevcut parke sökümü, harç kazıma veya şap tesviye ihtiyacı maliyeti etkiler.",
      "Süpürgelik Yüksekliği ve Tipi: Standart süpürgelik ile 8–10 cm lake MDF gönye işçiliği farklıdır.",
      "Kat ve Asansör Durumu: Asansörsüz yapılarda paketlerin kata taşınması keşifte değerlendirilir."
    ],
    faqs: [
      {
        question: "Sancaktepe'de parke döşeme işçilik fiyatları ne kadardır?",
        answer: "Sancaktepe genelinde standart laminat parke montaj işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Kesin tutar ücretsiz keşif sonrası şap durumu, net metrekare ve süpürgelik seçimine göre belirlenir."
      },
      {
        question: "Yeni inşaat dairelerde şap kurumadan parke yapılır mı?",
        answer: "Hayır. Yeni teslim sitelerde mutlaka nem kontrolü yapıp şapın yeterince kuruduğundan emin olduktan sonra nem bariyerli şilte ile montaja geçiyoruz."
      },
      {
        question: "Samandıra ve Sarıgazi'de eşyalı evde parke değişimi yapıyor musunuz?",
        answer: "Evet, eşyalarınızı zarar vermeden oda oda kaydırarak evinizi boşaltmanıza gerek kalmadan zemini yeniliyoruz."
      },
      {
        question: "Standart bir Sancaktepe dairesinde montaj kaç günde biter?",
        answer: "Zemin hazırlığı tamamlanmış 80–100 m² boş bir dairede laminat parke ve süpürgelik montajını genellikle 1 iş gününde tamamlıyoruz."
      },
      {
        question: "Sancaktepe'de süpürgelik değişimi veya tek oda tamiri için geliyor musunuz?",
        answer: "Evet, tek oda laminat döşeme, kabaran parke tamiri ve lake süpürgelik yenileme işleri için de servis veriyoruz."
      }
    ]
  },
  "sultanbeyli": {
    slug: "sultanbeyli",
    name: "Sultanbeyli",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Sultanbeyli Parke Ustası & Parkeci | Ücretsiz Keşif",
    metaDescription: "Sultanbeyli Hasanpaşa, Battalgazi, Mehmet Akif ve Abdurrahmangazi'de garantili parke ustası. Uygun fiyatlı laminat parke döşeme, süpürgelik ve tamir.",
    housingNotes: "Aile apartmanları ve ticari dükkan yenilemelerinde eski zemin sökümü, şap düzeltme ve 8mm–10mm yüksek dayanımlı laminat parke montajı.",
    neighborhoods: ['Abdurrahmangazi', 'Adil', 'Ahmet Yesevi', 'Akşemsettin', 'Battalgazi', 'Fatih', 'Hamidiye', 'Hasanpaşa', 'Mecidiye', 'Mehmet Akif', 'Mimar Sinan', 'Necip Fazıl', 'Orhangazi', 'Turgut Reis', 'Yavuz Selim'],
    intro: "Sultanbeyli genelinde ev ve dükkan yenilemelerinde bütçe dostu, sağlam ve şık parke döşeme hizmetleri sağlıyoruz. Hasanpaşa, Battalgazi ve Mehmet Akif mahallelerinde kaliteli yerli ve ithal parke seçeneklerini ayağınıza getiriyoruz. Sultanbeyli parke ustası tecrübemizle uzun ömürlü zeminler inşa ediyoruz.",
    neighbors: [
      { name: "Sancaktepe", slug: "sancaktepe", region: "istanbul" },
      { name: "Pendik", slug: "pendik", region: "istanbul" },
      { name: "Kartal", slug: "kartal", region: "istanbul" }
    ],
    highlights: [
      "Her bütçeye hitap eden 8mm ve 10mm dayanıklı laminat alternatifleri",
      "Kısa sürede tamamlanan temiz ve titiz montaj",
      "Şeffaf ve sürprizsiz maliyetlendirme"
    ],
    faqs: [
      {
        question: "Dükkan veya iş yeri zeminleri için hangi parke uygundur?",
        answer: "Yoğun ayak trafiğine karşı dayanıklı 32. ve 33. sınıf ticari laminat parkeleri tavsiye ediyoruz."
      }
    ]
  },
  "beykoz": {
    slug: "beykoz",
    name: "Beykoz",
    region: "Anadolu Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Beykoz Parke Ustası | Villa & Laminat Parke Döşeme",
    metaDescription: "Beykoz Kavacık, Acarkent, Riva ve Çubuklu'da parke ustası. Villa lamine/masif parke, laminat döşeme ve süpürgelik montajı için ücretsiz keşif.",
    housingNotes: "Acarkent, Beykoz Konakları ve Riva villalarında geniş ebatlı derzli laminat, lamine ve balıksırtı montaj; Kavacık plazalarında akustik ticari zemin uygulamaları.",
    neighborhoods: ['Kavacık', 'Acarlar (Acarkent)', 'Çubuklu', 'Kanlıca', 'Paşabahçe', 'Riva', 'Göksu', 'Anadolu Hisarı', 'Soğuksu', 'Tokatköy'],
    intro: "Beykoz'un eşsiz yalıları, Riva ve Acarkent'teki prestijli villalarından Kavacık'taki modern ofislere kadar geniş yelpazede parke ustası hizmeti sunuyoruz. Boğaziçi ve Karadeniz ikliminin neme açık yapısında özel izolasyonlu taban uygulamalarıyla ahşabın ömrünü uzatıyoruz. Beykoz parke döşeme çalışmalarımızda lüks ve zarafeti bir arada sunuyoruz.",
    neighbors: [
      { name: "Üsküdar", slug: "uskudar", region: "istanbul" },
      { name: "Ümraniye", slug: "umraniye", region: "istanbul" },
      { name: "Çekmeköy", slug: "cekmekoy", region: "istanbul" },
      { name: "Şile", slug: "sile", region: "istanbul" }
    ],
    highlights: [
      "Acarkent ve Riva villaları için lüks masif, lamine ve chevron/balıksırtı parke uzmanlığı",
      "Yüksek neme karşı ekstra izolasyonlu şilte ve sızdırmazlık bantları",
      "Prestijli projelere özel mimari detay çözümleri"
    ],
    faqs: [
      {
        question: "Balıksırtı (Herringbone) parke montajı yapıyor musunuz?",
        answer: "Evet, özel geometrik kesim balıksırtı ve chevron parke döşemelerinde uzman ustalarımızla kusursuz montaj sağlıyoruz."
      }
    ]
  },
  "sile": {
    slug: "sile",
    name: "Şile",
    region: "Anadolu Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Şile'nin sahil evleri, yazlık villaları ve doğa içindeki ahşap konutlarında dayanıklı laminat ve lamine parke montajları gerçekleştiriyoruz. Kış aylarında boş kalan ve neme maruz kalan yazlıklarda kabarma yapmayan zemin sistemleri kuruyoruz. Şile parke ustası arayışınızda deneyimli ekibimizle her mevsim yanınızdayız.",
    neighbors: [
      { name: "Beykoz", slug: "beykoz", region: "istanbul" },
      { name: "Çekmeköy", slug: "cekmekoy", region: "istanbul" },
      { name: "Pendik", slug: "pendik", region: "istanbul" },
      { name: "Kandıra", slug: "kandira", region: "kocaeli" }
    ],
    highlights: [
      "Yazlık ve dağ evlerine özel rutubet önleyici alt zemin uygulaması",
      "Geniş teras ve kış bahçelerine uygun suya dirençli zeminler",
      "Hızlı teslimat ile yaz sezonuna hazırlık imkanı"
    ],
    faqs: [
      {
        question: "Kışın ısıtılmayan yazlıklarda parke zarar görür mü?",
        answer: "Doğru nem bariyeri ve genleşme boşlukları bırakılarak döşenen kaliteli laminat parkeler kış aylarından etkilenmez."
      }
    ]
  },
  "adalar": {
    slug: "adalar",
    name: "Adalar",
    region: "Anadolu Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Büyükada, Heybeliada, Kınalıada ve Burgazada'daki tarihi köşkler ve nostaljik evler için hassas parke yenileme ve döşeme hizmeti sağlıyoruz. Adalar'ın deniz havası ve tarihi dokusuna uyumlu masif, lamine ve suya dayanıklı laminat parkeler uyguluyoruz. Adalar parke ustası olarak lojistik süreçleri organize ederek zeminlerinizi kusursuzca teslim ediyoruz.",
    neighbors: [
      { name: "Kadıköy", slug: "kadikoy", region: "istanbul" },
      { name: "Maltepe", slug: "maltepe", region: "istanbul" },
      { name: "Kartal", slug: "kartal", region: "istanbul" }
    ],
    highlights: [
      "Tarihi köşk zeminlerine zarar vermeyen profesyonel yenileme",
      "Adalar lojistiğine ve nakliye saatlerine uygun planlama",
      "Deniz tuzu ve neme dayanıklı üst sınıf zemin kaplamaları"
    ],
    faqs: [
      {
        question: "Adalar'a malzeme nakliyesi ve usta ulaşımı nasıl sağlanıyor?",
        answer: "Malzeme nakliyesini ve usta programını Adalar vapur ve nakliye seferlerine göre eksiksiz koordine ediyoruz."
      }
    ]
  },

  // --- İSTANBUL AVRUPA YAKASI ---
  "besiktas": {
    slug: "besiktas",
    name: "Beşiktaş",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Beşiktaş Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Beşiktaş Etiler, Levent, Bebek, Ortaköy ve Dikilitaş'ta uzman parke ustası. Laminat ve lamine parke döşeme, lake süpürgelik için ücretsiz keşif.",
    housingNotes: "Etiler, Levent ve Bebek'teki apartman ve rezidanslarda yüksek darbe sesi yalıtımlı akustik şilte, 10–12 mm derzli laminat ve 45° gönye lake süpürgelik.",
    neighborhoods: ['Etiler', 'Levent', 'Bebek', 'Ortaköy', 'Akatlar', 'Arnavutköy', 'Gayrettepe', 'Dikilitaş', 'Balmumcu', 'Ulus', 'Abbasağa'],
    intro: "Beşiktaş'ın Levent, Bebek, Etiler ve Ortaköy gibi prestijli semtlerinde lüks konutlar ve kurumsal ofisler için premium parke döşeme hizmeti sunuyoruz. Tarihi apartmanların mimari dokusuna uyumlu lamine, masif ve derzli parke seçeneklerimizle mekanlarınıza değer katıyoruz. Beşiktaş parke ustası kadromuz yüksek ses yalıtımı ve milimetrik işçilik standartlarıyla çalışır.",
    neighbors: [
      { name: "Şişli", slug: "sisli", region: "istanbul" },
      { name: "Sarıyer", slug: "sariyer", region: "istanbul" },
      { name: "Beyoğlu", slug: "beyoglu", region: "istanbul" },
      { name: "Üsküdar", slug: "uskudar", region: "istanbul" }
    ],
    highlights: [
      "Etiler, Levent ve Bebek bölgesinde aynı gün özel keşif ve numune sunumu",
      "Apartman yaşamına uygun yüksek ses izolasyonlu mantar şilte desteği",
      "Lamine ve balıksırtı parke uygulamalarında kusursuz köşe birleşimleri"
    ],
    faqs: [
      {
        question: "Eski apartman dairelerinde zemin ses yalıtımı nasıl sağlanır?",
        answer: "Parke altına yüksek yoğunluklu ses emici mantar veya kauçuk şilteler sererek alt kata giden darbe sesini %70'e kadar azaltıyoruz."
      }
    ]
  },
  "sisli": {
    slug: "sisli",
    name: "Şişli",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Şişli Parke Ustası | Laminat Parke & Ofis Zemin",
    metaDescription: "Şişli Nişantaşı, Bomonti, Mecidiyeköy ve Esentepe'de parke ustası. Konut ve ofis laminat parke döşeme, süpürgelik ve tamir için ücretsiz keşif.",
    housingNotes: "Nişantaşı ve Teşvikiye'nin yüksek tavanlı dairelerinde 10 cm lake süpürgelik ve akustik şilte; Bomonti ve Mecidiyeköy ofislerinde AC5 yoğun trafik zeminleri.",
    neighborhoods: ['Nişantaşı', 'Teşvikiye', 'Bomonti', 'Mecidiyeköy', 'Esentepe', 'Fulya', 'Kurtuluş', 'Feriköy', 'Halaskargazi', 'Pangaltı'],
    intro: "Şişli'nin Nişantaşı, Bomonti, Teşvikiye ve Mecidiyeköy bölgelerindeki yüksek tavanlı tarihi dairelerde ve modern rezidanslarda parke ustası hizmeti veriyoruz. Hem şık butik mağazalar hem de konforlu evler için çizilmeye dayanıklı modern zemin tasarımları oluşturuyoruz. Şişli parke döşeme ustalarımızla mekanlarınızı estetik ve konforla buluşturuyoruz.",
    neighbors: [
      { name: "Beşiktaş", slug: "besiktas", region: "istanbul" },
      { name: "Beyoğlu", slug: "beyoglu", region: "istanbul" },
      { name: "Kâğıthane", slug: "kagithane", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" }
    ],
    highlights: [
      "Nişantaşı ve Teşvikiye mimarisine uygun geniş süpürgelik ve lüks parkeler",
      "Ofis ve klinik zeminlerinde antistatik ve antibakteriyel parke çözümleri",
      "Tozsuz, temiz ve garantili uygulama"
    ],
    faqs: [
      {
        question: "Nişantaşı'ndaki eski ahşap zeminlerin üzerine direkt laminat yapılır mı?",
        answer: "Eski zemin düz ve sağlamsa şilte serilerek üzerine döşenebilir; eğrilik varsa düzeltme işlemi yapılması gerekir."
      }
    ]
  },
  "sariyer": {
    slug: "sariyer",
    name: "Sarıyer",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Sarıyer Parke Ustası | Villa & Laminat Parke Döşeme",
    metaDescription: "Sarıyer Zekeriyaköy, Maslak, İstinye, Tarabya ve Yeniköy'de parke ustası. Villa lamine/laminat parke döşeme ve süpürgelik montajı için ücretsiz keşif.",
    housingNotes: "Zekeriyaköy ve Tarabya villalarında geniş plank derzli laminat ve yerden ısıtma uyumlu termal şilte; Maslak ofislerinde mesai dışı hızlı montaj.",
    neighborhoods: ['Zekeriyaköy', 'Maslak', 'İstinye', 'Tarabya', 'Yeniköy', 'Emirgan', 'Reşitpaşa', 'Büyükdere', 'Maden', 'Ayazağa'],
    intro: "Sarıyer'in Zekeriyaköy, Tarabya, Yeniköy, Maslak ve İstinye bölgelerindeki lüks villa ve koru manzaralı konutlarında üst düzey parke döşeme hizmeti sağlıyoruz. Doğal ahşap dokulu lamine ve suya dayanıklı kaliteli laminat parkelerimizle villalarınıza sıcaklık katıyoruz. Sarıyer parke ustası ekibimiz, geniş metrekareli mekanlarda kusursuz derz hizalaması ve süpürgelik işçiliği sunar.",
    neighbors: [
      { name: "Beşiktaş", slug: "besiktas", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Beykoz", slug: "beykoz", region: "istanbul" }
    ],
    highlights: [
      "Zekeriyaköy ve Tarabya villalarına özel geniş ebatlı masif ve lamine parke",
      "Maslak plazalarında mesai dışı hızlı ofis zemin kaplamaları",
      "Yüksek nem ve zemin nemine karşı özel bariyerli şilte sistemleri"
    ],
    faqs: [
      {
        question: "Geniş salonlu villalarda genleşme çıtası kullanmak şart mı?",
        answer: "8-10 metreyi aşan açıklıklarda gizli genleşme profilleri uygulayarak parkenin ömrünü ve düzgünlüğünü koruyoruz."
      }
    ]
  },
  "bakirkoy": {
    slug: "bakirkoy",
    name: "Bakırköy",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Bakırköy Parke Ustası | Laminat Parke & Süpürgelik",
    metaDescription: "Bakırköy Ataköy, Florya, Yeşilköy ve Zuhuratbaba'da uzman parke ustası. Sahil nemine dayanıklı laminat parke döşeme ve süpürgelik için ücretsiz keşif.",
    housingNotes: "Ataköy, Florya ve Yeşilköy sahil hattında deniz nemine karşı buhar bariyerli şilte, suya dirençli AC4 laminat ve polimer/lake süpürgelik uygulamaları.",
    neighborhoods: ['Ataköy', 'Florya', 'Yeşilköy', 'Yeşilyurt', 'Zuhuratbaba', 'Kartaltepe', 'Osmaniye', 'Sakızağacı', 'Cevizlik', 'İncirli'],
    intro: "Bakırköy'ün Ataköy, Florya, Yeşilköy ve Zuhuratbaba semtlerindeki deniz havasına açık daire ve villalarında profesyonel parke montajı yapıyoruz. Sahil şeridinin neme maruz kalan yapısına dayanıklı AC4 sınıfı laminat parke ve lake süpürgelik kombinasyonlarıyla evinizi yeniliyoruz. Bakırköy parke ustası arayışınızda garantili işçilik sunuyoruz.",
    neighbors: [
      { name: "Küçükçekmece", slug: "kucukcekmece", region: "istanbul" },
      { name: "Bahçelievler", slug: "bahcelievler", region: "istanbul" },
      { name: "Zeytinburnu", slug: "zeytinburnu", region: "istanbul" }
    ],
    highlights: [
      "Ataköy ve Florya'da lüks daire tadilatlarına uygun parke modelleri",
      "Suya ve neme dayanıklı derzli laminat parke seçenekleri",
      "Ücretsiz yerinde keşif ve kartela inceleme"
    ],
    faqs: [
      {
        question: "Florya ve Yeşilköy gibi sahil bölgelerinde hangi süpürgelik tercih edilmeli?",
        answer: "Sudan ve nemden etkilenmeyen polimer veya suya dayanıklı lake süpürgelikler en uzun ömürlü çözümdür."
      }
    ]
  },
  "basaksehir": {
    slug: "basaksehir",
    name: "Başakşehir",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Başakşehir Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Başakşehir Kayaşehir ve Bahçeşehir'de parke ustası. Yerden ısıtmaya uyumlu laminat parke döşeme, süpürgelik montajı ve zemin yenileme için ücretsiz keşif.",
    housingNotes: "Bahçeşehir, Kayaşehir ve Başakşehir etaplarındaki yeni nesil sitelerde yerden ısıtmaya tam uyumlu delikli termal şilte ve 8–10 mm derzli laminat.",
    neighborhoods: ['Bahçeşehir 1. Kısım', 'Bahçeşehir 2. Kısım', 'Kayaşehir', 'Başak', 'Güvercintepe', 'Altınşehir', 'Şahintepe', 'Ziya Gökalp', 'İkitelli'],
    intro: "Başakşehir ve Bahçeşehir'in modern site projelerinde, geniş aile dairelerinde kaliteli parke döşeme hizmetleri gerçekleştiriyoruz. Yerden ısıtma sistemlerine tam uyumlu, ısı transferini engellemeyen şilte ve laminat kombinasyonları uyguluyoruz. Başakşehir parke ustası ekibimiz taahhüt ettiği günde montajı eksiksiz tamamlar.",
    neighbors: [
      { name: "Küçükçekmece", slug: "kucukcekmece", region: "istanbul" },
      { name: "Bağcılar", slug: "bagcilar", region: "istanbul" },
      { name: "Esenyurt", slug: "esenyurt", region: "istanbul" },
      { name: "Arnavutköy", slug: "arnavutkoy", region: "istanbul" },
      { name: "Sultangazi", slug: "sultangazi", region: "istanbul" }
    ],
    highlights: [
      "Bahçeşehir ve Başakşehir sitelerinde toplu zemin yenileme avantajı",
      "Yerden ısıtmaya sertifikalı 8mm ve 10mm dayanıklı laminat parkeler",
      "Temiz, tozsuz ve hızlı montaj"
    ],
    faqs: [
      {
        question: "Başakşehir'deki yeni sitelerde ses yalıtımı nasıl yapılır?",
        answer: "Akustik kauçuk tabanlı şilte sererek adımlardan doğan yankı ve gürültüyü en aza indiriyoruz."
      }
    ]
  },
  "beylikduzu": {
    slug: "beylikduzu",
    name: "Beylikdüzü",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Beylikdüzü Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Beylikdüzü Adnan Kahveci, Beykent, Barış ve Yakuplu'da parke ustası. Laminat parke döşeme, süpürgelik montajı ve parke tamiri için ücretsiz keşif.",
    housingNotes: "Adnan Kahveci, Beykent ve Gürpınar'daki geniş site dairelerinde hızlı 1 günde montaj, ses yalıtımlı şilte ve beyaz lake süpürgelik uygulamaları.",
    neighborhoods: ['Adnan Kahveci', 'Barış', 'Büyükşehir', 'Cumhuriyet', 'Dereağzı', 'Gürpınar', 'Kavaklı', 'Marmara', 'Sahil', 'Yakuplu'],
    intro: "Beylikdüzü'nün geniş caddeleri, modern siteleri ve Yakuplu marinası çevresindeki konutlarda estetik parke uygulamaları yapıyoruz. Barış, Adnan Kahveci ve Beykent semtlerinde hem dayanıklı hem de bütçe dostu laminat zemin kaplamaları sağlıyoruz. Beylikdüzü parke ustası ekibimiz kaliteli işçiliği uygun fiyatla buluşturur.",
    neighbors: [
      { name: "Avcılar", slug: "avcilar", region: "istanbul" },
      { name: "Esenyurt", slug: "esenyurt", region: "istanbul" },
      { name: "Büyükçekmece", slug: "buyukcekmece", region: "istanbul" }
    ],
    highlights: [
      "Beykent ve Adnan Kahveci'de hızlı keşif ve geniş renk seçenekleri",
      "Garantili işçilik ve sağlam süpürgelik montajı",
      "Çocuk odaları ve salonlar için hijyenik, antibakteriyel parkeler"
    ],
    faqs: [
      {
        question: "Beylikdüzü'nde parke montajı için randevu ne zaman alınabilir?",
        answer: "Bizi aradığınızda genellikle aynı gün içinde keşif yapıp 24-48 saat içinde montajı başlatıyoruz."
      }
    ]
  },
  "avcilar": {
    slug: "avcilar",
    name: "Avcılar",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Avcılar Parke Ustası | Laminat Parke & Süpürgelik",
    metaDescription: "Avcılar Cihangir, Ambarlı, Denizköşkler ve Gümüşpala'da parke ustası. Kentsel dönüşüm ve sahil daireleri için laminat parke döşeme, ücretsiz keşif.",
    housingNotes: "Denizköşkler ve Ambarlı sahil hattında nem bariyerli şilte ve suya dirençli laminat; kentsel dönüşüm binalarında şap nem kontrolü ve temiz montaj.",
    neighborhoods: ['Ambarlı', 'Cihangir', 'Denizköşkler', 'Firuzköy', 'Gümüşpala', 'Merkez', 'Mustafa Kemalpaşa', 'Tahtakale', 'Üniversite'],
    intro: "Avcılar genelinde kentsel dönüşümle inşa edilen yeni binalarda ve mevcut dairelerde profesyonel parke döşeme hizmeti vermekteyiz. Ambarlı, Cihangir ve Denizköşkler'de neme dayanıklı kaliteli laminat zeminleri titizlikle uyguluyoruz. Avcılar parke ustası olarak sağlam işçilik ve müşteri memnuniyeti sunuyoruz.",
    neighbors: [
      { name: "Küçükçekmece", slug: "kucukcekmece", region: "istanbul" },
      { name: "Beylikdüzü", slug: "beylikduzu", region: "istanbul" },
      { name: "Esenyurt", slug: "esenyurt", region: "istanbul" },
      { name: "Bakırköy", slug: "bakirkoy", region: "istanbul" }
    ],
    highlights: [
      "Sahil şeridi nemine dayanıklı parke ve şilte çözümleri",
      "Eski zemin sökümü ve moloz temizliği dahil paket hizmet",
      "Şeffaf fiyatlandırma ve ücretsiz keşif"
    ],
    faqs: [
      {
        question: "Avcılar sahilindeki binalarda parke kabarır mı?",
        answer: "Doğru şilte ve kenar boşlukları ile montaj yapıldığında nemden kaynaklı kabarma yaşanmaz."
      }
    ]
  },
  "kucukcekmece": {
    slug: "kucukcekmece",
    name: "Küçükçekmece",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Küçükçekmece Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Küçükçekmece Atakent, Halkalı, Cennet ve Sefaköy'de parke ustası. Site ve daireler için laminat parke döşeme, süpürgelik ve tamir hizmeti.",
    housingNotes: "Halkalı ve Atakent büyük site etaplarında site tadilat kurallarına uygun sessiz ve hızlı montaj; göl kenarında nem bariyerli şilte standardı.",
    neighborhoods: ['Atakent', 'Halkalı Merkez', 'Cennet', 'Sefaköy', 'Kanarya', 'İnönü', 'Kartaltepe', 'Tevfikbey', 'Yeşilova', 'Fatih'],
    intro: "Küçükçekmece Gölü kıyısındaki modern sitelerden Cennet, Halkalı ve Atakent etaplarına kadar her noktada parke döşeme hizmeti sağlıyoruz. Yoğun aile yaşamına uygun, leke tutmayan ve çizilmez laminat parkelerimizle konforlu yaşam alanları oluşturuyoruz. Küçükçekmece parke ustası ekibimiz daima yanınızdadır.",
    neighbors: [
      { name: "Bakırköy", slug: "bakirkoy", region: "istanbul" },
      { name: "Avcılar", slug: "avcilar", region: "istanbul" },
      { name: "Bahçelievler", slug: "bahcelievler", region: "istanbul" },
      { name: "Başakşehir", slug: "basaksehir", region: "istanbul" },
      { name: "Bağcılar", slug: "bagcilar", region: "istanbul" }
    ],
    highlights: [
      "Atakent ve Halkalı sitelerine özel hızlı servis ve montaj",
      "Geniş süpürgelik ve estetik köşe aparatları",
      "Uygun fiyat ve 1. sınıf işçilik garantisi"
    ],
    faqs: [
      {
        question: "Küçükçekmece Atakent sitelerinde çalışma saatleriniz nedir?",
        answer: "Site yönetiminizin belirlediği tadilat saatlerine uygun olarak gün içinde sessiz ve seri çalışıyoruz."
      }
    ]
  },
  "bahcelievler": {
    slug: "bahcelievler",
    name: "Bahçelievler",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Bahçelievler Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Bahçelievler Yayla, Şirinevler, Yenibosna ve Soğanlı'da parke ustası. Eski zemin sökümü, şap kontrolü ve laminat parke döşeme için ücretsiz keşif.",
    housingNotes: "Yayla ve Basın Sitesi'ndeki köklü apartmanlarda mastarlı zemin düzeltme ve eski parke sökümü; yeni dönüşüm dairelerinde derzli laminat montajı.",
    neighborhoods: ['Bahçelievler Merkez', 'Yayla', 'Şirinevler', 'Yenibosna', 'Soğanlı', 'Kocasinan', 'Siyavuşpaşa', 'Hürriyet', 'Fevzi Çakmak', 'Çobançeşme'],
    intro: "Bahçelievler, Yayla, Şirinevler ve Yenibosna semtlerindeki konutlarda parke yenileme ve montaj işlerini profesyonellikle yürütüyoruz. Eski yapıların zemin düzensizliklerini mastarlı kontrol ve uygun şilte desteğiyle gidererek düzgün bir yüzey elde ediyoruz. Bahçelievler parke ustası arayanlara tecrübeli ekibimizle profesyonel çözümler sunuyoruz.",
    neighbors: [
      { name: "Bakırköy", slug: "bakirkoy", region: "istanbul" },
      { name: "Bağcılar", slug: "bagcilar", region: "istanbul" },
      { name: "Güngören", slug: "gungoren", region: "istanbul" },
      { name: "Küçükçekmece", slug: "kucukcekmece", region: "istanbul" }
    ],
    highlights: [
      "Zemin dalgalanmalarına karşı uzman tesviye ve kapron uygulaması",
      "Yayla ve Basın Sitesi çevresine aynı gün keşif",
      "Uzun ömürlü süpürgelik montajı"
    ],
    faqs: [
      {
        question: "Düzgün olmayan zeminlerde parke nasıl düzeltilir?",
        answer: "Gerektiğinde akıllı şap veya kalın kapron kullanarak zemini terazisine getirip öyle döşüyoruz."
      }
    ]
  },
  "bagcilar": {
    slug: "bagcilar",
    name: "Bağcılar",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Bağcılar Parke Ustası | Laminat Parke & Ofis Zemin",
    metaDescription: "Bağcılar Güneşli, Mahmutbey, Basın Ekspres ve Merkez'de parke ustası. Konut ve ofis laminat parke döşeme, süpürgelik montajı için ücretsiz keşif.",
    housingNotes: "Basın Ekspres ve Güneşli rezidans/ofislerinde çizilmeye dirençli AC4/AC5 ticari laminat; mahalle konutlarında ekonomik ve dayanıklı zemin yenileme.",
    neighborhoods: ['Güneşli', 'Mahmutbey', 'Bağlar', 'Kirazlı', 'Göztepe', 'Yüzyıl', 'Merkez', 'Barbaros', 'Çınar', 'Fevzi Çakmak'],
    intro: "Bağcılar genelinde Güneşli Basın Ekspres hattındaki rezidanslardan mahalle konutlarına kadar her alanda parke ustası hizmeti veriyoruz. Yüksek dayanımlı ve ekonomik laminat parkelerimizle ev ve iş yerlerinizin havasını değiştiriyoruz. Bağcılar parke döşeme ekibimiz hızlı ve temiz işçilik ilkesiyle çalışır.",
    neighbors: [
      { name: "Bahçelievler", slug: "bahcelievler", region: "istanbul" },
      { name: "Küçükçekmece", slug: "kucukcekmece", region: "istanbul" },
      { name: "Başakşehir", slug: "basaksehir", region: "istanbul" },
      { name: "Esenler", slug: "esenler", region: "istanbul" },
      { name: "Güngören", slug: "gungoren", region: "istanbul" }
    ],
    highlights: [
      "Güneşli rezidansları ve ofisleri için dayanıklı ticari parkeler",
      "Her bütçeye uygun hesaplı zemin yenileme",
      "Eski parke sökümü ve temiz montaj"
    ],
    faqs: [
      {
        question: "Güneşli bölgesindeki ofisler için laminat öneriniz nedir?",
        answer: "Tekerlekli sandalye trafiğine dayanıklı AC4 veya AC5 sınıfı çizilmez laminatları öneriyoruz."
      }
    ]
  },
  "esenyurt": {
    slug: "esenyurt",
    name: "Esenyurt",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Esenyurt Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Esenyurt Mehterçeşme, Pınar, Yeşilkent ve Kıraç'ta parke ustası. Site ve rezidans daireleri için laminat parke döşeme ve süpürgelik montajı.",
    housingNotes: "Büyük site kompleksleri ve yeni teslim rezidanslarda hızlı ekip organizasyonuyla 1 günde laminat döşeme, yerden ısıtma şiltesi ve lake süpürgelik.",
    neighborhoods: ['Mehterçeşme', 'Pınar', 'Yeşilkent', 'Güzelyurt', 'Cumhuriyet', 'Fatih', 'Kıraç', 'Saadetdere', 'Turgut Özal', 'Zafer'],
    intro: "Esenyurt'un büyük site komplekslerinde, yeni teslim rezidanslarında ve ticari birimlerinde hızlı parke döşeme hizmeti sağlıyoruz. Geniş metrekareli projelerde deneyimli ekibimizle kısa sürede anahtar teslim zemin kaplamaları gerçekleştiriyoruz. Esenyurt parke ustası ihtiyaçlarınızda en uygun fiyat ve kaliteli malzeme garantisi veriyoruz.",
    neighbors: [
      { name: "Beylikdüzü", slug: "beylikduzu", region: "istanbul" },
      { name: "Avcılar", slug: "avcilar", region: "istanbul" },
      { name: "Başakşehir", slug: "basaksehir", region: "istanbul" },
      { name: "Büyükçekmece", slug: "buyukcekmece", region: "istanbul" }
    ],
    highlights: [
      "Büyük sitelerde toplu daire döşemelerinde özel indirimler",
      "Hızlı montaj ve geniş renk skalası",
      "Yerden ısıtmalı dairelere uygun termal şilteler"
    ],
    faqs: [
      {
        question: "Esenyurt'ta büyük metrekareli daire kaç günde biter?",
        answer: "100-150 m² dairelerin laminat montajını uzman ekibimiz genellikle 1 gün içinde tamamlamaktadır."
      }
    ]
  },
  "buyukcekmece": {
    slug: "buyukcekmece",
    name: "Büyükçekmece",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Büyükçekmece Parke Ustası | Villa & Laminat Parke",
    metaDescription: "Büyükçekmece Mimaroba, Sinanoba, Alkent ve Kumburgaz'da parke ustası. Sahil nemine dayanıklı laminat parke döşeme ve villa zemin uygulamaları.",
    housingNotes: "Mimaroba, Sinanoba ve Alkent villalarında göl/deniz nemine karşı parafinli derzli laminat, geniş plank lamine ve nem bariyerli şilte uygulamaları.",
    neighborhoods: ['Mimaroba', 'Sinanoba', 'Alkent 2000', 'Dizdariye', 'Fatih', 'Atatürk', 'Cumhuriyet', 'Güzelce', 'Kumburgaz', 'Tepecik'],
    intro: "Büyükçekmece göl ve deniz çevresindeki villalarda, Mimaroba ve Sinanoba konutlarında seçkin parke montajı hizmeti vermekteyiz. Neme açık sahil havasına uygun özel parafinli derzli parkelerle uzun ömürlü mekanlar inşa ediyoruz. Büyükçekmece parke ustası olarak villalarınıza ve dairelerinize şıklık katıyoruz.",
    neighbors: [
      { name: "Beylikdüzü", slug: "beylikduzu", region: "istanbul" },
      { name: "Esenyurt", slug: "esenyurt", region: "istanbul" },
      { name: "Çatalca", slug: "catalca", region: "istanbul" },
      { name: "Silivri", slug: "silivri", region: "istanbul" }
    ],
    highlights: [
      "Mimaroba ve Sinanoba'da aynı gün ücretsiz keşif",
      "Göl ve deniz nemine dayanıklı 1. sınıf parkeler",
      "Geniş süpürgelik ve şık geçiş profilleri"
    ],
    faqs: [
      {
        question: "Büyükçekmece villalarında hangi parke tipleri tercih edilir?",
        answer: "Geniş salonlar için 10mm derzli laminat veya doğal meşe lamine parke modelleri çok popülerdir."
      }
    ]
  },
  "beyoglu": {
    slug: "beyoglu",
    name: "Beyoğlu",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Beyoğlu Parke Ustası | Laminat & Masif Parke",
    metaDescription: "Beyoğlu Cihangir, Galata, Karaköy ve Gümüşsuyu'nda parke ustası. Tarihi apartmanlara uygun ses yalıtımlı laminat, masif parke ve süpürgelik montajı.",
    housingNotes: "Cihangir, Galata ve Gümüşsuyu'ndaki tarihi binalarda alt kata ses geçişini azaltan akustik mantar şilte ve hassas kapı altı kot uyarlamaları.",
    neighborhoods: ['Cihangir', 'Galata', 'Karaköy', 'Gümüşsuyu', 'Taksim', 'Asmalımescit', 'Firuzağa', 'Kuloğlu', 'Pürtelaş', 'Sütlüce'],
    intro: "Beyoğlu'nun Cihangir, Galata, Karaköy ve Taksim gibi tarihi dokuya sahip semtlerinde aslına uygun zemin yenilemeleri yapıyoruz. Yüksek tavanlı tarihi binaların özel taban yapılarına hassasiyetle yaklaşarak masif, lamine ve laminat parke uyguluyoruz. Beyoğlu parke ustası kadromuz estetik ve tarihi mimariyle uyumlu çalışır.",
    neighbors: [
      { name: "Şişli", slug: "sisli", region: "istanbul" },
      { name: "Beşiktaş", slug: "besiktas", region: "istanbul" },
      { name: "Fatih", slug: "fatih", region: "istanbul" },
      { name: "Kâğıthane", slug: "kagithane", region: "istanbul" }
    ],
    highlights: [
      "Cihangir ve Galata binalarına özel ses yalıtımlı mantar taban desteği",
      "Tarihi ahşap zeminlerin tamiri ve restoratif montajı",
      "Butik mekan ve otellere özel estetik çözümler"
    ],
    faqs: [
      {
        question: "Eski ahşap kirişli binalarda parke döşerken nelere dikkat edilir?",
        answer: "Zemin terazisini sağlamak ve alt kata ses geçişini kesmek için özel hafif yalıtım katmanları kullanıyoruz."
      }
    ]
  },
  "fatih": {
    slug: "fatih",
    name: "Fatih",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Fatih Parke Ustası | Laminat Parke & Zemin Yenileme",
    metaDescription: "Fatih Fındıkzade, Çapa, Aksaray, Balat ve Kocamustafapaşa'da parke ustası. Eski zemin düzeltme, laminat parke döşeme ve süpürgelik için ücretsiz keşif.",
    housingNotes: "Tarihi Yarımada'daki köklü apartmanlarda şap kot farklarının tesviyesi, eski ahşap/halıfleks sökümü ve temiz kilitli laminat montajı.",
    neighborhoods: ['Fındıkzade', 'Çapa', 'Aksaray', 'Balat', 'Kocamustafapaşa', 'Şehremini', 'Karagümrük', 'Haseki', 'Cerrahpaşa', 'Vefa'],
    intro: "Tarihi Yarımada'nın kalbi Fatih'te, Çapa, Fındıkzade, Aksaray ve Balat semtlerinde güvenilir parke döşeme hizmeti sağlıyoruz. Eski apartman zeminlerindeki kot farklarını ustalıkla gidererek pürüzsüz ve sıcak ahşap zeminler inşa ediyoruz. Fatih parke ustası olarak bütçenize uygun kaliteli malzemelerle hizmetinizdeyiz.",
    neighbors: [
      { name: "Zeytinburnu", slug: "zeytinburnu", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Beyoğlu", slug: "beyoglu", region: "istanbul" }
    ],
    highlights: [
      "Tarihi semtlerdeki eski konutlara uygun pratik zemin çözümleri",
      "Kısa sürede teslim edilen temiz usta işçiliği",
      "Garantili süpürgelik ve eşik montajı"
    ],
    faqs: [
      {
        question: "Fatih bölgesinde ücretsiz keşif yapıyor musunuz?",
        answer: "Evet, Fatih'in tüm mahallelerine ücretsiz keşif için gelip ölçü alıyoruz."
      }
    ]
  },
  "kagithane": {
    slug: "kagithane",
    name: "Kâğıthane",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Kâğıthane Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Kâğıthane Seyrantepe, Çeliktepe, Gültepe ve Merkez'de parke ustası. Yeni konut ve ofisler için laminat parke döşeme, süpürgelik montajı, ücretsiz keşif.",
    housingNotes: "Cendere Vadisi ve Seyrantepe plazalarında AC5 yoğun trafik ticari laminat; Çeliktepe ve Merkez yeni konutlarında hızlı temiz montaj.",
    neighborhoods: ['Seyrantepe', 'Çeliktepe', 'Gültepe', 'Merkez', 'Hamidiye', 'Çağlayan', 'Gürsel', 'Talatpaşa', 'Ortabayır', 'Yahya Kemal'],
    intro: "Kâğıthane'nin kentsel dönüşümle parlayan Cendere vadisi, Seyrantepe ve Çeliktepe semtlerindeki modern konut ve ofislerde parke ustası hizmeti sunuyoruz. Şık plazalardan aile apartmanlarına kadar her mekana uygun çizilmez laminat parkeler uyguluyoruz. Kâğıthane parke döşeme ekibimiz estetik ve sağlamlığı garanti eder.",
    neighbors: [
      { name: "Şişli", slug: "sisli", region: "istanbul" },
      { name: "Beşiktaş", slug: "besiktas", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Beyoğlu", slug: "beyoglu", region: "istanbul" }
    ],
    highlights: [
      "Vadi İstanbul ve Cendere hattındaki ofislere özel ticari parkeler",
      "Modern süpürgelik modelleri ve hızlı montaj",
      "Uygun fiyat ve güvenilir malzeme"
    ],
    faqs: [
      {
        question: "Ofis zeminlerinde hangi kalınlıkta parke önerirsiniz?",
        answer: "Yoğun insan trafiği olan ofisler için en az 8mm AC4 veya 10mm AC5 sınıfı laminat parkeleri tavsiye ediyoruz."
      }
    ]
  },
  "eyupsultan": {
    slug: "eyupsultan",
    name: "Eyüpsultan",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Eyüpsultan Parke Ustası | Göktürk & Merkez Parke",
    metaDescription: "Eyüpsultan Göktürk, Kemerburgaz, Alibeyköy ve Merkez'de parke ustası. Villa lamine/laminat parke döşeme, süpürgelik ve parke tamiri için ücretsiz keşif.",
    housingNotes: "Göktürk ve Kemerburgaz villalarında yerden ısıtma uyumlu geniş plank parke ve nem yalıtımlı şilte; Alibeyköy ve Merkez dairelerinde hızlı laminat yenileme.",
    neighborhoods: ['Göktürk', 'Kemerburgaz', 'Alibeyköy', 'Yeşilpınar', 'Çırçır', 'Rami', 'Defterdar', 'Merkez', 'Karadolap', 'Güzeltepe'],
    intro: "Eyüpsultan'ın tarihi merkezinden Göktürk ve Kemerburgaz'ın seçkin villa yerleşimlerine kadar geniş bir alanda parke döşeme hizmeti sağlıyoruz. Göktürk villalarında lüks lamine ve balıksırtı parkeler uygularken, merkez mahallelerde ekonomik laminat çözümleri sunuyoruz. Eyüpsultan parke ustası olarak her mekana özel titiz işçilik sergiliyoruz.",
    neighbors: [
      { name: "Sarıyer", slug: "sariyer", region: "istanbul" },
      { name: "Şişli", slug: "sisli", region: "istanbul" },
      { name: "Kâğıthane", slug: "kagithane", region: "istanbul" },
      { name: "Gaziosmanpaşa", slug: "gaziosmanpasa", region: "istanbul" },
      { name: "Sultangazi", slug: "sultangazi", region: "istanbul" }
    ],
    highlights: [
      "Göktürk ve Kemerburgaz villalarına özel lüks ahşap parkeler",
      "Doğal orman havasına uygun yalıtımlı zemin şilteleri",
      "Zamanında teslimat ve garanti"
    ],
    faqs: [
      {
        question: "Göktürk bölgesinde villa montajlarında keşif nasıl yapılıyor?",
        answer: "Geniş numune çantamızla villanıza gelip mekanın ışığına ve mobilyalarınıza uygun renkleri yerinde seçmenizi sağlıyoruz."
      }
    ]
  },
  "zeytinburnu": {
    slug: "zeytinburnu",
    name: "Zeytinburnu",
    region: "Avrupa Yakası",
    indexable: true,
    verified: true,
    metaTitle: "Zeytinburnu Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Zeytinburnu Kazlıçeşme, Seyitnizam, Cevizlibağ ve Merkezefendi'de parke ustası. Sahil rezidansları ve daireler için laminat parke döşeme, ücretsiz keşif.",
    housingNotes: "Kazlıçeşme sahil rezidanslarında nem bariyerli şilte ve suya dirençli derzli laminat; Merkezefendi ve Cevizlibağ dairelerinde hızlı süpürgelik ve zemin yenileme.",
    neighborhoods: ['Kazlıçeşme', 'Merkezefendi', 'Seyitnizam', 'Maltepe', 'Beştelsiz', 'Çırpıcı', 'Gökalp', 'Nuripaşa', 'Sümer', 'Veliefendi'],
    intro: "Zeytinburnu sahilindeki lüks projelerden Kazlıçeşme ve merkez mahallelerine kadar tüm konutlarda parke ustası hizmeti sunuyoruz. Sahil hattının nemli havasına karşı dayanıklı zemin kaplamaları uygulayarak evlerinizin şıklığını uzun yıllar koruyoruz. Zeytinburnu parke döşeme ekibimiz profesyonel montaj ve süpürgelik işçiliği ile yanınızdadır.",
    neighbors: [
      { name: "Bakırköy", slug: "bakirkoy", region: "istanbul" },
      { name: "Fatih", slug: "fatih", region: "istanbul" },
      { name: "Güngören", slug: "gungoren", region: "istanbul" },
      { name: "Bayrampaşa", slug: "bayrampasa", region: "istanbul" }
    ],
    highlights: [
      "Sahil rezidanslarına özel suya dirençli parkeler",
      "Kısa sürede tamamlanan titiz işçilik",
      "Ücretsiz keşif desteği"
    ],
    faqs: [
      {
        question: "Rezidans dairelerinde parke değişimi için izin süreçlerine uyuyor musunuz?",
        answer: "Evet, site yönetimlerinin çalışma takvimi ve koridor koruma kurallarına harfiyen uyuyoruz."
      }
    ]
  },
  "gungoren": {
    slug: "gungoren",
    name: "Güngören",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Güngören ve Merter tekstil merkezindeki iş yerleri ile konutlarda dayanıklı zemin döşeme hizmeti sağlıyoruz. Mağaza ve showroomlarda yoğun trafiğe dayanıklı AC4 ve AC5 sınıfı laminat parkeler uyguluyoruz. Güngören parke ustası ekibimiz uygun fiyat ve sağlam montajla hizmetinizdedir.",
    neighbors: [
      { name: "Bahçelievler", slug: "bahcelievler", region: "istanbul" },
      { name: "Bağcılar", slug: "bagcilar", region: "istanbul" },
      { name: "Zeytinburnu", slug: "zeytinburnu", region: "istanbul" },
      { name: "Esenler", slug: "esenler", region: "istanbul" }
    ],
    highlights: [
      "Merter mağazaları için çizilmez ticari zeminler",
      "Hızlı ve temiz iş teslimi",
      "Bütçe dostu fiyat seçenekleri"
    ],
    faqs: [
      {
        question: "Tekstil showroom zeminleri için hangi parke uygundur?",
        answer: "Ağır askı ve manken trafiğine dayanıklı 33. sınıf ticari laminat parkeleri öneriyoruz."
      }
    ]
  },
  "bayrampasa": {
    slug: "bayrampasa",
    name: "Bayrampaşa",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Bayrampaşa'nın konut ve ticaret alanlarında uzun ömürlü parke çözümleri sunuyoruz. Kocatepe, Muratpaşa ve Yıldırım mahallelerinde evlerin zeminini modern laminat parkelerle yeniliyoruz. Bayrampaşa parke ustası tecrübemizle sorunsuz montaj sağlıyoruz.",
    neighbors: [
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Gaziosmanpaşa", slug: "gaziosmanpasa", region: "istanbul" },
      { name: "Esenler", slug: "esenler", region: "istanbul" },
      { name: "Zeytinburnu", slug: "zeytinburnu", region: "istanbul" }
    ],
    highlights: [
      "Hızlı keşif ve güvenilir işçilik",
      "Eski parke söküm desteği",
      "Yüksek müşteri memnuniyeti"
    ],
    faqs: [
      {
        question: "Bayrampaşa'da keşif ne zaman yapılır?",
        answer: "Aynı gün içinde adresinize gelip alan ölçümünü yapabiliyoruz."
      }
    ]
  },
  "gaziosmanpasa": {
    slug: "gaziosmanpasa",
    name: "Gaziosmanpaşa",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Gaziosmanpaşa'nın kentsel dönüşümle modernleşen bölgelerinde ve mevcut dairelerinde kaliteli laminat parke döşeme hizmeti veriyoruz. Zemin eğriliklerini kapron ve tesviye şapıyla gidererek pürüzsüz sonuçlar elde ediyoruz. Gaziosmanpaşa parke ustası kadromuzla yanınızdayız.",
    neighbors: [
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Sultangazi", slug: "sultangazi", region: "istanbul" },
      { name: "Bayrampaşa", slug: "bayrampasa", region: "istanbul" },
      { name: "Esenler", slug: "esenler", region: "istanbul" }
    ],
    highlights: [
      "Kentsel dönüşüm konutlarına özel uygun fiyatlı zemin çözümleri",
      "Geniş süpürgelik çeşitleri",
      "1 günde anahtar teslim montaj"
    ],
    faqs: [
      {
        question: "Eski fayansların üzerine laminat parke yapılır mı?",
        answer: "Evet, fayanslar sağlamsa altına uygun şilte serilerek üzerine doğrudan laminat parke döşenebilir."
      }
    ]
  },
  "esenler": {
    slug: "esenler",
    name: "Esenler",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Esenler'in tüm mahallelerinde ekonomik ve kaliteli laminat parke montajı yapıyoruz. Dayanıklı malzeme, sağlam işçilik ve şık süpürgeliklerle evinizi yeniliyoruz. Esenler parke ustası arayan müşterilerimize hızlı randevu ve garantili hizmet sağlıyoruz.",
    neighbors: [
      { name: "Bağcılar", slug: "bagcilar", region: "istanbul" },
      { name: "Güngören", slug: "gungoren", region: "istanbul" },
      { name: "Bayrampaşa", slug: "bayrampasa", region: "istanbul" },
      { name: "Gaziosmanpaşa", slug: "gaziosmanpasa", region: "istanbul" }
    ],
    highlights: [
      "Ekonomik ve dayanıklı laminat alternatifleri",
      "Temiz ve titiz çalışma",
      "Ücretsiz keşif hizmeti"
    ],
    faqs: [
      {
        question: "Esenler'de parke döşeme süresi ne kadardır?",
        answer: "Standart bir ev 1 gün içerisinde süpürgelikleriyle birlikte tamamlanmaktadır."
      }
    ]
  },
  "sultangazi": {
    slug: "sultangazi",
    name: "Sultangazi",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Sultangazi genelinde dayanıklı ve estetik parke döşeme uygulamaları sunuyoruz. Cebeci, Habibler ve Gazi mahallelerinde konut ve iş yerlerine uygun zeminleri kaliteli malzemelerle hazırlıyoruz. Sultangazi parke ustası ekibimiz uygun fiyatlarla hizmetinizdedir.",
    neighbors: [
      { name: "Gaziosmanpaşa", slug: "gaziosmanpasa", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Başakşehir", slug: "basaksehir", region: "istanbul" }
    ],
    highlights: [
      "Her bütçeye uygun parke çözümleri",
      "Sağlam montaj ve süpürgelik işçiliği",
      "Hızlı keşif ve teslimat"
    ],
    faqs: [
      {
        question: "Sultangazi'de keşif ücretli midir?",
        answer: "Hayır, keşif ve fiyat teklifimiz tamamen ücretsizdir."
      }
    ]
  },
  "arnavutkoy": {
    slug: "arnavutkoy",
    name: "Arnavutköy",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "İstanbul Havalimanı çevresinde hızla gelişen Arnavutköy ve Bolluca bölgesindeki yeni konutlarda parke döşeme hizmeti vermekteyiz. Yeni teslim binaların şap durumunu kontrol ederek rutubet önleyici şiltelerle laminat montajı yapıyoruz. Arnavutköy parke ustası ekibimiz garantili işçilik sunar.",
    neighbors: [
      { name: "Başakşehir", slug: "basaksehir", region: "istanbul" },
      { name: "Eyüpsultan", slug: "eyupsultan", region: "istanbul" },
      { name: "Çatalca", slug: "catalca", region: "istanbul" },
      { name: "Sultangazi", slug: "sultangazi", region: "istanbul" }
    ],
    highlights: [
      "Yeni inşaat projelerine uygun toplu zemin döşeme",
      "Nem bariyerli şilte kullanımı",
      "Geniş renk seçenekleri"
    ],
    faqs: [
      {
        question: "Arnavutköy'deki yeni inşaatlarda montaj ne zaman yapılmalı?",
        answer: "Şap dökümünden sonra zemin neminin %2'nin altına düşmesi beklenip ardından parke döşenmelidir."
      }
    ]
  },
  "catalca": {
    slug: "catalca",
    name: "Çatalca",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Çatalca'nın doğayla iç içe müstakil evleri, çiftlik konutları ve köylerinde ahşap zemin ve laminat parke döşeme çözümleri sunuyoruz. Geniş ve havadar mekanlarda zemin soğuğunu kesen kalın şilte uygulamaları yapıyoruz. Çatalca parke ustası olarak sağlam ve sıcak zeminler oluşturuyoruz.",
    neighbors: [
      { name: "Büyükçekmece", slug: "buyukcekmece", region: "istanbul" },
      { name: "Silivri", slug: "silivri", region: "istanbul" },
      { name: "Arnavutköy", slug: "arnavutkoy", region: "istanbul" }
    ],
    highlights: [
      "Müstakil ve çiftlik evlerine özel ısı yalıtımlı parke altı tabanları",
      "Doğal ahşap dokulu dayanıklı laminat modelleri",
      "Kırsal bölgelere eksiksiz lojistik ve usta desteği"
    ],
    faqs: [
      {
        question: "Müstakil evlerde zemin soğukluğu nasıl önlenir?",
        answer: "Parke altına 5mm kapron veya mantar şilte uygulayarak zeminden gelen soğuğu etkili şekilde kesiyoruz."
      }
    ]
  },
  "silivri": {
    slug: "silivri",
    name: "Silivri",
    region: "Avrupa Yakası",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Silivri'nin sahil siteleri, yazlık konutları ve merkez mahallelerinde neme dayanıklı parke döşeme hizmeti sağlıyoruz. Kış aylarında kapalı kalan yazlıklarda dahi bozulmayan kaliteli laminat parkeler uyguluyoruz. Silivri parke ustası olarak tatil evlerinizi ve dairelerinizi konforla yeniliyoruz.",
    neighbors: [
      { name: "Büyükçekmece", slug: "buyukcekmece", region: "istanbul" },
      { name: "Çatalca", slug: "catalca", region: "istanbul" }
    ],
    highlights: [
      "Yazlık konutlara özel suya ve rutubete dayanıklı parkeler",
      "Sezon öncesi hızlı anahtar teslim montaj",
      "Garantili süpürgelik ve kapı altı işçiliği"
    ],
    faqs: [
      {
        question: "Silivri'de yazlık evler için hangi parke uygundur?",
        answer: "Sıcaklık ve nem değişimlerine dayanıklı derzli ve suya dayanıklı laminat parkeleri öneriyoruz."
      }
    ]
  },

  // --- KOCAELİ BÖLGESİ ---
  "gebze": {
    slug: "gebze",
    name: "Gebze",
    region: "Kocaeli",
    indexable: true,
    verified: true,
    metaTitle: "Gebze Parke Ustası | Laminat Parke & Süpürgelik",
    metaDescription: "Gebze Mutlukent, Tatlıkuyu, Osman Yılmaz ve Arapçeşme'de parke ustası. Konut ve ofis laminat parke döşeme, süpürgelik montajı için ücretsiz keşif.",
    customH1Text: "Gebze Parke Ustası ve Laminat Parke Döşeme",
    housingNotes: "Mutlukent, Yenikent ve Tatlıkuyu aile sitelerinde dayanıklı AC4 derzli laminat ve gönye lake süpürgelik; Gebze OSB ve sanayi çevresi ofis/mağazalarda yoğun trafik AC5 ve SPC zemin işçiliği.",
    neighborhoods: ['Hacıhalil', 'Sultan Orhan', 'Osman Yılmaz', 'Arapçeşme', 'Güzeller', 'Tatlıkuyu', 'Barış', 'Mutlukent', 'Köşklü Çeşme', 'Gaziler', 'Yenikent'],
    intro: "Gebze'nin Mutlukent, Tatlıkuyu, Osman Yılmaz, Hacıhalil ve Arapçeşme mahallelerindeki aile konutlarından organize sanayi bölgesi çevresindeki idari ofislere kadar uzman parke döşeme hizmeti veriyoruz. Pendik ve Tuzla'ya komşu hızlı mobil servisimizle AGT, Çamsan, Vario ve Floorpan laminat parke montajı, 45° gönye süpürgelik, eski zemin sökümü ve parke tamirini ücretsiz keşif sonrası şeffaf fiyatla sunuyoruz.",
    neighbors: [
      { name: "Darıca", slug: "darica", region: "kocaeli" },
      { name: "Çayırova", slug: "cayirova", region: "kocaeli" },
      { name: "Dilovası", slug: "dilovasi", region: "kocaeli" },
      { name: "Tuzla", slug: "tuzla", region: "istanbul" },
      { name: "Pendik", slug: "pendik", region: "istanbul" }
    ],
    highlights: [
      "Mutlukent, Tatlıkuyu, Osman Yılmaz ve tüm Gebze mahallelerine ücretsiz keşif",
      "Organize sanayi ofisleri için hafta sonu esnek çalışma ve AC5 ticari dayanım",
      "Nem bariyerli şilte, 8–12 mm genleşme payı ve 45° gönye süpürgelik işçiliği"
    ],
    servicesDetail: [
      {
        title: "Gebze Laminat Parke Döşeme",
        desc: "Konut ve yeni sitelerde 8mm, 10mm ve 12mm çizilmeye dirençli AC4/AC5 laminat parkelerin doğru dilatasyonla montajı.",
        link: "/hizmetler/laminat-parke-doseme"
      },
      {
        title: "Gebze Ofis & Ticari Zemin",
        desc: "OSB idari binaları, mağazalar ve ofisler için tekerlekli sandalye dayanımlı ticari laminat ve suya dayanıklı SPC çözümleri.",
        link: "/hizmetler/ofis-ticari-zemin"
      },
      {
        title: "Gebze Süpürgelik Montajı",
        desc: "6, 8 ve 10 cm lake, MDF ve PVC süpürgeliklerin 45 derece gönye kesimle duvar köşelerine kusursuz oturtulması.",
        link: "/hizmetler/supurgelik-montaji"
      },
      {
        title: "Eski Zemin Sökümü & Parke Tamiri",
        desc: "Yıpranmış parkelerin sökülmesi, harç kazıma ve kabaran, açılan parkelerin lokal tamiri.",
        link: "/hizmetler/parke-tamiri"
      }
    ],
    processSteps: [
      {
        title: "Yerinde Keşif ve Mastar Ölçümü",
        desc: "Gebze'deki konut veya iş yerinizde lazer metre ile net metraj çıkarılır, şap düzlüğü ve nem durumu test edilir."
      },
      {
        title: "Temizlik ve Şilte Uygulaması",
        desc: "Zemindeki pürüz ve harç kalıntıları kazınır, mekana uygun nem bariyerli veya akustik şilte serilir."
      },
      {
        title: "Kilitli Montaj ve Dilatasyon Payı",
        desc: "Paneller ışık yönüne uygun döşenir, duvar kenarlarında kabarmayı önleyen 8–12 mm genleşme payı bırakılır."
      },
      {
        title: "45° Gönye Süpürgelik & Eşik",
        desc: "Seçilen süpürgelikler gönye testereyle boşluksuz kesilip monte edilir, oda ve koridor geçiş profilleri takılır."
      },
      {
        title: "Kapı Kontrolü ve Temiz Teslim",
        desc: "Kapı altı sürtmeleri kontrol edilir, kesim artıkları çuvallanarak alan kullanıma hazır teslim edilir."
      }
    ],
    priceFactors: [
      "Toplam Metrekare: Gebze'deki daire veya iş yerinin alanı büyüdükçe m² birim işçilik bedeli avantajlı hale gelir.",
      "Boş / Eşyalı Mekan: Eşyalı evlerde mobilyaların oda oda kaydırılması ek iş gücü gerektirir.",
      "Eski Parke Sökümü ve Şap: Mevcut kaplama sökümü, harç temizliği ve lokal tesviye ihtiyacı maliyeti etkiler.",
      "Süpürgelik Tipi ve Yüksekliği: Standart süpürgelik ile 8–10 cm lake MDF gönye işçiliği farklıdır.",
      "Kat ve Ofis Çalışma Saatleri: Asansör erişimi ve hafta sonu/mesai dışı ticari montaj talepleri keşifte planlanır."
    ],
    faqs: [
      {
        question: "Gebze'de parke döşeme işçilik fiyatları ortalama ne kadar?",
        answer: "Gebze genelinde standart laminat parke montaj işçiliği için tahmini referans aralığı 150 – 250 TL/m² düzeyindedir. Kesin fiyat ücretsiz keşif sonrası şap durumu, net metrekare, eşya durumu ve süpürgelik seçimine göre belirlenir."
      },
      {
        question: "Gebze Mutlukent ve Tatlıkuyu'ya ücretsiz keşif yapıyor musunuz?",
        answer: "Evet, Gebze, Darıca ve Çayırova'nın tüm mahallelerine ücretsiz yerinde keşif yapıp lazer ölçüm sonrası net teklif veriyoruz."
      },
      {
        question: "Fabrika idari binaları ve ofisler için hangi parkeyi tavsiye edersiniz?",
        answer: "Tekerlekli sandalye ve yoğun ayak trafiğine karşı AC5 33. sınıf ticari laminat parkeleri veya ıslak temizliğe tam dayanıklı SPC zeminleri öneriyoruz."
      },
      {
        question: "Gebze'de eşyalı evde parke değişimi yapıyor musunuz?",
        answer: "Evet, evinizi boşaltmanıza gerek kalmadan mobilyaları oda oda dikkatlice kaydırarak parke ve süpürgelik yenilemesi yapıyoruz."
      },
      {
        question: "Gebze'de montaj süresi genellikle ne kadar sürer?",
        answer: "Zemini hazır 80–100 m² standart bir dairenin laminat parke ve süpürgelik montajı genellikle 1 iş günü içinde tamamlanıp teslim edilir."
      }
    ]
  },
  "darica": {
    slug: "darica",
    name: "Darıca",
    region: "Kocaeli",
    indexable: true,
    verified: true,
    metaTitle: "Darıca Parke Ustası | Bayramoğlu & Merkez Parke",
    metaDescription: "Darıca Bayramoğlu, Emek, Osmangazi ve Kazım Karabekir'de parke ustası. Sahil nemine dayanıklı laminat parke döşeme ve süpürgelik için ücretsiz keşif.",
    housingNotes: "Bayramoğlu yarımadası ve sahil hattındaki villa ve dairelerde deniz nemine karşı buhar bariyerli şilte ve suya dirençli derzli laminat parke.",
    neighborhoods: ['Bayramoğlu', 'Emek', 'Osmangazi', 'Kazım Karabekir', 'Fevziçakmak', 'Nenehatun', 'Piri Reis', 'Abdi İpekçi', 'Bağlarbaşı'],
    intro: "Darıca'nın sahil şeridi, Bayramoğlu yarımadası ve Emek mahallesindeki konut ve villalarda profesyonel parke montajı yapıyoruz. Deniz kenarındaki nemli hava şartlarına tam dayanıklı parafinli laminat parkelerle zeminlerin kabarmasını önlüyoruz. Darıca parke ustası ekibimiz şık lake süpürgelikler ve garantili işçilik sunar.",
    neighbors: [
      { name: "Gebze", slug: "gebze", region: "kocaeli" },
      { name: "Çayırova", slug: "cayirova", region: "kocaeli" },
      { name: "Tuzla", slug: "tuzla", region: "istanbul" }
    ],
    highlights: [
      "Bayramoğlu villaları ve sahil evlerine özel suya dayanıklı zeminler",
      "Hızlı montaj ve ücretsiz keşif imkanı",
      "Geniş renk ve doku seçenekleri"
    ],
    faqs: [
      {
        question: "Bayramoğlu'ndaki villalarda nem parkeyi etkiler mi?",
        answer: "Suya dayanıklı özel aquastop parkeler ve nem bariyerli kapron kullandığımız için nemden etkilenmez."
      }
    ]
  },
  "cayirova": {
    slug: "cayirova",
    name: "Çayırova",
    region: "Kocaeli",
    indexable: true,
    verified: true,
    metaTitle: "Çayırova Parke Ustası | Laminat Parke Döşeme",
    metaDescription: "Çayırova Özgürlük, Yenimahalle, Akse ve Şekerpınar'da parke ustası. Yeni site ve daireler için laminat parke döşeme, süpürgelik montajı, ücretsiz keşif.",
    housingNotes: "Şekerpınar, Akse ve Özgürlük mahallelerindeki yeni site projelerinde yerden ısıtma uyumlu termal şilte ve hızlı 1 günde laminat montajı.",
    neighborhoods: ['Özgürlük', 'Yenimahalle', 'Akse', 'Şekerpınar', 'Atatürk', 'Cumhuriyet', 'Emek', 'İnönü', 'Çayırova Merkez'],
    intro: "Çayırova'nın gelişen modern yerleşimlerinde ve yeni site projelerinde kaliteli laminat parke döşeme hizmeti sağlıyoruz. İstanbul Anadolu Yakası ile Kocaeli bağlantı noktasındaki konumuyla hızlı keşif ve montaj imkanı sunuyoruz. Çayırova parke ustası arayışınızda uzman kadromuz ve uygun fiyatlarımızla hizmetinizdeyiz.",
    neighbors: [
      { name: "Gebze", slug: "gebze", region: "kocaeli" },
      { name: "Darıca", slug: "darica", region: "kocaeli" },
      { name: "Tuzla", slug: "tuzla", region: "istanbul" }
    ],
    highlights: [
      "Yeni yapılan site dairelerine özel paket indirimleri",
      "Temiz ve titiz işçilik ile 1 günde montaj",
      "Yerden ısıtmalı dairelere uygun zemin şiltesi"
    ],
    faqs: [
      {
        question: "Çayırova'da daire montajı ne kadar sürer?",
        answer: "Ortalama bir dairenin laminat parke ve süpürgelik montajı 1 günde tamamlanır."
      }
    ]
  },
  "dilovasi": {
    slug: "dilovasi",
    name: "Dilovası",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Dilovası'ndaki sanayi tesisleri, lojistik depoların idari ofisleri ve yerleşim alanlarında dayanıklı parke döşeme hizmeti veriyoruz. Ağır kullanıma ve toza dayanıklı ticari zemin kaplamaları uygulayarak uzun ömürlü çözümler sağlıyoruz. Dilovası parke ustası ekibimiz profesyonel yaklaşımıyla yanınızdadır.",
    neighbors: [
      { name: "Gebze", slug: "gebze", region: "kocaeli" },
      { name: "Körfez", slug: "korfez", region: "kocaeli" }
    ],
    highlights: [
      "Sanayi ofisleri için aşınmaz ticari zemin sistemleri",
      "Hızlı planlama ve taahhütlü teslim",
      "Dayanıklı süpürgelik ve profil montajı"
    ],
    faqs: [
      {
        question: "Yoğun tozlu ortamlarda laminat parke temizliği kolay mıdır?",
        answer: "Antistatik yüzey kaplamalı laminat parkeler toz tutmaz ve kolayca silinerek temizlenir."
      }
    ]
  },
  "izmit": {
    slug: "izmit",
    name: "İzmit",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Kocaeli'nin merkezi İzmit'te Yahya Kaptan, Alikahya, Bağçeşme ve Bekirdere semtlerinde kaliteli parke döşeme hizmeti vermekteyiz. Hem modern rezidanslara hem de müstakil evlere uygun zengin parke koleksiyonumuzla mekanlarınızı yeniliyoruz. İzmit parke ustası ekibimiz saha tecrübesiyle uzun ömürlü ve estetik zeminler sunmaktadır.",
    neighbors: [
      { name: "Derince", slug: "derince", region: "kocaeli" },
      { name: "Kartepe", slug: "kartepe", region: "kocaeli" },
      { name: "Başiskele", slug: "basiskele", region: "kocaeli" },
      { name: "Kandıra", slug: "kandira", region: "kocaeli" }
    ],
    highlights: [
      "Yahya Kaptan ve Alikahya sitelerinde aynı gün ücretsiz keşif",
      "Lüks derzli laminat ve süpürgelik çeşitleri",
      "Eşyalı evlerde oda oda temiz zemin değişimi"
    ],
    faqs: [
      {
        question: "İzmit Yahya Kaptan'da eşyalı evde parke değişimi yapıyor musunuz?",
        answer: "Evet, eşyalarınızı odadan odaya dikkatlice kaydırarak evinizde kalırken zeminleri yeniliyoruz."
      }
    ]
  },
  "derince": {
    slug: "derince",
    name: "Derince",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Derince genelinde konut ve iş yerlerine yönelik güvenilir laminat parke döşeme hizmeti sunuyoruz. Zemin şapının düzeltilmesinden süpürgelik montajına kadar tüm aşamaları titizlikle tamamlıyoruz. Derince parke ustası kadromuzla estetik ve uzun ömürlü mekanlar yaratıyoruz.",
    neighbors: [
      { name: "İzmit", slug: "izmit", region: "kocaeli" },
      { name: "Körfez", slug: "korfez", region: "kocaeli" }
    ],
    highlights: [
      "Ekonomik ve kaliteli parke çeşitleri",
      "Garantili usta işçiliği",
      "Ücretsiz yerinde keşif"
    ],
    faqs: [
      {
        question: "Derince'de süpürgelik modelleriniz nelerdir?",
        answer: "6cm, 8cm ve 10cm lake ve PVC süpürgelik seçeneklerini zemin renginizle uyumlu olarak sunuyoruz."
      }
    ]
  },
  "korfez": {
    slug: "korfez",
    name: "Körfez",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Körfez (Tütünçiftlik ve Hereke) bölgesinde konutlara ve işletmelere özel parke çözümleri sunuyoruz. Sahil hattındaki nem faktörünü dikkate alarak alt izolasyonu güçlü laminat parkeler döşüyoruz. Körfez parke ustası arayışınızda 1. sınıf işçilik ve uygun fiyatlarla yanınızdayız.",
    neighbors: [
      { name: "Derince", slug: "derince", region: "kocaeli" },
      { name: "Dilovası", slug: "dilovasi", region: "kocaeli" }
    ],
    highlights: [
      "Tütünçiftlik ve Hereke'de hızlı keşif imkanı",
      "Neme dayanıklı şilte ve parke uygulaması",
      "Zamanında ve temiz teslimat"
    ],
    faqs: [
      {
        question: "Körfez sahil evlerinde parke bakımı nasıl olmalıdır?",
        answer: "Nemli bir mikrofiber bezle silinmesi yeterlidir; fazla su bırakılmadığı sürece parkeler onlarca yıl formunu korur."
      }
    ]
  },
  "karamursel": {
    slug: "karamursel",
    name: "Karamürsel",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Karamürsel'in sahil evleri, yazlık konutları ve ferah dairelerinde estetik laminat ve lamine parke montajı yapıyoruz. Körfez manzaralı yaşam alanlarınıza sıcak ahşap dokunuşlar kazandırıyoruz. Karamürsel parke ustası olarak titiz işçilik ve kaliteli malzeme sağlıyoruz.",
    neighbors: [
      { name: "Gölcük", slug: "golcuk", region: "kocaeli" }
    ],
    highlights: [
      "Sahil konutlarına uygun suya dayanıklı parke alternatifleri",
      "Ücretsiz keşif ve numune servisi",
      "Temiz ve özenli montaj"
    ],
    faqs: [
      {
        question: "Karamürsel'e servisiniz var mı?",
        answer: "Evet, Karamürsel'in tüm mahallelerine keşif ve montaj ekibimiz düzenli olarak hizmet vermektedir."
      }
    ]
  },
  "golcuk": {
    slug: "golcuk",
    name: "Gölcük",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Gölcük ve Değirmendere sahilindeki modern konutlarda uzman parke döşeme hizmeti sağlıyoruz. Değirmendere'nin nezih semtlerinde şık derzli laminat parkeler ve modern lake süpürgeliklerle evleri yeniliyoruz. Gölcük parke ustası ekibimiz sağlam montaj ve garantiyle çalışır.",
    neighbors: [
      { name: "Başiskele", slug: "basiskele", region: "kocaeli" },
      { name: "Karamürsel", slug: "karamursel", region: "kocaeli" }
    ],
    highlights: [
      "Değirmendere sahil evlerine özel neme dayanıklı parkeler",
      "Modern süpürgelik modelleri",
      "Garantili ve tozsuz işçilik"
    ],
    faqs: [
      {
        question: "Değirmendere'de parke montajı ne kadar sürer?",
        answer: "Standart 3+1 daireler genellikle 1 iş günü içinde tamamlanıp teslim edilir."
      }
    ]
  },
  "basiskele": {
    slug: "basiskele",
    name: "Başiskele",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Kocaeli'nin en hızlı değer kazanan villa ve lüks konut bölgesi Başiskele'de birinci sınıf parke ustası hizmeti sunuyoruz. Yuvacık, Kullar ve sahil hattındaki modern villalarda yerden ısıtmaya tam uyumlu, geniş formatlı lamine ve laminat zeminler uyguluyoruz. Başiskele parke döşeme ustalarımızla villalarınıza değer katın.",
    neighbors: [
      { name: "İzmit", slug: "izmit", region: "kocaeli" },
      { name: "Gölcük", slug: "golcuk", region: "kocaeli" },
      { name: "Kartepe", slug: "kartepe", region: "kocaeli" }
    ],
    highlights: [
      "Başiskele villalarına özel lüks geniş ebatlı derzli laminat ve lamine parke",
      "Yerden ısıtmalı mekanlara özel yüksek iletkenlikli şilteler",
      "Milimetrik köşe kesimleri ve şık lake süpürgelikler"
    ],
    faqs: [
      {
        question: "Başiskele villalarında yerden ısıtma için hangi parkeyi seçmeliyim?",
        answer: "Isı direnci düşük, yerden ısıtma onaylı 8mm veya 10mm kaliteli laminat parkeleri özel termal şilteyle birlikte uyguluyoruz."
      }
    ]
  },
  "kartepe": {
    slug: "kartepe",
    name: "Kartepe",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Kartepe'nin doğayla iç içe dağ eteklerindeki villalarında, otel projelerinde ve modern sitelerinde dayanıklı parke montajı yapıyoruz. Kış aylarındaki zemin soğuğunu kesen kalın yalıtım tabanları ve ahşabın sıcaklığını hissettiren doğal dokulu zeminler kuruyoruz. Kartepe parke ustası ekibimiz her mevsim güvenilir zeminler sunar.",
    neighbors: [
      { name: "İzmit", slug: "izmit", region: "kocaeli" },
      { name: "Başiskele", slug: "basiskele", region: "kocaeli" },
      { name: "Kandıra", slug: "kandira", region: "kocaeli" }
    ],
    highlights: [
      "Dağ ve kır evlerine özel ısı yalıtımlı zemin şilteleri",
      "Doğal ahşap ve rustik meşe desenli laminat parkeler",
      "Garantili işçilik ve ücretsiz keşif"
    ],
    faqs: [
      {
        question: "Kartepe'deki dağ evlerinde zemin soğuğunu nasıl engelliyorsunuz?",
        answer: "Mantar veya kapron bariyerli şilteler kullanarak zeminden gelen soğuk havayı tamamen kesiyoruz."
      }
    ]
  },
  "kandira": {
    slug: "kandira",
    name: "Kandıra",
    region: "Kocaeli",
    indexable: false, // TODO(sahibi onaylayınca tek satırda true yapabilir)
    verified: false,  // TODO(sahibi kontrol edip onaylayınca true yapacak)
    intro: "Kandıra'nın Kerpe, Kefken, Cebeci sahil beldelerindeki yazlıklarında ve merkez konutlarında suya ve neme dayanıklı parke montajı yapıyoruz. Karadeniz sahil ikliminin getirdiği neme karşı kabarma yapmayan parafinli derzli laminat zeminler kuruyoruz. Kandıra parke ustası olarak tatil evlerinizi yaza hazırlıyoruz.",
    neighbors: [
      { name: "İzmit", slug: "izmit", region: "kocaeli" },
      { name: "Kartepe", slug: "kartepe", region: "kocaeli" },
      { name: "Şile", slug: "sile", region: "istanbul" }
    ],
    highlights: [
      "Kerpe ve Kefken yazlıklarına özel neme dayanıklı parke çözümleri",
      "Yaz sezonu öncesi hızlı teslimat",
      "Bütçe dostu ve sağlam malzeme seçenekleri"
    ],
    faqs: [
      {
        question: "Kandıra sahilindeki yazlıklarda kışın parke kabarır mı?",
        answer: "Uyguladığımız suya dayanıklı laminat parkeler ve duvar kenarı genleşme payları sayesinde kışın rutubetten etkilenmez."
      }
    ]
  }
};

export const getDistrictInfo = (slug: string): DistrictInfo | undefined => {
  return districtData[slug];
};

export function isDistrictIndexable(slug: string): boolean {
  const d = districtData[slug];
  // Sahibi indexable: true yapana kadar varsayılan olarak noindex kalır
  return d ? Boolean(d.indexable) : false;
}
