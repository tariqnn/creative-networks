import Image from 'next/image'
import Film from './Film'
import type { Copy, Lang } from '@/content/site'

function Phone({ src, alt, className = '', height = 1126 }: { src: string; alt: string; className?: string; height?: number }) {
  return (
    <div className={`overflow-hidden rounded-[1.6rem] border-[6px] border-black bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] sm:rounded-[2.2rem] sm:border-8 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={520} height={height} loading="lazy" className="h-auto w-full rounded-[1.2rem] sm:rounded-[1.7rem]" />
    </div>
  )
}

export default function Work({ t, lang }: { t: Copy['work']; lang: Lang }) {
  const a = t.stadhub
  const f = t.infinity
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 className="h2 reveal">{t.title}</h2>

        <article className="reveal mt-12 overflow-hidden rounded-[2rem] bg-[#0A4FB8] text-white sm:rounded-[2.5rem]">
          <div className="grid gap-12 p-6 sm:p-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-10 lg:pe-0">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/stadhub-blue-logo.webp" alt="" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-2xl ring-1 ring-white/25" />
              <p className="mt-6 font-semibold text-[#CDFB3C]">{a.label}</p>
              <h3 className="mt-2 font-heading text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl rtl:leading-[1.25] rtl:tracking-normal">{a.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-white/75">{a.text}</p>
              <ul className="mt-6 space-y-3">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-sm bg-[#CDFB3C]" />{p}</li>
                ))}
              </ul>
              <a href="#contact" className="btn mt-8 bg-[#CDFB3C] text-ink hover:bg-white">{a.demo}</a>
            </div>
            <div className="relative self-center pb-10 lg:pb-14">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/media/stadhub-blue-dash-${lang}.webp`} alt={a.dashAlt} width={1440} height={900} loading="lazy" className="w-full rounded-2xl shadow-[0_0_120px_-20px_rgba(7,27,61,.7)] lg:rounded-e-none" />
              <Phone src={`/media/stadhub-blue-parent-${lang}.webp`} alt={a.phoneAlt} className="absolute bottom-0 start-4 w-[24%] sm:start-8 lg:-start-6" />
              <p className="absolute bottom-0 end-0 text-sm text-white/60 lg:end-8">{t.demo}</p>
            </div>
          </div>
          <div className="px-3 pb-3 sm:px-12 sm:pb-12">
            <Film src={`/media/stadhub-play-${lang}.mp4`} poster={`/media/stadhub-play-${lang}.webp`} loop={`/media/stadhub-play-${lang}-loop.mp4`} label={a.film} />
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 px-3 sm:px-0">
              <a href={`/media/stadhub-guide-${lang}.mp4`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-bold underline decoration-[#CDFB3C] decoration-2 underline-offset-4">{a.guide}</a>
              <a href={`/media/stadhub-intro-${lang}.pdf`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-bold underline decoration-[#CDFB3C] decoration-2 underline-offset-4">{a.pdf}</a>
            </div>
          </div>
        </article>

        <article id="infinity" className="reveal mt-6 scroll-mt-24 overflow-hidden rounded-[2rem] bg-lime text-ink sm:rounded-[2.5rem]">
          <div className="grid items-center gap-10 overflow-hidden px-6 pt-10 sm:px-12 sm:pt-14 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:pb-14">
            <p className="font-semibold">{f.label}</p>
            <h3 className="mt-2 font-heading text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">{f.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed">{f.text}</p>
            <p className="mt-6 border-t-2 border-ink pt-4 font-heading text-2xl font-extrabold">{f.result}</p>
          </div>
          <div className="mx-auto flex h-[300px] w-full max-w-[640px] items-start justify-center gap-3 sm:h-[480px] sm:gap-5">
            <Phone src="/media/app-recap_dark.webp" alt={f.alts[1]} className="mt-16 w-[30%]" />
            <Phone src="/media/app-family_home.webp" alt={f.alts[0]} className="w-[34%]" />
            <Phone src="/media/app-coach_today.webp" alt={f.alts[2]} className="mt-24 w-[30%]" />
          </div>
          </div>
          <div className="relative bg-ink px-3 pb-3 pt-10 text-white sm:px-12 sm:pb-12">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 px-3 sm:px-0">
              <p className="max-w-2xl font-heading text-2xl font-extrabold leading-snug sm:text-3xl">{f.website}</p>
              <a href="https://infinitysportsjo.com" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold underline decoration-lime decoration-2 underline-offset-4">{f.visit}</a>
            </div>
            <Film src="/media/infinity-website.mp4" poster="/media/infinity-website.webp" loop="/media/infinity-website-loop.mp4" label={f.film} />
          </div>
        </article>

        <h3 className="reveal mt-20 font-heading text-3xl font-extrabold">{t.more}</h3>
        <ul className="noscroll -mx-5 mt-8 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {t.items.map((p) => (
            <li key={p.name} className="group w-[78%] shrink-0 snap-start sm:w-auto">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink/10">
                <Image src={`/photography/${p.image}.jpg`} alt="" fill sizes="(max-width: 640px) 75vw, (max-width: 1024px) 46vw, 330px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-sm text-ink/70">{p.label}</p>
              <h4 className="mt-1 font-heading text-2xl font-extrabold">
                {p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline decoration-lime decoration-4 underline-offset-4">{p.name}</a> : p.name}
              </h4>
              <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
              <p className="mt-3 font-bold">{p.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
