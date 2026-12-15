import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://molecularos.com/',
      lastModified: new Date('2026-12-15'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
