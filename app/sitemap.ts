import type { MetadataRoute } from 'next'
import { base } from '@/components/meta'

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { en: base, ar: `${base}/ar` } }
  return [base, `${base}/ar`].map((url) => ({ url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1, alternates }))
}
