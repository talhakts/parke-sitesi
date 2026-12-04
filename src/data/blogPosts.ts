/**
 * Blog Makaleleri Veri Dosyası
 *
 * KURAL: Uydurma istatistik, sahte yorum veya abartılı garanti vaadi içermez.
 * Sahadan doğrulanmış teknik parke ve zemin uygulama rehberleri.
 */

export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  subsections?: BlogSubsection[];
  tips?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  readTime: string;
  category: string;
  draft: boolean;
  excerpt: string;
  sections: BlogSection[];
  relatedService: {
    title: string;
    href: string;
  };
  contextualLinks?: Array<{
    label: string;
    href: string;
  }>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "parke-kabarmasi-neden-olur-ve-nasil-onlenir",
    title: "Parke Kabarması Neden Olur ve Nasıl Önlenir?",
    metaTitle: "Parke Neden Kabarır ve Bombe Yapar? (Çözüm & Tamir Rehberi)",
    metaDescription: "Parke kabarması, şişme ve bombe yapma nedenleri nelerdir? Sökmeden lokal parke tamiri, genleşme payı düzeltme ve nem önleme çözümlerini hemen inceleyin.",
    date: "2026-02-10",
    readTime: "6 dk okuma",
    category: "Bakım & Tamir",
    draft: false,
    excerpt: "Laminat parkelerde en sık karşılaşılan kabarma, şişme ve bombe yapma sorunlarının teknik nedenleri, 8–12 mm dilatasyon kuralı ve sökmeden lokal tamir yöntemleri.",
    sections: [
      {
        heading: "Parke Neden Kabarır ve Bombe Yapar?",
        paragraphs: [
          "Laminat parkelerin çekirdek katmanı yüksek yoğunluklu ahşap lif levhadan (HDF) üretilir. Doğal ahşap lifleri higroskopik yapıdadır; yani ortamdaki mevsimsel sıcaklık ve bağıl nem değişimlerine göre mikron düzeyinde genleşir ve kışın kuru havada tekrar büzüşür. Doğru döşenmiş bir zeminde bu hareket tamamen normaldir ve gözle fark edilmez.",
          "Sorun, parkenin bu doğal genleşme hareketini karşılayacak boşluğu bulamamasıyla başlar. Montaj sırasında duvar diplerinde, kalorifer borusu etrafında, kapı kasalarının altında veya ağır mutfak adası gibi sabit elemanların bitişiğinde yeterli dilatasyon (genleşme) payı bırakılmazsa plakalar sert engele dayanır. Basınç biriktikçe parke kilitleri gerilir ve zemin genellikle odanın orta hattından yukarı doğru bombe yaparak kabarır."
        ],
        subsections: [
          {
            heading: "8–12 mm Genleşme Payı ve Büyük Alanlarda T Çıta Kuralı",
            paragraphs: [
              "Standart konut uygulamalarında tüm duvar diplerinde, kolon çevresinde ve seramik geçişlerinde 8 ila 12 mm arasında kesintisiz dilatasyon boşluğu bırakılmalıdır. Bu boşluk montaj tamamlandığında 6, 8 veya 10 cm lake ya da MDF süpürgeliklerle tamamen gizlenir; dışarıdan görünmez.",
              "Tek parça halinde döşenen geniş salonlarda veya uzun koridorlarda mesafe 8–10 metreyi aşıyorsa plakaların toplam genleşme miktarı standart duvar payını aşabilir. Bu nedenle oda geçişlerinde kapı eşik profili, çok uzun açık alanlarda ise T çıta genleşme profili kullanılarak zemin iki bağımsız alana bölünmelidir."
            ]
          },
          {
            heading: "Ağır Sabit Mobilyalar ve Kilitleme Hataları",
            paragraphs: [
              "Laminat parke yüzer sistem (floating floor) olarak döşenir; yani şapa yapıştırılmaz ve serbestçe hareket etmesi gerekir. Tavana kadar sabitlenen gömme dolapların veya mutfak tezgah ayaklarının doğrudan laminat parke üzerine oturtulması zemini tek noktadan sabitler. Zemin o yönde hareket edemediğinde karşı kenarda açılma veya orta kısımda kabarma meydana gelir."
            ]
          }
        ],
        tips: [
          "Duvar diplerinde, kapı kasası altlarında ve boru çevresinde en az 8–12 mm genleşme payı bırakılmalıdır.",
          "Uzunluğu veya genişliği 8–10 metreyi aşan alanlarda mutlaka T çıta genleşme profili kullanılmalıdır.",
          "Montaj öncesi parke paketleri açılmadan odada en az 48 saat bekletilerek ortam nemine alıştırılmalıdır."
        ]
      },
      {
        heading: "Zemin Nemi, Şilte Seçimi ve Su Sızıntıları",
        paragraphs: [
          "Parke kabarmasının ikinci büyük nedeni alttan veya üstten gelen nemdir. Yeni teslim binalarda beton şap dışarıdan kuru görünse bile içinde yüksek oranda kalıcı nem barındırabilir. Beton şapın bağıl nemi ölçülmeden (çimento esaslı şapta CM nem ölçümü standart sınırın altına inmeden) yapılan montajlarda HDF çekirdek alttan buharı çeker, kenar birleşimlerinden yukarı doğru şişer ve kalıcı deformasyon oluşur.",
          "Özellikle Pendik, Kartal, Maltepe ve Kadıköy gibi Marmara sahil şeridinde bulunan zemin kat ve bodrum üstü dairelerde mevsimsel rutubet riski daha yüksektir. Bu tür dairelerde sıradan ince köpük yerine mutlaka nem bariyerli (PE folyolu) 2 mm veya 3 mm yüksek yoğunluklu kapalı hücreli şilte ya da 5 mm yalıtımlı kapron kullanılmalıdır. Şilte ek yerlerinin nem bandıyla kapatılması buhar geçişini keser."
        ],
        subsections: [
          {
            heading: "Üstten Su Dökülmesi ve Tesisat Kaçakları",
            paragraphs: [
              "Çamaşır makinesi tahliye kaçakları, kalorifer petek vanası damlamaları, balkon kapısından sızan yağmur suyu veya aşırı ıslak paspasla yapılan temizlikler derz aralarından HDF çekirdeğe ulaşır. Standart AC4/AC5 laminat parkeler anlık dökülmelere dirençlidir ancak suyun saatlerce yüzeyde beklemesi panel kenarlarında kabarmaya yol açar. Islak hacim ve mutfak gibi riskli bölgelerde yüzde 100 suya dayanıklı SPC zemin kaplamaları tercih edilmelidir."
            ]
          }
        ]
      },
      {
        heading: "Kabaran Parke Nasıl Tamir Edilir? Sökmeden Çözüm Mümkün mü?",
        paragraphs: [
          "Kabaran bir parke her zaman tüm dairenin sökülmesini gerektirmez. Doğru müdahale için önce kabarmanın kaynağını ayırmak gerekir: Zemin kuru ve panellerin kilit kenarları sağlamken yalnızca ortada esneyen bir tümsek varsa sorun büyük olasılıkla duvar sıkışmasıdır. Bu durumda yalnızca sıkışmanın olduğu duvarın süpürgelikleri sökülür, parke kenarı dalma testere veya çok amaçlı kesici ile duvardan 10 mm geride kalacak şekilde tıraşlanır. Sıkışma rahatladığında zemin birkaç gün içinde kendi ağırlığıyla tamamen düzleşir.",
          "Eğer kabarma tesisat kaçağı veya su baskını kaynaklıysa önce su sızıntısının kaynağı giderilmeli ve alt şapın tamamen kuruması beklenmelidir. Suyu emerek şişmiş ve kilit tırnakları kırılmış paneller kuruduktan sonra eski formuna dönmez; bu parçalar çevresindeki sağlam sıralara zarar verilmeden sökülür, alt şilte yenilenir ve aynı seri yedek panellerle lokal değişim yapılır. Yedek paket kalmadıysa gardırop altı gibi görünmeyen bir noktadan orijinal parça aktarımıyla renk bütünlüğü korunabilir."
        ],
        tips: [
          "Su hasarı sonrası kabaran parkeye şap tamamen kurumadan yeni parça takılmamalıdır; aksi halde yeni paneller de şişer.",
          "Yeni parke döşetirken olası lokal tamirler için mutlaka 1 paket yedek parkeyi kuru bir ortamda saklayın."
        ]
      },
      {
        heading: "Kabarmayı Baştan Önlemek İçin Usta Kontrol Listesi",
        paragraphs: [
          "Uzun ömürlü ve sessiz bir laminat zemin için işçilik montajdan önce başlar. 2 metrelik mastar ile şap düzlüğünün kontrol edilmesi (2 mm üzerindeki kot farklarının tesviye edilmesi), şap neminin ölçülmesi, doğru yoğunlukta nem bariyerli şilte serilmesi ve kapı kasalarının altının kesilerek parkenin kasa altına rahatça sürülmesi kabarma ve gıcırdama riskini ortadan kaldırır.",
          "Özellikle Pendik, Kartal, Maltepe ve Tuzla hattındaki yeni kentsel dönüşüm dairelerinde teslim sonrası ilk kış sezonunda evin tam ısınmasıyla birlikte şap içindeki artık nem dışarı atılır. Bu dönemde odaların düzenli havalandırılması ve bağıl nemin yüzde 45–60 bandında tutulması HDF çekirdeğin dengede kalmasını sağlar.",
          "Evinizde kabarma, şişme veya gıcırdama yaşıyorsanız İstanbul Anadolu Yakası ve Pendik–Kartal hattında ücretsiz yerinde keşif talep ederek komple yenileme gerekmeden lokal onarım seçeneklerini öğrenebilirsiniz."
        ],
        subsections: [
          {
            heading: "Sık Yapılan 4 Bakım Hatası ve Doğru Temizlik",
            paragraphs: [
              "Laminat parkeyi ıslak ve bol sulu paspasla silmek, yüksek basınçlı buharlı temizleyiciyi tek noktada bekletmek, agresif çamaşır suyu veya ağartıcı kullanmak ve balkon kapısını yağmurlu havalarda aralık bırakmak kenar şişmesinin başlıca kullanıcı kaynaklı sebepleridir. Temizlikte yalnızca iyice sıkılmış nemli mikrofiber mop ve pH nötr laminat temizleyici kullanılmalı; dökülen sıvılar bekletilmeden kurulanmalıdır."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "Parke Tamiri ve Bakımı Hizmetimiz",
      href: "/hizmetler/parke-tamiri"
    },
    contextualLinks: [
      { label: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
      { label: "Suya Dayanıklı SPC Zemin", href: "/hizmetler/pvc-lvt-spc-zemin" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "laminat-parke-mi-spc-zemin-mi",
    title: "Laminat Parke mi SPC Zemin mi? Hangisini Seçmelisiniz?",
    metaTitle: "Laminat Parke mi SPC Zemin mi? Karşılaştırma Rehberi",
    metaDescription: "Mutfak, salon ve ıslak hacimler için laminat ile %100 suya dayanıklı SPC vinil zeminlerin dayanıklılık, ısı yalıtımı ve maliyet karşılaştırması.",
    date: "2026-02-18",
    readTime: "7 dk okuma",
    category: "Malzeme Rehberi",
    draft: false,
    excerpt: "Mutfak, salon ve antreler için laminat parke (AC4/AC5) ile %100 suya dayanıklı SPC taş çekirdekli vinil zeminlerin teknik, akustik ve 2026 maliyet karşılaştırması.",
    sections: [
      {
        heading: "Temel Yapısal Fark: HDF Ahşap Çekirdek mi, SPC Taş Kompozit mi?",
        paragraphs: [
          "Zemin yenilerken ev sahiplerinin en sık sorduğu soru, geleneksel laminat parke ile son yıllarda hızla yaygınlaşan SPC (Stone Plastic Composite) vinil zemin arasındaki farktır. İki ürün de üst yüzeyde gerçekçi ahşap veya taş dokusu sunar ve kilitli sistemle (click) tutkal kullanılmadan döşenir; ancak çekirdek yapıları tamamen farklıdır.",
          "Laminat parkelerin gövdesi yüksek basınç altında preslenmiş ahşap lif levhadan (HDF) üretilir. Genellikle 8 mm, 10 mm veya 12 mm kalınlığında olur ve aşınma direnci AC3 (31. sınıf), AC4 (32. sınıf) ve AC5 (33. sınıf) standartlarıyla ölçülür. SPC zeminler ise kireçtaşı tozu (kalsiyum karbonat) ve PVC polimer bağlayıcıların karışımından oluşan sert mineral çekirdeğe sahiptir. Çoğunlukla 4 mm ile 6 mm kalınlığında üretilir ve alt yüzünde fabrikasyon 1–1.5 mm IXPE akustik şilte entegre olarak gelir."
        ],
        subsections: [
          {
            heading: "Su ve Nem Dayanımı",
            paragraphs: [
              "SPC zeminlerin en büyük üstünlüğü yüzde 100 su geçirmez çekirdeğidir. Su dökülmesi, nemli silme, evcil hayvan kazaları veya mutfak lavabosu çevresindeki ıslaklık SPC panellerde şişmeye neden olmaz. Laminat parkeler ise ahşap bazlı HDF çekirdekleri nedeniyle uzun süre suda kaldığında kenarlardan şişebilir; suya dirençli parafinli veya özel kilitli laminat serileri belirli saatlere kadar koruma sağlasa da tam ıslak hacim ürünü değildir."
            ]
          },
          {
            heading: "Isı, Ses ve Basma Konforu",
            paragraphs: [
              "8 mm veya 10 mm laminat parke altına 2–3 mm kapalı hücreli şilte veya 5 mm kapron serildiğinde zeminde sıcak, hafif esnek ve tok bir ahşap basma hissi verir. SPC zeminler mineral çekirdekli ve daha ince olduğu için çıplak ayakla basıldığında laminata göre biraz daha sert ve serin hissedilebilir; buna karşılık yüksek yoğunluklu mineral gövde yerden ısıtma sistemlerinde ısıyı çok hızlı iletir."
            ]
          }
        ]
      },
      {
        heading: "Alt Zemin Düzlüğü ve Montaj Standartları",
        paragraphs: [
          "Montaj kalitesi açısından iki ürün arasındaki en kritik teknik fark alt zemin toleransıdır. Laminat parke 8–12 mm kalınlığı ve altındaki 2–3 mm şilte sayesinde şaptaki 1–2 mm'lik çok küçük pürüzleri tolere edebilir. SPC zeminler ise 4–5 mm gibi ince profillere ve hassas kilit tırnaklarına sahiptir; alt şapta çukur, harç tümseği veya derin seramik derzi varsa basıldıkça kilit tırnakları kırılabilir.",
          "Bu nedenle SPC montajından önce 2 metrelik mastar ile zemin kontrolü şarttır. Eski seramik üzerine SPC döşenecekse 2 mm'den derin derz araları mutlaka uygun dolgu macunu veya ince self-leveling tesviye şapıyla düzeltilmelidir. Ayrıca entegre IXPE şilteli SPC panellerin altına ekstra yumuşak laminat şiltesi serilmemelidir; fazla esneme kilit sistemine zarar verir."
        ],
        tips: [
          "Entegre şilteli SPC panellerin altına ikinci bir yumuşak şilte sermeyin; kilit tırnakları kırılabilir.",
          "Mevcut seramik üzerine SPC döşenecekse derin derz kanalları montaj öncesi düzeltilmelidir.",
          "Her iki sistemde de duvar diplerinde mevsimsel genleşme için 8–10 mm dilatasyon payı bırakılmalıdır."
        ]
      },
      {
        heading: "Oda Bazlı Seçim: Hangi Alanda Hangisi Daha Mantıklı?",
        paragraphs: [
          "Tek bir malzemeyi tüm eve zorlamak yerine kullanım senaryosuna göre karar vermek hem bütçeyi hem konforu optimize eder. Salon, oturma odası ve yatak odalarında doğal ahşap sıcaklığı, geniş renk/derz seçeneği ve ekonomik maliyetiyle 8 mm veya 10 mm AC4/AC5 laminat parke hala en dengeli tercihtir.",
          "Mutfak, antre, koridor, çamaşır odası, kapalı balkon geçişleri ve evcil hayvan bulunan zeminlerde ise sıvı dökülmelerine ve yoğun çizilmelere karşı SPC zemin belirgin bir avantaj sağlar. Açık mutfaklı yeni dairelerde (özellikle Pendik Kurtköy, Kartal ve Ataşehir'deki modern sitelerde) salon ile mutfağı tek parça, kesintisiz ve suya güvenli biçimde geçmek isteyen ev sahipleri sıkça SPC veya üst segment suya dirençli laminat tercih etmektedir."
        ]
      },
      {
        heading: "2026 Maliyet ve İşçilik Karşılaştırması",
        paragraphs: [
          "Malzeme birim fiyatında kaliteli bir SPC zemin, aynı metrajdaki standart 8 mm AC4 laminat parkeye göre genellikle yüzde 30 ila 60 daha yüksek maliyetlidir. İşçilik tarafında standart laminat parke döşeme işçiliği 2026 sezonunda tahmini 150–250 TL/m² aralığındayken, SPC uygulamalarında zemin tesviyesi veya seramik derz dolgusu gerekirse hazırlık kalemi bütçeye eklenir.",
          "Karar verirken toplam daire metrekaresine yüzde 7–10 fire payı eklemeyi unutmayın. Ücretsiz lazer keşif sırasında şap düzlüğünüzü ve kullanım alışkanlıklarınızı değerlendirerek eviniz için en uzun ömürlü ve ekonomik çözümü birlikte belirleyebiliriz."
        ],
        subsections: [
          {
            heading: "Çizilme, Güneş Işığı ve Ağır Mobilya Performansı",
            paragraphs: [
              "SPC zeminlerin üst yüzeyinde genellikle 0.30 mm (konut) veya 0.55 mm (ticari/yoğun trafik) şeffaf aşınma tabakası bulunur. Evcil hayvan tırnaklarına ve dökülen suya karşı çok dirençlidir; ancak doğrudan yaz güneşi alan geniş camlı güney cephe salonlarda SPC'nin termal genleşmesini önlemek için güneşlik kullanımı ve 8–10 mm duvar genleşme payı bırakılması gerekir. Laminat parkede ise AC4 (32. sınıf) ve AC5 (33. sınıf) yüzeyler sandalye tekerleği ve mobilya sürtünmelerine karşı yüksek direnç sunar.",
              "Ayrıca iki zemin tipini aynı evde birlikte kullanmak da oldukça yaygındır. Örneğin salon ve yatak odalarında 10 mm derzli laminat parke, mutfak ve antrede ise aynı ahşap tonunda 5 mm SPC zemin uygulanarak arada zarif bir alüminyum geçiş profiliyle hem bütçe korunur hem de ıslak hacimlerde tam su güvenliği sağlanır."
            ]
          },
          {
            heading: "Hızlı Karar Kontrol Listesi",
            paragraphs: [
              "Mutfak, banyo önü, antre, yazlık ev veya zemin kat nemli daireler için SPC zemin öncelikli tercihtir. Kuru yaşam alanları, sıcak basma hissi, yüksek ses yalıtımı ve bütçe verimliliği önceliğinizse AC4/AC5 sınıfı 8–10 mm derzli laminat parke ile 2–3 mm yüksek yoğunluklu şilte kombinasyonu uzun yıllar beklentinizi karşılar."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "Suya Dayanıklı SPC & LVT Zemin Hizmetimiz",
      href: "/hizmetler/pvc-lvt-spc-zemin"
    },
    contextualLinks: [
      { label: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
      { label: "Yerden Isıtmalı Parke", href: "/hizmetler/yerden-isitmali-zemin-parke" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "yerden-isitmali-evde-parke-secimi",
    title: "Yerden Isıtmalı Evde Parke Seçimi ve Döşeme Kuralları",
    metaTitle: "Yerden Isıtmalı Evde Parke Seçimi | Teknik Montaj Kuralları",
    metaDescription: "Yerden ısıtmalı evlerde kullanılacak parke kalınlığı, folyolu delikli şilte tipi ve ilk çalıştırmada dikkat edilmesi gereken termal kurallar.",
    date: "2026-02-25",
    readTime: "6 dk okuma",
    category: "Teknik Bilgi",
    draft: false,
    excerpt: "Yerden ısıtmalı zeminlerde R ısıl direnç sınırı (0.15 m²K/W), 8–10 mm parke kalınlığı, termal delikli şilte seçimi ve kademeli ilk çalıştırma kuralları.",
    sections: [
      {
        heading: "Isıl Direnç (R Değeri) ve Doğru Parke Kalınlığı",
        paragraphs: [
          "Yerden ısıtma sistemleri düşük gidiş suyu sıcaklığıyla geniş yüzeyden homojen ısı yayma prensibiyle çalışır. Zemin üzerine döşenen parke ve altındaki şilte ne kadar yalıtkan olursa ısı odaya o kadar zor geçer; bu da kombinin daha yüksek derecede çalışmasına, yakıt faturasının artmasına ve parkenin alt katmanında aşırı ısınma kaynaklı açılmalara yol açar.",
          "Avrupa ve Türkiye zemin standartlarına göre yerden ısıtmalı bir zeminde parke + şilte kombinasyonunun toplam ısıl direnci (R değeri) 0.15 m²K/W sınırını geçmemelidir. Satın alacağınız laminat veya SPC ürünün ambalajında ve teknik föyünde mutlaka yerden ısıtmaya uygundur piktogramı bulunmalıdır."
        ],
        subsections: [
          {
            heading: "8 mm mi, 10 mm mi, 12 mm mi?",
            paragraphs: [
              "Yerden ısıtmalı evlerde en dengeli ısı transferini 8 mm ve 10 mm kalınlığındaki yüksek yoğunluklu HDF çekirdekli laminat parkeler (AC4/AC5) veya 4–5 mm SPC zeminler sağlar. 12 mm çok kalın laminatlar veya 18–20 mm masif ahşap parkeler yüksek ısıl direnç oluşturdukları için yerden ısıtma verimini belirgin şekilde düşürür ve kuruma sezonunda derz açılması riskini artırır."
            ]
          }
        ]
      },
      {
        heading: "Yerden Isıtmada Şilte Seçimi Neden Hayati Önem Taşır?",
        paragraphs: [
          "Yerden ısıtmalı evlerde yapılan en yaygın ve maliyetli hata, montaj sırasında sıradan 5 mm kalın kapron veya standart köpük şilte kullanmaktır. Kalın sünger ve kapron malzemeler doğaları gereği ısı yalıtımı yapar; yani yerden gelen sıcaklığı odaya geçirmek yerine beton şapın içine hapseder.",
          "Doğru uygulama için ısıl direnci 0.01–0.04 m²K/W aralığında olan, 1.5 mm veya 2 mm kalınlığında yüksek yoğunluklu termal iletken şilteler (perfore/delikli poliüretan veya alüminyum buhar bariyerli özel yerden ısıtma şiltesi) kullanılmalıdır. Buhar bariyeri betondaki artık nemin parkeye çıkmasını engellerken, yüksek yoğunluklu ince doku ısıyı doğrudan üst yüzeye taşır."
        ],
        tips: [
          "Yerden ısıtmalı zeminde kesinlikle 5 mm standart kapron veya kalın sünger şilte kullanmayın.",
          "Şilte ek yerlerini nem bariyeri bütünlüğünü korumak için alüminyum bantla birleştirin.",
          "Toplam R değeri = Parke R değeri + Şilte R değeri ≤ 0.15 m²K/W kuralını mutlaka doğrulayın."
        ]
      },
      {
        heading: "Montaj Öncesi Hazırlık ve 48 Saat Kuralı",
        paragraphs: [
          "Özellikle Pendik Kurtköy, Yenişehir, Kartal ve Sancaktepe'deki yeni teslim yerden ısıtmalı sitelerde şapın tamamen kurumuş olması ilk şarttır. Yeni dökülen şapın üzerinde sistem en az bir ısıtma-soğutma çevriminden (şap kurutma protokolü) geçmiş olmalı ve şap nemi standart sınırın (çimento şapta <%1.8 CM) altına inmiş olmalıdır.",
          "Döşeme işlemine başlamadan en az 48 saat önce yerden ısıtma sistemi kapatılmalı veya şap yüzey sıcaklığı 18–20 °C seviyesine düşürülmelidir. Aynı 48 saat boyunca kapalı haldeki parke paketleri döşenecek odanın ortasında yatay şekilde bekletilerek ortam sıcaklığına ve nemine aklimatize edilmelidir."
        ]
      },
      {
        heading: "Genleşme Payı ve Kademeli İlk Çalıştırma",
        paragraphs: [
          "Yerden ısıtmalı zeminlerde kış ve yaz dönemleri arasındaki sıcaklık farkı radyatörlü evlere göre daha belirgindir. Bu nedenle duvar diplerinde, kolon etrafında ve oda geçişlerinde standart 8 mm yerine 10–12 mm genişliğinde dilatasyon payı bırakılması ve geniş salonlarda T çıta kullanılması uzun ömürlü montaj için zorunludur.",
          "Montaj tamamlandıktan sonra ısıtma sistemi bir anda yüksek dereceye açılmamalıdır. İlk çalıştırmada su sıcaklığı günde en fazla 5 °C artırılarak kademeli olarak ideal seviyeye çıkarılmalı ve parke yüzey sıcaklığı hiçbir zaman 27 °C'yi geçmemelidir. Doğru şilte ve teknik dilatasyonla döşenen yerden ısıtmalı parkeler yıllarca sessiz, verimli ve sorunsuz hizmet verir."
        ],
        subsections: [
          {
            heading: "Yerden Isıtmada Halı Kullanımı ve Kışın Nem Dengesi",
            paragraphs: [
              "Yerden ısıtmalı evlerde kalın ve tabanı kauçuk kaplı halıların tüm zemini kapatacak şekilde serilmesi, ısının odaya çıkmasını engelleyerek parke yüzeyinde lokal aşırı ısınmaya (27 °C üzeri sıcaklıklara) yol açabilir. Bu durum uzun vadede parke kilitlerinde kurumaya ve ince derz açılmalarına neden olur. İnce dokulu, nefes alan halılar tercih edilmeli ve kış aylarında ev içi bağıl nemin yüzde 40'ın altına düşmemesi için odalar dengeli havalandırılmalıdır."
            ]
          },
          {
            heading: "Yerden Isıtmalı Evlerde Sık Sorulan Teknik Sorular",
            paragraphs: [
              "Yerden ısıtmalı evde derzli parke mi derzsiz parke mi daha iyidir? Isınma ve soğuma döngülerinde ahşap çekirdek mikron düzeyinde hareket ettiği için 4V derzli laminat parkeler bu doğal hareketi görsel olarak çok daha iyi gizler. Süpürgelik olarak ise ısı değişimlerinden etkilenmeyen, esnek montaj yapıştırıcısıyla sabitlenen 8–10 cm lake MDF süpürgelikler tercih edilmelidir.",
              "Pendik Kurtköy, Yenişehir, Kartal, Tuzla ve Anadolu Yakası'ndaki yerden ısıtmalı yeni sitelerde şap nem kontrolü, termal iletken şilte seçimi ve 10–12 mm genleşme standartlarıyla ücretsiz lazer keşif hizmeti sunuyoruz."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "Yerden Isıtmalı Parke Döşeme Hizmetimiz",
      href: "/hizmetler/yerden-isitmali-zemin-parke"
    },
    contextualLinks: [
      { label: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
      { label: "SPC Zemin Kaplama", href: "/hizmetler/pvc-lvt-spc-zemin" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "esyali-evde-parke-degisimi-nasil-yapilir",
    title: "Eşyalı Evde Parke Değişimi Nasıl Yapılır?",
    metaTitle: "Eşyalı Evde Parke Döşeme Nasıl Yapılır? (Oda Oda Süreç)",
    metaDescription: "Evinizi boşaltmadan oda oda eşya kaydırarak laminat parke döşeme süreci. Tozsuz çalışma, eşya koruma ve adım adım uygulama rehberini inceleyin.",
    date: "2026-03-01",
    readTime: "6 dk okuma",
    category: "Uygulama",
    draft: false,
    excerpt: "Evinizi nakliyeyle boşaltmadan oda oda eşya kaydırarak parke yenileme süreci, ağır mobilya koruma, tozsuz kesim ve 2026 işçilik detayları.",
    sections: [
      {
        heading: "Evi Boşaltmadan Parke Değişimi Mümkün mü?",
        paragraphs: [
          "Eşyalı bir evde yaşayan pek çok ev sahibi, mobilyaları depoya kaldırma veya nakliye tutma zahmeti yüzünden yıllarca eskiyen parkelerini yenilemeyi erteler. Oysa doğru planlama ve deneyimli bir usta ekibiyle evi tamamen boşaltmadan, yaşam düzeninizi bozmadan tüm dairenin parkelerini yenilemek mümkündür.",
          "Eşyalı evde parke değişiminin temel prensibi oda oda veya bölge bölge ilerlemektir. Evin tamamını tek seferde dağıtmak yerine her aşamada yalnızca çalışılan odanın zemini açılır, zemin temizlenip yeni parke ve süpürgeliği tamamlandıktan sonra mobilyalar yeni zemine geri alınarak sıradaki odaya geçilir."
        ],
        subsections: [
          {
            heading: "Adım Adım Oda Oda Uygulama Akışı",
            paragraphs: [
              "1. Planlama ve başlangıç odası: Genellikle en az eşyalı odadan veya salonun bir yarısından başlanır. Küçük eşyalar, halılar, sandalyeler ve sehpalar koridora ya da bitişik odaya alınır.",
              "2. Eski zemin sökümü ve süpürme: Mevcut parke veya halıfleks sökülerek anında dayanıklı moloz çuvallarına doldurulur; alt şap süpürülüp harç artıkları kazınır.",
              "3. Şilte serimi ve yeni parke montajı: Nem bariyerli şilte serilir, ışık açısına uygun yönde kilitli parke döşenir ve duvar diplerinde 8–12 mm genleşme payı bırakılır.",
              "4. Süpürgelik ve geçiş: Çalışılan duvarların 45° gönye kesimli süpürgelikleri takılır, mobilya ayaklarına keçe yapıştırılarak eşyalar yeni zemine güvenle aktarılır ve diğer odaya geçilir."
            ]
          }
        ]
      },
      {
        heading: "Usta Gelmeden Önce Ev Sahibinin Yapması Gereken Hazırlıklar",
        paragraphs: [
          "Uygulamanın hızlı ve hasarsız ilerlemesi için montaj sabahından önce yapılacak birkaç basit hazırlık hem süreyi kısaltır hem eşyalarınızı korur. Gardırop, şifonyer ve kitaplık gibi büyük mobilyaların içindeki ağır eşyaların boşaltılması gerekir; dolu bir gardırobu kaydırmak mobilyanın menteşe ve gövde bağlantılarına zarar verebilir.",
          "TV ünitesi, bilgisayar, cam aksesuar, tablo ve kırılacak mutfak eşyalarının güvenli bir odaya alınması, elektrik ve internet kablolarının prizden çekilmesi önerilir. Büyük ve ağır gardıropların sökülmesi gerekiyorsa montaj öncesi marangoz desteği planlanması ya da dolabın çevresindeki döşeme stratejisinin keşifte kararlaştırılması gerekir."
        ],
        tips: [
          "Gardırop, komodin ve kitaplıkların içini boşaltmak mobilyaların kaydırılırken esnemesini önler.",
          "Kırılacak cam eşyaları ve elektronik cihazları çalışılmayan güvenli bir odaya toplayın.",
          "Yeni parkeyi korumak için tüm koltuk, masa ve dolap ayaklarına kalın keçe pedler hazırlayın."
        ]
      },
      {
        heading: "Tozsuz Çalışma ve Eşya Koruma Standartları",
        paragraphs: [
          "Eşyalı evde en büyük endişe talaş ve tozdur. Profesyonel uygulamada laminat parke ve süpürgelik kesimleri oda içinde değil, balkon, teras veya açık koridor gibi alanlarda vakumlu kesim ekipmanlarıyla yapılır. Oda içindeki büyük koltuk ve yatakların üzeri ince koruyucu naylon örtülerle kapatılır.",
          "Eski parke sökümü sırasında çıkan atıklar oda ortasında yığılmadan doğrudan çuvallanır. Kapı altları yeni zemin kotuna sürtüyorsa kapılar menteşeden alınıp balkon veya koridorda kontrollü şekilde tıraşlanır. İş bitiminde tüm odalar süpürülerek yaşanabilir temizlikte teslim edilir."
        ]
      },
      {
        heading: "Süre ve İşçilik Maliyeti Boş Daireye Göre Nasıl Değişir?",
        paragraphs: [
          "80–100 m² standart boş bir dairede laminat parke ve süpürgelik montajı çoğu zaman 1 iş gününde biterken, eşyalı dairelerde mobilyaların oda oda taşınması, korunması ve kademeli çalışma nedeniyle süre genellikle 1.5 ila 2 iş gününe uzar.",
          "Maliyet tarafında standart boş daire işçiliğine (2026 tahmini 150–250 TL/m²) eşya yoğunluğuna ve ağır mobilya sayısına bağlı olarak cüzi bir eşya taşıma/kademeli çalışma payı eklenir. Pendik, Kartal ve tüm İstanbul genelinde yaptığımız ücretsiz lazer keşifte odalarınızdaki eşya durumunu yerinde görerek net süre ve tek kalemde şeffaf fiyat teklifi sunuyoruz."
        ],
        subsections: [
          {
            heading: "Büyük Gardırop, Beyaz Eşya ve Kapı Altı Detayları",
            paragraphs: [
              "Sabit raylı sistem veya tavana kadar uzanan gömme gardıropların yerinden oynatılması mümkün değilse iki yöntem uygulanır: Müşteri marangoz aracılığıyla dolabı demonte ettirebilir ya da dolap bazasının hemen önünden 8–10 mm genleşme payı bırakılarak L profil/çeyrek çıta ile estetik bir bitiş yapılabilir. Çamaşır makinesi ve buzdolabı gibi ağır beyaz eşyalar ise çizilmez koruma levhaları üzerinden kaydırılarak taşınır.",
              "Yeni parke ile altındaki şilte eski zeminden birkaç milimetre daha yüksek kalırsa oda kapıları zemine sürtebilir. Montaj sırasında her odanın kapısı tek tek kontrol edilir, gerekirse menteşeden alınıp balkon veya koridorda elektrikli planya ile milimetrik tıraşlanarak sorunsuz açılıp kapanması sağlanır."
            ]
          },
          {
            heading: "Çalışma Günü Evde Kalınabilir mi?",
            paragraphs: [
              "Evet, kilitli laminat parke montajında ağır kimyasal yapıştırıcı veya keskin kokulu vernik kullanılmadığı için aynı akşam evinizde rahatlıkla kalabilirsiniz. Süpürgelik montajında kullanılan kokusuz akrilik mastik ve hibrit polimer yapıştırıcılar kısa sürede kurur; iş bitiminde mobilyalarınız keçe koruyucularla yerine yerleştirilir ve yaşam alanınız temiz şekilde teslim edilir."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "Laminat Parke Döşeme Hizmetimiz",
      href: "/hizmetler/laminat-parke-doseme"
    },
    contextualLinks: [
      { label: "Eski Parke Sökümü", href: "/hizmetler/eski-parke-sokumu" },
      { label: "Süpürgelik Montajı", href: "/hizmetler/supurgelik-montaji" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "derzli-ve-derzsiz-parke-farki",
    title: "Derzli ve Derzsiz Parke Farkı Nedir? Hangisi Daha Kullanışlı?",
    metaTitle: "Derzli mi Derzsiz Parke mi? Hangisi Daha Kullanışlı? (2026)",
    metaDescription: "Derzli ve derzsiz laminat parke farkları: temizlik kolaylığı, su ve kir tutma durumu, dayanıklılık ve 2026 usta tavsiyeleriyle doğru parkeyi seçin.",
    date: "2026-03-08",
    readTime: "6 dk okuma",
    category: "Tasarım & Seçim",
    draft: false,
    excerpt: "4V derzli ve derzsiz laminat parkelerin estetik, temizlik, mevsimsel genleşme ve 8/10/12 mm kalınlık açısından detaylı karşılaştırması.",
    sections: [
      {
        heading: "Derz (V Kanal) Nedir ve Görünümü Nasıl Değiştirir?",
        paragraphs: [
          "Laminat parke seçerken renk ve doku kadar önemli bir diğer karar, panellerin birleşim kenarlarının derzli mi yoksa derzsiz mi olacağıdır. Derzli (4V veya 2V) parkelerde her plakanın dört veya iki kenarında 1–2 mm derinliğinde 45 derecelik pah (V oluk) bulunur. Paneller kilitlendiğinde bu oluklar her tahtayı görsel olarak ayırır ve zemine gerçek masif ahşap döşeme derinliği kazandırır.",
          "Derzsiz parkelerde ise panel kenarları dik ve düzdür; plakalar birbirine sıfır yanaşarak kesintisiz, yekpare ve düz bir yüzey oluşturur. Minimalist veya küçük odalarda tek parça zemin algısı isteyenler derzsiz modelleri, daha sıcak ve doğal ahşap karakteri arayanlar ise derzli serileri tercih eder."
        ],
        subsections: [
          {
            heading: "Kalınlık (8 mm, 10 mm, 12 mm) ve Aşınma Sınıfı İlişkisi",
            paragraphs: [
              "Derzli laminat parkeler çoğunlukla 8 mm, 10 mm ve 12 mm kalınlıklarında ve AC4 (32. sınıf) veya AC5 (33. sınıf) aşınma direnciyle üretilir. Kalınlık arttıkça V kanalın derinliği daha belirginleşir, kilit profili güçlenir ve yürüme sesi daha tok hale gelir. Derzsiz modeller ise genellikle 8 mm AC3/AC4 segmentinde daha ekonomik fiyatlarla bulunur."
            ]
          }
        ]
      },
      {
        heading: "Mevsimsel Genleşme ve Uzun Vadeli Dayanıklılık Farkı",
        paragraphs: [
          "Sahada yıllar içinde en çok gözlemlenen fark, mevsimsel nem değişimlerinin zemine yansımasıdır. Kış aylarında kalorifer ve kombi çalıştığında ev içi nem düşer ve HDF çekirdek mikron düzeyinde çekilir. Derzsiz parkelerde iki panel arasında oluşan en ufak milimetrik açılma, kesintisiz düz yüzeyde hemen göze çarpar ve kenar soyulmalarına daha açık hale gelir.",
          "Derzli parkelerde ise V oluk tasarımı bu doğal mikro hareketleri estetik bir çizgi içinde gizler. Ayrıca pahlı kenar yapısı sayesinde mobilya sürüklenmesi veya yoğun yürüme sırasında keskin köşe kalkması (kenar şişmesi/çıtlaması) riski derzsiz parkelere göre belirgin biçimde daha düşüktür."
        ],
        tips: [
          "Güneş ışığının zemine paralel vurduğu geniş salonlarda derzli parke zemin dalgalanmalarını ve mikro açılmaları çok daha iyi kamufle eder.",
          "Yoğun kullanılan salon ve koridorlarda minimum AC4 (32. sınıf) ve 8–10 mm kalınlık tercih edilmelidir."
        ]
      },
      {
        heading: "Derzli Parke Kir ve Su Tutar mı? Temizlik Gerçekleri",
        paragraphs: [
          "Derzli parkelerle ilgili en yaygın çekince, V kanalların içine toz, kırıntı veya su dolacağı düşüncesidir. Eski nesil kalitesiz ürünlerde bu sorun yaşanabilse de günümüzün AGT, Çamsan, VarioClic ve Floorpan gibi güncel derzli serilerinde V oluklar özel hidrofobik (su itici) boya ve melamin lakla kaplıdır.",
          "Elektrik süpürgesinin yumuşak fırçalı başlığı kanallardaki ince tozu tek geçişte çeker; iyice sıkılmış nemli mikrofiber mop ile silindiğinde oluk içinde su birikmez. Dikkat edilmesi gereken tek kural, hem derzli hem derzsiz laminatta bol suyla paspas yapmamak ve buharlı temizleyiciyi yüksek nemde uzun süre tek noktada tutmamaktır."
        ]
      },
      {
        heading: "Süpürgelik Uyumu ve Doğru Döşeme Yönü",
        paragraphs: [
          "Seçtiğiniz parkenin şıklığını ortaya çıkaran son dokunuş döşeme yönü ve süpürgelik seçimidir. Panellerin odanın ana penceresinden gelen doğal ışığa paralel döşenmesi ek yerlerinin daha pürüzsüz görünmesini sağlar. Derzli açık meşe, ceviz veya gri tonlu parkeler, 8 cm ya da 10 cm beyaz lake MDF süpürgelik ve 45° gönye köşe kesimiyle birleştiğinde mekanı çok daha ferah ve modern gösterir.",
          "Pendik, Kartal ve Anadolu Yakası'ndaki ücretsiz keşiflerimizde numune kartelalarıyla birlikte odanızın ışık açısını değerlendirip hem parke hem süpürgelik seçiminizde net teknik öneri sunuyoruz."
        ],
        subsections: [
          {
            heading: "Küçük Odalarda ve Dar Koridorlarda Hangisi Daha Ferah Durur?",
            paragraphs: [
              "Küçük yatak odaları veya dar koridorlarda açık meşe, doğal kum rengi veya açık gri tonlarında 2V (yalnızca uzun kenarı derzli) ya da derzsiz parkeler mekanı olduğundan daha uzun ve kesintisiz gösterir. Geniş salonlarda, açık mutfaklı yaşam alanlarında ve yüksek tavanlı dairelerde ise 4V derzli, 10 mm veya 12 mm kalınlığındaki geniş plank seriler mekana belirgin bir mimari derinlik ve ahşap sıcaklığı katar."
            ]
          },
          {
            heading: "Fiyat ve Montaj İşçiliğinde Fark Var mı?",
            paragraphs: [
              "Malzeme fiyatında derzli parkeler üretimdeki pah işleme ve lak kaplama aşaması nedeniyle aynı kalınlıktaki derzsiz modellere göre genellikle yüzde 10–20 aralığında daha yüksek fiyatlıdır. Montaj işçiliğinde ise standart düz döşeme 8–10 mm derzli ve derzsiz parkeler aynı kilit prensibiyle uygulandığı için m² işçilik bedeli değişmez; yalnızca balıksırtı veya Chevron gibi özel açılı kesim isteyen desenlerde işçilik ve fire oranı artar."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "Süpürgelik Montajı Hizmetimiz",
      href: "/hizmetler/supurgelik-montaji"
    },
    contextualLinks: [
      { label: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "parke-doseme-maliyeti-nelere-gore-degisir",
    title: "Parke Döşeme Maliyeti Nelere Göre Değişir?",
    metaTitle: "Parke Döşeme Maliyeti Nelere Göre Değişir? | 2026 Rehberi",
    metaDescription: "Laminat parke m² işçilik fiyatları, fire hesabı (%7–10), süpürgelik tül metresi, eski zemin sökümü ve eşya durumunun 2026 bütçesine etkisi.",
    date: "2026-03-15",
    readTime: "7 dk okuma",
    category: "Fiyat Rehberi",
    draft: false,
    excerpt: "2026 laminat parke m² işçilik aralıkları, %7–10 fire ve paket hesabı, süpürgelik tül metresi, eski parke sökümü ve eşyalı daire maliyet faktörleri.",
    sections: [
      {
        heading: "Toplam Parke Bütçesini Oluşturan 3 Ana Sütun",
        paragraphs: [
          "Evinizin veya ofisinizin zeminini yenilerken yalnızca parkenin metrekare paket fiyatına bakarak bütçe çıkarmak çoğu zaman eksik hesaplamaya yol açar. Gerçekçi bir parke döşeme maliyeti her zaman üç ayrı kalemin toplamından oluşur: malzeme bedeli, montaj işçiliği ve varsa zemin hazırlığı.",
          "1. Malzeme Bedeli: Net alan + fire payı üzerinden hesaplanan parke paketleri, 2–3 mm nem bariyerli şilte (veya 5 mm kapron / yerden ısıtma şiltesi), tül metre bazında süpürgelik boyları, kapı geçiş çıtaları ve montaj yapıştırıcısı/mastik gibi sarf malzemeler.",
          "2. Montaj İşçiliği: Metrekare bazında kilitli parke döşeme işçiliği (2026 sezonunda standart laminat için tahmini 150–250 TL/m²), tül metre bazında 45° gönye kesimli süpürgelik montajı ve gerekiyorsa kapı altı tıraşlama.",
          "3. Zemin Hazırlığı: Eski parke veya halıfleks sökümü, çivi ve harç pürüzlerinin kazınması, moloz çuvallama ve şapta kot farkı varsa lokal tesviye harcı uygulaması."
        ]
      },
      {
        heading: "Metrekare Fire Hesabı (%7–10) ve Örnek Paket Hesaplaması",
        paragraphs: [
          "Parke siparişi verirken net taban alanı kadar paket almak neredeyse her zaman malzeme eksikliğine neden olur. Duvar bitişleri, kolon kenarları, kapı kasaları ve koridor dönüşlerinde yapılan kesimler nedeniyle belirli bir fire oluşur.",
          "Standart düz döşeme (dikdörtgen odalar) için net alana yüzde 7 ila 10 arasında fire eklemek güvenli standarttır. Çok girintili çıkıntılı odalarda, çapraz (diyagonal) döşemede veya balıksırtı / Chevron modellerde kesim firesi yüzde 12 ila 15 seviyelerine çıkar."
        ],
        subsections: [
          {
            heading: "Örnek 80 m² (2+1) Daire Hesabı",
            paragraphs: [
              "Lazer metre ile net 80 m² ölçülen standart bir 2+1 dairede yüzde 8 fire eklendiğinde yaklaşık 86.4 m² parke gerekir. Seçilen laminat serisinin 1 paketi 2.0 m² ise 44 paket (88 m²) sipariş verilmesi hem montajın kesintisiz bitmesini sağlar hem de ileride olası lokal tamirler için elde yedek parça bırakır. Aynı 80 m² dairede duvar çevresine göre yaklaşık 70–75 tül metre süpürgelik ve 90 m² şilte ihtiyacı doğar."
            ]
          }
        ],
        tips: [
          "Düz döşemede %7–10, balıksırtı veya çok girintili planlarda %12–15 fire payı hesaplayın.",
          "Süpürgelik miktarını oda çevre uzunluklarını toplayıp kapı boşluklarını düşerek tül metre (m) cinsinden hesaplayın."
        ]
      },
      {
        heading: "İşçilik Birim Fiyatını Değiştiren 5 Temel Faktör",
        paragraphs: [
          "Aynı ilçede iki farklı 80 m² daire için verilen işçilik teklifleri fiziksel koşullara göre farklılık gösterebilir. Bunun temel nedenleri şunlardır:",
          "• Metraj Büyüklüğü: 100 m² ve üzeri açık planlı alanlarda ekip kurulumu tek seferde yapıldığı için birim m² işçilik daha ekonomik olur; 15–25 m² gibi çok küçük tek oda işlerinde ise sabit servis ve ekip maliyeti nedeniyle asgari paket ücret uygulanır.",
          "• Eşyalı / Boş Daire Durumu: Boş dairede 1 günde biten montaj, eşyalı evde mobilyaların oda oda korunarak kaydırılması nedeniyle ilave iş gücü ve süre gerektirir.",
          "• Parke Tipi ve Deseni: Standart düz laminat döşeme ile balıksırtı/Chevron kilitli montaj veya SPC/masif uygulamalarının kesim hassasiyeti ve işçilik süresi farklıdır.",
          "• Süpürgelik Türü: Klipsli plastik süpürgelik ile 8–10 cm beyaz lake MDF süpürgeliğin 45° gönye kesimi ve akrilik mastik dolgusu farklı el işçiliği ister.",
          "• Eski Zemin Sökümü ve Kat Durumu: Yapışkanlı veya ziftli eski parke sökümü ile asansörsüz yüksek katlara malzeme taşınması iş planını doğrudan etkiler."
        ]
      },
      {
        heading: "Ücretsiz Lazer Keşif Neden Sürpriz Masrafı Önler?",
        paragraphs: [
          "Telefon üzerinden göz kararı verilen düşük fiyatlar çoğu zaman montaj günü çıkan kapı altı sürtmesi, şap eğriliği, eksik paket veya ekstra süpürgelik masraflarıyla beklenmedik şekilde yükselir. Pendik, Kartal, Maltepe, Tuzla, Kadıköy ve tüm İstanbul genelinde sunduğumuz ücretsiz lazer keşif hizmetiyle net metrajı, fire oranını, şap nemini ve kapı kotlarını önceden ölçüyor; işe başlamadan önce tek kalemde şeffaf ve net teklif veriyoruz."
        ],
        subsections: [
          {
            heading: "Malzemeyi Kendiniz mi Almalısınız, Anahtar Teslim mi?",
            paragraphs: [
              "Bütçe planlamasında iki esnek seçenek bulunur: Parke, şilte ve süpürgeliği dilediğiniz yapı market veya bayiden kendiniz temin edip yalnızca profesyonel montaj işçiliği alabilirsiniz (2026 tahmini 150–250 TL/m²). Alternatif olarak AGT, Çamsan, VarioClic veya Floorpan gibi bilinen markalardan keşif sırasında kartela seçerek malzeme + nakliye + işçilik dahil tek elden anahtar teslim teklif talep edebilirsiniz. Her iki seçenekte de metraj ve fire hesabı lazer ölçümle yapıldığı için gereksiz fazla paket alma riski ortadan kalkar."
            ]
          },
          {
            heading: "Şilte ve Süpürgelik Seçiminin Toplam Bütçeye Etkisi",
            paragraphs: [
              "Toplam bütçede çoğu zaman gözden kaçan ancak konforu doğrudan belirleyen iki yardımcı kalem şilte ve süpürgeliktir. Standart 2 mm köpük şilte en ekonomik seçenektir; ancak alt kata ses geçişini azaltmak ve nem koruması sağlamak için 3 mm yüksek yoğunluklu kapalı hücreli şilte veya 5 mm kapron küçük bir bütçe farkıyla çok daha uzun ömürlü performans verir. Süpürgelikte ise 8–10 cm beyaz lake MDF modeller, 45° gönye köşe kesimi ve akrilik mastik bitişiyle mekanın genel değerini belirgin biçimde yükseltir."
            ]
          }
        ]
      }
    ],
    relatedService: {
      title: "2026 Parke Döşeme Fiyat Rehberi",
      href: "/parke-doseme-fiyatlari"
    },
    contextualLinks: [
      { label: "Laminat Parke Döşeme", href: "/hizmetler/laminat-parke-doseme" },
      { label: "Eski Parke Sökümü", href: "/hizmetler/eski-parke-sokumu" },
      { label: "Süpürgelik Montajı", href: "/hizmetler/supurgelik-montaji" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" }
    ]
  },
  {
    slug: "sistre-cila-nedir-ne-zaman-yapilir",
    title: "Sistre Cila Nedir, Ne Zaman Yapılır? Masif Parkeyi Sökmeden Yenileme Rehberi",
    metaTitle: "Sistre Cila Nedir, Ne Zaman Yapılır? | Parke Ustam",
    metaDescription: "Masif ve lamine parkelerde tozsuz sistre zımparalama, su bazlı ve çift komponentli cila seçimi, uygulama aşamaları ve kuruma süresi rehberi.",
    date: "2026-12-02",
    readTime: "7 dk okuma",
    category: "Bakım & Yenileme",
    draft: false,
    excerpt: "Çizilen, matlaşan veya rengi kararan masif ve lamine parkeleri sökmeden ilk günkü görünümüne kavuşturan tozsuz sistre cila sürecinin tüm teknik aşamaları.",
    sections: [
      {
        heading: "Sistre Cila Nedir ve Hangi Parkelere Yapılır?",
        paragraphs: [
          "Sistre cila; zamanla çizilen, matlaşan, güneşten rengi solan veya yoğun kullanımdan dolayı yıpranan doğal ahşap parkelerin sökülmeden, kademeli zımpara makineleriyle üst yüzeyinin milimetrik olarak temizlenmesi ve ardından koruyucu cila katmanlarıyla yenilenmesi işlemidir. Doğru uygulandığında 20–30 yıllık masif ahşap zeminler dahi sökülmeden ilk günkü sıcak ve canlı görünümüne kavuşur.",
          "Ancak her ahşap görünümlü zemine sistre yapılamaz. Sistre zımparalama işlemi yalnızca tam doğal ahşap olan masif parkelere (meşe, kayın, ceviz, iroko vb.) ve üst gerçek ahşap katmanı (papel) en az 3–4 mm kalınlığında bulunan lamine parkelere uygulanabilir. Laminat parkeler HDF çekirdek üzerine basılmış ince melamin desen kağıdından oluştuğu için kesinlikle zımparalanamaz."
        ],
        tips: [
          "Laminat parkeye sistre yapılmaz; zımparalama laminatın desen tabakasını geri dönülmez şekilde bozar.",
          "Lamine parkelerde işlem öncesi üst gerçek ahşap katmanın kalan kalınlığı ve daha önce kaç kez sistre gördüğü kontrol edilmelidir."
        ]
      },
      {
        heading: "Sistre Cila Ne Zaman Yapılmalıdır?",
        paragraphs: [
          "Masif veya lamine parkenizin üstündeki koruyucu cila tabakası incelip parlaklığını kaybettiğinde ahşap gözenekleri dış etkenlere açık hale gelir. Özellikle koridor, salon girişi ve masa altı gibi yoğun basılan bölgelerde ahşap grileşmeye, kararmaya ve kolay leke tutmaya başlar. Bu aşamada yapılan sistre cila, ahşabın derinlemesine nem ve kir çekerek çürümesini önler.",
          "Yüzeysel mobilya çizikleri, güneş kaynaklı renk tonu farklılıkları, ufak derz açılmaları veya eski sararmış vernik görüntüsü sistre ile tamamen giderilebilir. Buna karşılık tesisat kaçağı nedeniyle uzun süre suda kalarak çürüyen, yerinden tamamen kalkmış veya zımpara payı kalmamış bölgelerde önce lokal parça tamiri yapılması gerekir."
        ]
      },
      {
        heading: "Tozsuz Sistre ve Cila Aşamaları Nasıl İşler?",
        paragraphs: [
          "Geçmişte sistre işlemi evi kaplayan yoğun ahşap tozu nedeniyle zahmetli görülürdü. Günümüzde vakumlu toz emiş sistemine sahip modern tamburlu ve diskli sistre makineleri sayesinde ortaya çıkan talaşın büyük kısmı doğrudan filtreli torbalara çekilir; işlem çok daha temiz ve kontrollü tamamlanır."
        ],
        subsections: [
          {
            heading: "1. Kademeli Zımparalama (Kalın, Orta ve İnce Kum)",
            paragraphs: [
              "İlk geçişte 36 veya 40 kum kalın zımpara ile eski yıpranmış cila tabakası, derin çizikler ve yüzeydeki hafif kot farkları temizlenir. Ardından 60 ve 80 kum orta zımpara ile kalın zımpara izleri alınır. Duvar dipleri, köşeler ve petek altları özel kenar sistre makineleriyle (kenar taşlama) aynı seviyeye getirilir."
            ]
          },
          {
            heading: "2. Talaş Macunu ile Derz Dolgusu ve Son Zımpara",
            paragraphs: [
              "Ahşap plakalar arasındaki ince derz boşluklarını renk farkı yaratmadan kapatmak için parkenin kendi ince zımpara talaşı özel macun bağlayıcıyla karıştırılır ve çelik mala ile tüm yüzeye çekilir. Macun kuruduktan sonra 100 ve 120 kum ince zımpara (veya trio/buffing diski) ile yüzey tamamen pürüzsüz ve ipeksi hale getirilir, ardından endüstriyel vakumla tozsuzlaştırılır."
            ]
          },
          {
            heading: "3. Astar, Ara Zımpara ve Koruyucu Cila Katları",
            paragraphs: [
              "Temizlenen ham ahşaba önce gözenek kapatıcı ve rengi dengeleyici astar uygulanır. Astar kuruduktan sonra seçilen cilaya göre 2 veya 3 kat koruyucu cila sürülür; katlar arasında çok ince ara zımpara yapılarak maksimum tutunma ve homojen mat, yarı mat (ipek mat) veya parlak yüzey elde edilir."
            ]
          }
        ]
      },
      {
        heading: "Su Bazlı mı, Çift Komponentli Cila mı? Kuruma ve Bakım Takvimi",
        paragraphs: [
          "Konut içi kullanımlarda kokusuz olması, zehirli solvent buharı yaymaması, ahşabın doğal rengini koruyarak zamanla sararmaması ve hızlı kuruması nedeniyle su bazlı poliüretan cilalar en çok tercih edilen seçenektir. Çocuklu evler ve kısa sürede eve yerleşilecek projeler için idealdir.",
          "Çok yoğun ayak trafiğine maruz kalan geniş salonlarda, evcil hayvanlı hanelerde veya ofis/ticari alanlarda ise çizilme ve aşınma direnci çok daha yüksek olan çift komponentli (sertleştiricili) su bazlı poliüretan cilalar uzun ömürlü koruma sağlar. Cilanın parlaklık derecesi (tam mat, doğal ipek mat veya parlak) tamamen dekorasyon tercihinize göre belirlenir."
        ],
        subsections: [
          {
            heading: "İşlem Sonrası Kullanım ve Bakım Kuralları",
            paragraphs: [
              "Son kat cila uygulandıktan sonra zemin genellikle 24 saat içinde çorapla hafif yürüyüşe uygun hale gelir. Ağır koltuk, masa ve dolapların yerleştirilmesi için cilanın kimyasal sertleşmesini tamamladığı 48 ila 72 saatlik sürenin beklenmesi şarttır. İlk 7–10 gün boyunca halı serilmemesi ve ıslak paspas yapılmaması cilanın tam kürlenmesini garanti altına alır."
            ]
          },
          {
            heading: "Sistre Cila Süresi ve Maliyetini Belirleyen Faktörler",
            paragraphs: [
              "Ortalama 70–100 m² boş bir dairede tozsuz sistre zımparalama, derz macunu dolgu, astar ve 2–3 kat cila uygulaması katlar arasındaki kuruma süreleriyle birlikte genellikle 2 iş gününde tamamlanır. Maliyeti belirleyen ana unsurlar; toplam metrekare, mevcut zemindeki eski cila veya derin hasar durumu, lokal parça değişimi/tamir ihtiyacı ve tercih edilen cila sınıfıdır (tek komponentli su bazlı vs. ağır trafik çift komponentli poliüretan).",
              "Pendik, Kartal, Maltepe, Kadıköy ve tüm İstanbul Anadolu Yakası'ndaki masif veya lamine ahşap zeminleriniz için ücretsiz yerinde keşif talep ederek parkenizin sistreye uygunluğunu, kalan zımpara payını ve net yenileme teklifini öğrenebilirsiniz."
            ]
          }
        ],
        tips: [
          "Mobilyaları geri yerleştirirken tüm ayakların altına kalın koruyucu keçe yapıştırın.",
          "İlk 1 hafta halı sermekten ve nemli/ıslak temizlik yapmaktan kaçının; temizlikte ahşap dostu nötr pH ürünler kullanın."
        ]
      }
    ],
    relatedService: {
      title: "Masif Parke ve Sistre Cila Hizmetimiz",
      href: "/hizmetler/masif-parke-ve-sistre-cila"
    },
    contextualLinks: [
      { label: "Parke Tamiri ve Bakımı", href: "/hizmetler/parke-tamiri" },
      { label: "2026 İşçilik Fiyatları", href: "/parke-doseme-fiyatlari" },
      { label: "Pendik Parke Ustası", href: "/istanbul/pendik" },
      { label: "Kartal Parke Ustası", href: "/istanbul/kartal" },
      { label: "Kadıköy Parke Ustası", href: "/istanbul/kadikoy" }
    ]
  }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug);
}
