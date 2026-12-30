import { contactInfo, site, type Lang } from '@/content/site'
import Nav from './Nav'
import Robot from './Robot'
import Reach from './Reach'
import Work from './Work'
import Film from './Film'
import ContactForm from './ContactForm'
import Motion from './Motion'

const socials = [
  ['LinkedIn', contactInfo.linkedin],
  ['Instagram', contactInfo.instagram],
  ['Facebook', contactInfo.facebook],
]

export default function HomePage({ lang }: { lang: Lang }) {
  const t = site[lang]
  return (
    <>
      <Nav lang={lang} t={t.nav} />
      <main>
        <section id="home" className="p-3 sm:p-5">
          <div className="hero relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-lime text-ink sm:rounded-[2.5rem]">
            <Robot />
            <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-6 pt-28 sm:px-10 sm:pb-10 sm:pt-36">
              <p className="font-semibold">{t.hero.eyebrow}</p>
              <h1 className="hero-title mt-3 font-heading font-black">
                {t.hero.lines.map((line, i) => (
                  <span key={line} className="line"><span style={{ animationDelay: `${i * 0.09}s` }}>{line}</span></span>
                ))}
              </h1>
              <p className="mt-5 max-w-[17rem] text-lg font-medium leading-snug sm:max-w-md sm:text-xl">{t.hero.text}</p>
              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row">
                <a href="#contact" className="btn bg-ink text-white hover:bg-white hover:text-ink">{t.hero.primary}</a>
                <a href="#work" className="btn border-2 border-ink bg-lime hover:bg-ink hover:text-white">{t.hero.secondary}</a>
              </div>
              <dl className="mt-auto flex flex-col gap-4 pt-8 lg:flex-row lg:gap-12 lg:pt-10">
                {t.hero.stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse">
                    <dt className="text-sm font-medium">{s.label}</dt>
                    <dd dir="ltr" className="font-heading text-4xl font-black leading-none sm:text-5xl rtl:text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <div className="overflow-hidden py-6 sm:py-8" aria-hidden="true">
          <div className="marquee flex w-max">
            {[0, 1].map((n) => (
              <div key={n} className="flex shrink-0">
                {t.sectors.items.map((s) => (
                  <span key={s.name} className="flex items-center whitespace-nowrap font-heading text-2xl font-extrabold sm:text-4xl">
                    {s.name}<span className="mx-6 h-3 w-3 rounded-sm bg-lime ring-2 ring-ink sm:mx-9" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Reach t={t.reach} />
        <Work t={t.work} lang={lang} />

        <section id="sectors" className="bg-paper py-20 sm:py-28">
          <div className="wrap">
            <h2 className="h2 reveal max-w-4xl">{t.sectors.title}</h2>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
              {t.sectors.items.map((s) => (
                <li key={s.name} className="bg-paper p-7 transition-colors duration-300 hover:bg-lime sm:p-9">
                  <h3 className="font-heading text-2xl font-extrabold">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{s.text}</p>
                </li>
              ))}
              <li className="bg-ink text-white sm:col-span-2 lg:col-span-1">
                <a href="#contact" className="block h-full p-7 transition-colors duration-300 hover:bg-lime hover:text-ink sm:p-9">
                  <h3 className="font-heading text-2xl font-extrabold">{t.sectors.other.name}</h3>
                  <p className="mt-2 leading-relaxed">{t.sectors.other.text}</p>
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section id="services" className="py-20 sm:py-28">
          <div className="wrap">
            <h2 className="h2 reveal">{t.services.title}</h2>
            <ul className="mt-10">
              {t.services.items.map((s) => (
                <li key={s.name} className="reveal grid gap-3 border-t-2 border-ink py-8 sm:py-10 lg:grid-cols-[1.1fr_1fr] lg:items-baseline">
                  <h3 className="font-heading text-4xl font-black tracking-tight sm:text-6xl rtl:tracking-normal">{s.name}</h3>
                  <div>
                    <p className="text-lg leading-relaxed sm:text-xl">{s.text}</p>
                    <p dir="ltr" className="mt-3 text-ink/70 rtl:text-right">{s.tech}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="reveal mt-10 rounded-[2rem] bg-ink p-7 text-white sm:p-12">
              <h3 className="font-heading text-3xl font-extrabold">{t.services.stepsTitle}</h3>
              <ol className="mt-8 grid gap-8 md:grid-cols-3">
                {t.services.steps.map((s, i) => (
                  <li key={s.name} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime font-heading text-xl font-black text-ink">{i + 1}</span>
                    <div>
                      <h4 className="font-heading text-xl font-extrabold">{s.name}</h4>
                      <p className="mt-1 leading-relaxed text-white/75">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28">
          <div className="wrap">
            <h2 className="h2 reveal">{t.film.title}</h2>
            <div className="reveal mt-10"><Film src="/media/company-film.mp4" poster="/media/company-2027.webp" loop="/media/company-2027-loop.mp4" label={t.film.play} /></div>
          </div>
        </section>

        <section className="bg-paper py-20 sm:py-28">
          <div className="wrap">
            <h2 className="h2 reveal">{t.quotes.title}</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {t.quotes.items.map((q) => (
                <figure key={q.name} className="reveal border-t-2 border-ink pt-6">
                  <blockquote className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{q.text}</blockquote>
                  <figcaption className="mt-6"><strong className="font-heading text-lg">{q.name}</strong><br /><span className="text-ink/70">{q.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-lime py-20 text-ink sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            <div className="reveal">
              <h2 className="h2 !text-[clamp(3rem,7vw,6.5rem)]">{t.contact.title}</h2>
              <p className="mt-6 max-w-md text-xl leading-relaxed">{t.contact.text}</p>
              <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-ink text-white hover:bg-white hover:text-ink">{t.contact.whatsapp}</a>
              <p className="mt-8 flex flex-col items-start gap-1 text-lg font-semibold">
                <a href={`mailto:${contactInfo.email}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{contactInfo.email}</a>
                <a href={contactInfo.tel} dir="ltr" className="inline-flex min-h-11 items-center underline underline-offset-4">{contactInfo.phone}</a>
              </p>
            </div>
            <div className="reveal"><ContactForm t={t.contact} /></div>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-14 text-white">
        <div className="wrap flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p dir="ltr" className="font-heading text-3xl font-black tracking-tight rtl:text-right">CREATIVE NETWORKS</p>
            <p className="mt-3 max-w-sm leading-relaxed text-white/75">{t.footer.line}</p>
            <p className="mt-6 text-sm text-white/70">© {new Date().getFullYear()} Creative Networks. {t.footer.rights} {t.footer.place}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6">
            {socials.map(([name, href]) => (
              <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold hover:text-lime">{name}</a></li>
            ))}
          </ul>
        </div>
      </footer>
      <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={t.nav.whatsapp} className="fixed bottom-4 end-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-lime shadow-xl ring-2 ring-lime transition-colors hover:bg-lime hover:text-ink sm:bottom-6 sm:end-6">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>
      <Motion />
    </>
  )
}
