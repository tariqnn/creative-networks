'use client'

import { useState } from 'react'

export default function Film({ src, poster, label }: { src: string; poster: string; label: string }) {
  const [playing, setPlaying] = useState(false)
  if (playing) return <video src={src} poster={poster} controls autoPlay playsInline className="aspect-video w-full rounded-3xl bg-black" />
  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" width={1280} height={720} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      <span className="absolute bottom-4 start-4 inline-flex min-h-12 items-center gap-3 rounded-full bg-lime px-5 font-bold text-ink sm:bottom-6 sm:start-6">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M0 0l14 8-14 8z" /></svg>
        {label}
      </span>
    </button>
  )
}
