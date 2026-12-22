'use client'

import { useEffect, useState } from 'react'
import type { Copy, Lang } from '@/content/site'

export default function Nav({ lang, t }: { lang: Lang; t: Copy['nav'] }) {
  const [open, setOpen] = useState(false)
  const other = lang === 'en' ? 'ar' : 'en'
  const links = [
    ['#work', t.work],
    ['#sectors', t.sectors],
    ['#services', t.services],
    ['#contact', t.contact],
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const remember = () => {
    try { localStorage.setItem('creative-networks-language', other) } catch {}
  }
  const language = (
    <a href={other === 'ar' ? '/ar' : '/'} hrefLang={other} lang={other} onClick={remember} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold hover:bg-ink/5">
      {t.other}
    </a>
  )

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-5 sm:top-5">
      <nav aria-label={t.main} className="mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-full bg-paper/95 pe-2 ps-3 text-ink shadow-[0_10px_40px_rgba(11,11,11,.14)] sm:pe-3">
        <a href="#home" dir="ltr" className="flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" width={40} height={40} className="h-10 w-10 rounded-xl" />
          <span className="font-heading text-[15px] font-black leading-[.95] tracking-tight">CREATIVE<br />NETWORKS</span>
        </a>
        <div className="hidden items-center md:flex">
          {links.map(([href, name]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold hover:bg-ink/5">{name}</a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span className="hidden sm:block">{language}</span>
          <a href="#contact" className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-lime hover:text-ink sm:inline-flex">{t.cta}</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? t.close : t.open} className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white md:hidden">
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 7h16M2 13h16'} />
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="mt-2 rounded-[2rem] bg-paper p-4 shadow-2xl md:hidden">
          {links.map(([href, name]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-heading text-3xl font-extrabold active:bg-lime">{name}</a>
          ))}
          <div className="mt-2 border-t border-ink/10 pt-2">{language}</div>
        </div>
      )}
    </header>
  )
}
