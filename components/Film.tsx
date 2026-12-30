'use client'

import { useEffect, useRef, useState } from 'react'

// `loop` is a short silent preview that plays while the film is on screen.
export default function Film({ src, poster, label, loop }: { src: string; poster: string; label: string; loop?: string }) {
  const [playing, setPlaying] = useState(false)
  const preview = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = preview.current
    if (!v || playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.3 })
    seen.observe(v)
    return () => seen.disconnect()
  }, [playing])

  if (playing) return <video src={src} poster={poster} controls autoPlay playsInline className="aspect-video w-full rounded-3xl bg-black" />
  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" width={1280} height={720} loading="lazy" className="h-full w-full object-cover" />
      {loop && <video ref={preview} src={loop} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
      <span className="absolute bottom-4 start-4 inline-flex min-h-12 items-center gap-3 rounded-full bg-lime px-5 font-bold text-ink shadow-lg transition-transform duration-300 group-hover:scale-105 sm:bottom-6 sm:start-6">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M0 0l14 8-14 8z" /></svg>
        {label}
      </span>
    </button>
  )
}
