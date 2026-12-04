import { MetadataRoute } from 'next';
import { districts } from '@/lib/districts';
import { isDistrictIndexable } from '@/lib/districtData';
import { blogPosts } from '@/data/blogPosts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.parkeustam.com';
  const lastUpdated = new Date('2026-12-04T00:00:00.000Z');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/istanbul`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/istanbul/anadolu-yakasi`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/kocaeli`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hizmetler`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hizmetler/laminat-parke-doseme`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hizmetler/supurgelik-montaji`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hizmetler/parke-tamiri`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hizmetler/eski-parke-sokumu`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hizmetler/pvc-lvt-spc-zemin`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hizmetler/masif-parke-ve-sistre-cila`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hizmetler/ofis-ticari-zemin`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hizmetler/yerden-isitmali-zemin-parke`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/parke-doseme-fiyatlari`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hakkimizda`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/aydinlatma-metni`,
      lastModified: lastUpdated,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/gizlilik-politikasi`,
      lastModified: lastUpdated,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const topPriorityDistricts = ['pendik', 'kartal'];
  const priorityAsianDistricts = [
    'maltepe', 'tuzla', 'kadikoy', 'umraniye', 'atasehir',
    'sancaktepe', 'sultanbeyli', 'cekmekoy', 'uskudar', 'beykoz'
  ];

  // Sadece indexable: true olan ilçeler sitemap'e dahil edilir
  const indexableDistricts = districts.filter(d => isDistrictIndexable(d.slug));

  const districtUrls: MetadataRoute.Sitemap = indexableDistricts.map((district) => {
    const isIstanbul = district.region !== 'Kocaeli';
    const regionPath = isIstanbul ? 'istanbul' : 'kocaeli';
    const isTopPriority = topPriorityDistricts.includes(district.slug);
    const isPriorityAsian = priorityAsianDistricts.includes(district.slug);

    let priority = 0.75;
    let changeFreq: 'weekly' | 'monthly' = 'monthly';

    if (isTopPriority) {
      priority = 0.95;
      changeFreq = 'weekly';
    } else if (isPriorityAsian) {
      priority = 0.9;
      changeFreq = 'weekly';
    } else if (isIstanbul) {
      priority = 0.85;
      changeFreq = 'monthly';
    } else if (['gebze', 'darica', 'cayirova'].includes(district.slug)) {
      priority = 0.85;
      changeFreq = 'weekly';
    }

    return {
      url: `${baseUrl}/${regionPath}/${district.slug}`,
      lastModified: lastUpdated,
      changeFrequency: changeFreq,
      priority,
    };
  });

  // Yayındaki blog yazıları sitemap'e dahil edilir
  const blogUrls: MetadataRoute.Sitemap = blogPosts
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00.000Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }));

  return [
    ...staticRoutes,
    ...districtUrls,
    ...blogUrls,
  ];
}
