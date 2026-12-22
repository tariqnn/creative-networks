'use client'

import { useEffect, useRef, useState } from 'react'

/** A still picture first, then a light looping video once the page has finished loading. */
export default function Robot() {
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = () => setLoad(true)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  useEffect(() => {
    const el = video.current
    if (!load || !el) return
    el.muted = true
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().then(() => setReady(true)).catch(() => {})
      else el.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [load])

  return (
    <div aria-hidden="true" className="robot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/robot.webp" alt="" width={880} height={864} fetchPriority="high" className={ready ? 'opacity-0' : ''} />
      {load && <video ref={video} src="/media/robot.mp4" muted loop playsInline preload="auto" className={ready ? '' : 'opacity-0'} />}
    </div>
  )
}
