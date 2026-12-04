import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/legal/privacy', '/legal/terms'],
        disallow: ['/dashboard', '/transactions', '/reports', '/goals', '/wishlist', '/auth/'],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  }
}
