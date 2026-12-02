import { useState } from 'react'
import { Check, Copy, Navigation } from 'lucide-react'
import { HillsMap, Mandap } from '../art'
import { Section, SectionTitle, useBody, useLang, useT } from '../ui'
import { mapsUrl } from '../dates'
import { goldenMoment as C } from '../goldenMoment.config'

export default function Venue() {
  const t = useT()
  const { lang } = useLang()
  const body = useBody()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${C.venue.name.en}, ${C.venue.address.en}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <Section id="venue" className="py-16">
      {/* faint mandap, like the card's watermark */}
      <Mandap className="pointer-events-none absolute -right-10 top-24 w-72 text-gm-gold/25 sm:w-96" />
      <SectionTitle eyebrow={lang === 'en' ? C.copy.findYourWay.en : C.copy.findYourWay.hi} title={t(C.copy.venue)} />

      <div className="relative mx-auto mt-8 max-w-md">
        <a
          href={mapsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${C.venue.name.en} in Google Maps`}
          className="group relative block overflow-hidden rounded-[22px] border border-gm-gold/60 shadow-[0_30px_50px_-30px_rgba(122,16,33,.7)]"
        >
          <HillsMap label={C.venue.name.en} className="block h-auto w-full" />
          <div className="relative border-t border-gm-gold/40 bg-gm-ivory px-4 py-3.5 text-left">
            <p className={`text-xl leading-tight text-gm-crimson ${lang === 'hi' ? 'font-devanagari font-semibold' : 'font-playfair font-bold'}`}>{t(C.venue.name)}</p>
            <p className={`mt-0.5 text-[13px] text-gm-ink/70 ${body}`}>{t(C.venue.address)}</p>
          </div>
        </a>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href={mapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gm-crimson font-montserrat text-sm font-medium text-gm-ivory shadow-[0_12px_24px_-14px_rgba(122,16,33,.9)] transition active:scale-[.98]"
          >
            <Navigation className="h-4 w-4" /> <span className={lang === 'hi' ? 'font-devanagari' : ''}>{t(C.copy.directions)}</span>
          </a>
          <button
            type="button"
            onClick={() => void copy()}
            aria-live="polite"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-gm-crimson/40 bg-gm-ivory font-montserrat text-sm font-medium text-gm-crimson transition active:scale-[.98]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span className={lang === 'hi' ? 'font-devanagari' : ''}>{copied ? t(C.copy.copied) : t(C.copy.copyAddress)}</span>
          </button>
        </div>
      </div>
    </Section>
  )
}
