import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://molecularos.com/sitemap.xml',
    host: 'https://molecularos.com',
  }
}
