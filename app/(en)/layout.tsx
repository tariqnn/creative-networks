import type { Viewport } from 'next'
import localFont from 'next/font/local'
import '../globals.css'
import Document from '@/components/Document'
import { pageMeta } from '@/components/meta'

const outfit = localFont({ src: '../fonts/outfit-latin.woff2', variable: '--font-heading', weight: '300 900' })
const rubik = localFont({ src: '../fonts/rubik-latin.woff2', variable: '--font-body', weight: '300 900' })

export const metadata = pageMeta('en')
export const viewport: Viewport = { themeColor: '#C6FF00' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en" fonts={`${outfit.variable} ${rubik.variable}`}>{children}</Document>
}
