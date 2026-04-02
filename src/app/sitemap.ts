import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bukithijaumakmur.com'; // Ganti dengan domain asli jika sudah produksi
  
  // Daftar artikel premium default yang selalu ada
  const coreArticles = [
    'info-pembuatan-kolam-ikan-koi',
    'relief-kolam-tebing-alami',
    'pembuatan-kolam-renang-tropis',
    'saung-gazebo-estetik',
    'solusi-vertical-garden',
    'desain-taman-mediterania',
    'konsep-taman-minimalis'
  ];

  const articlesSitemap = coreArticles.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/#services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/#blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...articlesSitemap
  ];
}
