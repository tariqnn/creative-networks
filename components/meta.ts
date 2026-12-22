import type { Metadata } from 'next'
import { contactInfo, site, type Lang } from '@/content/site'

export const base = 'https://www.creativnetworks.com'

export function pageMeta(lang: Lang): Metadata {
  const { title, description } = site[lang].meta
  const url = lang === 'ar' ? `${base}/ar` : base
  const image = { url: `/media/share-${lang}.jpg`, width: 1200, height: 630, alt: title }
  return {
    metadataBase: new URL(base),
    title,
    description,
    alternates: { canonical: url, languages: { en: base, ar: `${base}/ar`, 'x-default': base } },
    openGraph: { type: 'website', url, siteName: 'Creative Networks', title, description, locale: lang === 'ar' ? 'ar_JO' : 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  }
}

export const structuredData = (lang: Lang) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${base}/#organization`,
  name: 'Creative Networks',
  url: base,
  logo: `${base}/logo/creative-networks-mark-black.jpg`,
  image: `${base}/media/share-${lang}.jpg`,
  description: site[lang].meta.description,
  telephone: contactInfo.tel.replace('tel:', ''),
  email: contactInfo.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' },
  geo: { '@type': 'GeoCoordinates', latitude: 31.9539, longitude: 35.9106 },
  areaServed: [{ '@type': 'Place', name: 'Middle East' }, { '@type': 'Place', name: 'Europe' }],
  knowsLanguage: ['en', 'ar'],
  sameAs: [contactInfo.linkedin, contactInfo.instagram, contactInfo.facebook],
  makesOffer: site[lang].services.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } })),
})
