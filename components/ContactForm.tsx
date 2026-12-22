'use client'

import { useState } from 'react'
import type { Copy } from '@/content/site'

const field = 'mt-2 w-full rounded-2xl border border-ink/20 bg-white px-4 py-3 text-base text-ink focus:border-ink focus:outline-none focus:ring-4 focus:ring-lime/60'

export default function ContactForm({ t }: { t: Copy['contact'] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'fail'>('idle')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!res.ok) throw new Error()
      form.reset()
      setState('ok')
    } catch {
      setState('fail')
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-[2rem] bg-paper p-6 text-ink sm:grid-cols-2 sm:p-10">
      <label className="text-sm font-semibold">{t.name}<input name="name" required maxLength={120} autoComplete="name" className={field} /></label>
      <label className="text-sm font-semibold">{t.phone}<input name="phone" type="tel" required maxLength={40} autoComplete="tel" className={field} /></label>
      <label className="text-sm font-semibold sm:col-span-2">{t.email}<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
      <label className="text-sm font-semibold sm:col-span-2">{t.message}<textarea name="message" rows={4} maxLength={4000} className={`${field} resize-y`} /></label>
      <button disabled={state === 'sending'} className="min-h-14 rounded-full bg-ink px-8 text-lg font-bold text-white transition-colors hover:bg-ink/85 disabled:opacity-60 sm:col-span-2">
        {state === 'sending' ? t.sending : t.send}
      </button>
      <p role="status" className={`font-semibold sm:col-span-2 ${state === 'fail' ? 'text-red-700' : 'text-lime-ink'} ${state === 'ok' || state === 'fail' ? '' : 'sr-only'}`}>
        {state === 'ok' ? t.ok : state === 'fail' ? t.fail : ''}
      </p>
    </form>
  )
}
