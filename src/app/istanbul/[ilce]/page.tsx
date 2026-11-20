import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDistrictBySlug, getDistrictsByRegion } from '@/lib/districts';
import { getDistrictInfo, isDistrictIndexable, DistrictInfo } from '@/lib/districtData';
import { Hero } from '@/components/sections/Hero';
import { TrustBadges } from '@/components/sections/TrustBadges';
import { Services } from '@/components/sections/Services';
import { PriceCalculator } from '@/components/sections/PriceCalculator';
import { WhyUs } from '@/components/sections/WhyUs';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { DistrictContent } from '@/components/sections/DistrictContent';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

interface Props {
  params: Promise<{
    ilce: string;
  }>;
}

export async function generateStaticParams() {
  const avrupa = getDistrictsByRegion('Avrupa Yakası');
  const anadolu = getDistrictsByRegion('Anadolu Yakası');
  const allIstanbul = [...avrupa, ...anadolu];

  return allIstanbul.map((district) => ({
    ilce: district.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ilce } = await params;
  const district = getDistrictBySlug(ilce);

  if (!district || district.region === 'Kocaeli') {
    return {};
  }

  const info = getDistrictInfo(ilce);
  const title = info?.metaTitle || `${district.name} Parke Ustası | Laminat Parke & Süpürgelik`;
  const description = info?.metaDescription || `${district.name} genelinde laminat parke döşeme, süpürgelik montajı ve parke tamiri. Usta işçiliği, şeffaf fiyatlar ve yerinde ücretsiz keşif için hemen arayın.`;

  const isIndexable = isDistrictIndexable(district.slug);

  return {
    title,
    description,
    robots: {
      index: isIndexable,
      follow: true,
    },
    alternates: {
      canonical: `/istanbul/${district.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.parkeustam.com/istanbul/${district.slug}`,
      siteName: "Parke Ustam",
      locale: "tr_TR",
      type: "website",
      images: [
        {
          url: "/images/hero-bg.webp",
          width: 1200,
          height: 630,
          alt: `${district.name} Parke Ustası ve Laminat Parke Döşeme`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-bg.webp"],
    },
  };
}

export default async function DistrictPage({ params }: Props) {
  const { ilce } = await params;
  const district = getDistrictBySlug(ilce);

  if (!district || district.region === 'Kocaeli') {
    notFound();
  }

  // İlçe özel veri objesi (varsayılan fallback ile)
  const fallbackInfo: DistrictInfo = {
    slug: district.slug,
    name: district.name,
    region: district.region,
    indexable: false,
    verified: false,
    intro: `${district.name} ilçesinde konut, ofis ve villa projelerinde yüksek kaliteli laminat parke, süpürgelik montajı ve zemin tamiri hizmeti veriyoruz. Doğal ahşap dokusunu yaşam alanlarınıza taşıyarak uzun yıllar dayanıklı, estetik zeminler oluşturuyoruz.`,
    neighbors: [
      { name: "Kadıköy", slug: "kadikoy", region: "istanbul" as const },
      { name: "Üsküdar", slug: "uskudar", region: "istanbul" as const },
      { name: "Beşiktaş", slug: "besiktas", region: "istanbul" as const }
    ],
    highlights: [
      `${district.name} geneline yerinde ücretsiz keşif ve numune servisi`,
      "1. sınıf neme ve çizilmeye dayanıklı laminat parke çeşitleri",
      "Tozsuz, temiz ve özenli usta işçiliği"
    ],
    faqs: [
      {
        question: `${district.name}'de parke döşeme işlemi ne kadar sürer?`,
        answer: `${district.name} bölgesinde standart boş bir dairenin laminat parke döşeme ve süpürgelik montajı genellikle 1 iş günü içinde tamamlanıp teslim edilir.`
      },
      {
        question: `${district.name} için keşif hizmetiniz ücretli mi?`,
        answer: `Hayır, ${district.name} genelinde tüm mahallelerimize ücretsiz keşif yapıp yerinde net ölçü ve fiyat teklifi sunuyoruz.`
      }
    ]
  };

  const info = getDistrictInfo(ilce) || fallbackInfo;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://www.parkeustam.com/#business",
        "name": "Parke Ustam",
        "url": "https://www.parkeustam.com",
        "image": "https://www.parkeustam.com/images/hero-bg.webp",
        "telephone": "+905355067130",
        "priceRange": "₺₺",
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": `${district.name}, İstanbul`
        }
      },
      {
        "@type": "Service",
        "name": `${district.name} Parke Döşeme ve Parke Ustası Hizmeti`,
        "provider": {
          "@id": "https://www.parkeustam.com/#business"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": `${district.name}, İstanbul`
        },
        "description": info.intro,
        "serviceType": "Laminat Parke Döşeme, Süpürgelik Montajı, Parke Tamiri"
      }
    ]
  };

  const h1Heading = info.customH1Text ? (
    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
      <span className="block">{info.customH1Text}</span>
    </h1>
  ) : (
    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
      <span className="block">{district.name} Parke Ustası</span>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent block">
        ve Laminat Parke Döşeme
      </span>
    </h1>
  );

  const heroDescription = `${district.name} ve çevresinde (${district.region}) uzman parke ustası kadromuzla laminat parke döşeme, 45° gönye lake süpürgelik montajı, eski parke sökümü ve parke tamiri hizmeti. Lazer metre ile yerinde ücretsiz keşif.`;

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />

      <div className="pt-20 bg-background/80 border-b border-border/30">
        <Breadcrumb items={[
          { name: 'İstanbul', href: '/#bolgeler' },
          { name: `${district.name} Parke Ustası` }
        ]} />
      </div>

      <Hero 
        imageAlt={`${district.name} parke ustası laminat parke döşeme istanbul`}
        customH1={h1Heading}
        description={heroDescription}
      />
      <TrustBadges />
      <Services />
      <DistrictContent district={info} />
      <PriceCalculator />
      <WhyUs />
      <Gallery districtName={district.name} districtSlug={district.slug} />
      <Testimonials districtName={district.name} />
      <Contact initialDistrict={`${district.name} (İstanbul)`} />
    </div>
  );
}
