import type { Copy } from '@/content/site'

// Positions on /media/map.svg (1000 x 800). "minor" labels are hidden on phones.
const amman = [651, 465]
const cities: { id: keyof Copy['reach']['cities']; x: number; y: number; dx: number; dy: number; end?: boolean; minor?: boolean }[] = [
  { id: 'dubai', x: 908, y: 573, dx: -4, dy: 48, end: true },
  { id: 'riyadh', x: 794, y: 581, dx: -20, dy: 48, minor: true },
  { id: 'istanbul', x: 559, y: 320, dx: 18, dy: -14, minor: true },
  { id: 'milan', x: 295, y: 248, dx: 0, dy: 46 },
  { id: 'berlin', x: 351, y: 136, dx: 18, dy: -12 },
  { id: 'london', x: 172, y: 152, dx: -20, dy: -22 },
  { id: 'madrid', x: 124, y: 330, dx: -20, dy: 48, minor: true },
]

export default function Reach({ t }: { t: Copy['reach'] }) {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div className="reveal">
          <h2 className="h2">{t.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">{t.text}</p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            {t.points.map((p) => (
              <div key={p.title} className="border-t-2 border-lime pt-4">
                <dt className="font-heading text-2xl font-extrabold">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-white/75">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div dir="ltr" className="reveal map relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/map.svg" alt="" width={1000} height={800} loading="lazy" className="w-full" />
          <svg viewBox="0 0 1000 800" role="img" aria-label={t.map} className="absolute inset-0 h-full w-full overflow-visible">
            {cities.map((c, i) => {
              const mx = (amman[0] + c.x) / 2
              const my = (amman[1] + c.y) / 2 - Math.hypot(amman[0] - c.x, amman[1] - c.y) * 0.28
              return (
                <g key={c.id} className={c.minor ? 'minor' : ''}>
                  <path pathLength={1} d={`M${amman[0]} ${amman[1]}Q${mx} ${my} ${c.x} ${c.y}`} className="arc" style={{ transitionDelay: `${0.2 + i * 0.12}s` }} />
                  <circle cx={c.x} cy={c.y} r="8" fill="#C6FF00" />
                  <text x={c.x + c.dx} y={c.y + c.dy} textAnchor={c.end ? 'middle' : 'start'}>{t.cities[c.id]}</text>
                </g>
              )
            })}
            <circle cx={amman[0]} cy={amman[1]} r="16" fill="#C6FF00" className="pulse" />
            <circle cx={amman[0]} cy={amman[1]} r="16" fill="#C6FF00" />
            <text x={amman[0] - 4} y={amman[1] + 62} textAnchor="end" className="home">{t.cities.amman}</text>
          </svg>
        </div>
      </div>
    </section>
  )
}
