import type { Viewport } from 'next'
import localFont from 'next/font/local'
import '../globals.css'
import Document from '@/components/Document'
import { pageMeta } from '@/components/meta'

const arabic = localFont({ src: '../fonts/cairo-arabic.woff2', variable: '--font-arabic', weight: '300 900', adjustFontFallback: false })
const latin = localFont({ src: '../fonts/cairo-latin.woff2', variable: '--font-latin', weight: '300 900' })

export const metadata = pageMeta('ar')
export const viewport: Viewport = { themeColor: '#C6FF00' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ar" fonts={`${arabic.variable} ${latin.variable}`}>{children}</Document>
}
