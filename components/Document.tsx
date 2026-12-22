import type { ReactNode } from 'react'
import type { Lang } from '@/content/site'
import { structuredData } from './meta'

// Runs before paint: turns on scroll animations and sends returning Arabic readers to /ar.
const boot = (lang: Lang) =>
  `document.documentElement.classList.add('js');${lang === 'en' ? "try{if(localStorage.getItem('creative-networks-language')==='ar')location.replace('/ar'+location.hash)}catch(e){}" : ''}`

export default function Document({ lang, fonts, children }: { lang: Lang; fonts: string; children: ReactNode }) {
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={fonts} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="only light" />
        <script dangerouslySetInnerHTML={{ __html: boot(lang) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(lang) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
