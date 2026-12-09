import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Send, Share2 } from 'lucide-react'
import { DESIGNER } from '../../../lib/credits'
import { Ganesh, Kalash, MarigoldGarland } from '../art'
import { BlurIn, Flourish, Section, SectionTitle, useBody, useLang, useT } from '../ui'
import { goldenMoment as C } from '../goldenMoment.config'

/* ───────── the little note printed at the foot of the card ───────── */
export function LittleOnes() {
  const { lang } = useLang()
  const t = useT()
  return (
    <Section id="little-ones" className="py-10">
      <BlurIn className="relative mx-auto max-w-sm rounded-[22px] border border-dashed border-gm-gold-deep/60 bg-gm-ivory/80 px-6 py-7 text-center shadow-[0_24px_40px_-30px_rgba(122,16,33,.6)]">
        <MarigoldGarland className="absolute -top-3 left-1/2 w-44 -translate-x-1/2" />
        <p className="mt-3 font-devanagari text-[1.35rem] font-semibold leading-snug text-gm-crimson">{C.littleOnes.text.hi}</p>
        {lang === 'en' && <p className="mt-1.5 font-playfair text-base italic text-gm-ink/75">{t(C.littleOnes.text)}</p>}
        <p className="mt-3 font-devanagari text-lg text-gm-gold-deep">
          – {C.littleOnes.from}
          {lang === 'en' && <span className="ml-1.5 font-montserrat text-xs uppercase tracking-[0.2em]">({C.littleOnes.fromEn})</span>}
        </p>
      </BlurIn>
    </Section>
  )
}

/* ───────── RSVP — call, or reply on WhatsApp ───────── */
export function Rsvp() {
  const { lang } = useLang()
  const t = useT()
  const body = useBody()
  const [name, setName] = useState('')
  const [attending, setAttending] = useState<'yes' | 'no' | ''>('')
  const [guests, setGuests] = useState(1)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const send = () => {
    if (!name.trim()) return setError(lang === 'en' ? 'Please enter your name.' : 'कृपया अपना नाम लिखें।')
    if (!attending) return setError(lang === 'en' ? 'Please choose if you can come.' : 'कृपया बताएँ कि आप आ पाएँगे या नहीं।')
    setError('')
    const msg =
      attending === 'yes'
        ? `Namaste! This is ${name.trim()}. I will joyfully attend ${C.bride.name.en} & ${C.groom.name.en}'s wedding (${guests} guest${guests > 1 ? 's' : ''} including me).`
        : `Namaste! This is ${name.trim()}. Sadly I won't be able to attend ${C.bride.name.en} & ${C.groom.name.en}'s wedding, but my blessings are with you.`
    window.open(`https://wa.me/${C.rsvp.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <Section id="rsvp" className="py-16">
      <SectionTitle eyebrow={t(C.rsvp.from)} title={t(C.copy.rsvp)} />
      <div className="mx-auto mt-8 max-w-sm rounded-[22px] border border-gm-gold/60 bg-gm-ivory/90 px-6 py-7 text-left shadow-[0_30px_50px_-34px_rgba(122,16,33,.7)]">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-3 text-center">
              <p className={`text-2xl text-gm-crimson ${lang === 'hi' ? 'font-devanagari font-semibold' : 'font-playfair italic'}`}>{lang === 'en' ? `Thank you, ${name.trim().split(' ')[0]}!` : `धन्यवाद, ${name.trim().split(' ')[0]}!`}</p>
              <p className={`mt-2 text-[13px] text-gm-ink/70 ${body}`}>{lang === 'en' ? 'Your message is ready in WhatsApp — just press send.' : 'आपका संदेश WhatsApp में तैयार है — बस भेजें दबाएँ।'}</p>
              <button type="button" onClick={() => setSent(false)} className="mt-3 min-h-[44px] font-montserrat text-sm text-gm-crimson underline underline-offset-4">
                {lang === 'en' ? 'Edit reply' : 'उत्तर बदलें'}
              </button>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Your name' : 'आपका नाम'}
                autoComplete="name"
                aria-label="Your name"
                className="w-full rounded-xl border border-gm-gold/50 bg-white/80 px-4 py-3.5 font-montserrat text-base text-gm-ink outline-none focus:border-gm-crimson focus:ring-2 focus:ring-gm-gold/30"
              />
              <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Attending">
                {(
                  [
                    ['yes', lang === 'en' ? 'Joyfully yes' : 'जी, अवश्य'],
                    ['no', lang === 'en' ? 'Sadly no' : 'खेद है, नहीं'],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={attending === v}
                    onClick={() => setAttending(v)}
                    className={`min-h-[48px] rounded-xl border text-sm transition ${lang === 'hi' ? 'font-devanagari' : 'font-montserrat'} ${attending === v ? 'border-gm-crimson bg-gm-crimson text-gm-ivory' : 'border-gm-gold/50 text-gm-crimson'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {attending === 'yes' && (
                <div className="mt-3 flex items-center justify-between rounded-xl border border-gm-gold/40 px-3 py-1.5">
                  <span className={`text-sm text-gm-ink/75 ${body}`}>{lang === 'en' ? 'Guests (incl. you)' : 'अतिथि (आप सहित)'}</span>
                  <div className="flex items-center gap-3">
                    <button type="button" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className="grid h-11 w-11 place-items-center rounded-full text-gm-crimson disabled:opacity-30">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center font-playfair text-xl tabular-nums text-gm-crimson">{guests}</span>
                    <button type="button" aria-label="More guests" disabled={guests >= C.rsvp.maxGuests} onClick={() => setGuests(guests + 1)} className="grid h-11 w-11 place-items-center rounded-full text-gm-crimson disabled:opacity-30">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
              {error && (
                <p role="alert" className={`mt-2 text-sm text-gm-crimson ${body}`}>
                  {error}
                </p>
              )}
              <button type="button" onClick={send} className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gm-crimson font-montserrat text-sm font-semibold text-gm-ivory shadow-[0_12px_24px_-14px_rgba(122,16,33,.9)] transition active:scale-[.98]">
                <Send className="h-4 w-4" /> {lang === 'en' ? 'Send RSVP on WhatsApp' : 'WhatsApp पर सूचित करें'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}

/* ───────── closing blessings ───────── */
export function Closing() {
  const t = useT()
  const { lang } = useLang()
  const body = useBody()

  const share = async () => {
    const url = window.location.href.split('?')[0]
    const text = `${C.bride.name.en} & ${C.groom.name.en} — wedding invitation`
    try {
      if (navigator.share) await navigator.share({ title: text, url })
      else window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener')
    } catch {
      /* cancelled */
    }
  }

  return (
    <Section id="closing" className="pb-28 pt-14 text-center">
      <BlurIn>
        <Ganesh className="mx-auto h-24 w-auto" />
      </BlurIn>
      <BlurIn as="p" delay={0.1} className="mt-3 font-devanagari text-xl font-semibold text-gm-gold-deep">
        ॥ श्री गणेशाय नमः ॥
      </BlurIn>
      <BlurIn as="h2" delay={0.15} className={`mx-auto mt-5 max-w-xs leading-tight text-gm-maroon ${lang === 'hi' ? 'font-devanagari text-[1.7rem] font-semibold' : 'font-playfair text-[2.1rem] italic'}`}>
        {t(C.copy.closing)}
      </BlurIn>
      <Flourish className="mx-auto mt-4 h-4 w-40 text-gm-gold" />

      <BlurIn delay={0.2} className="mx-auto mt-8 max-w-xs">
        <p className="font-montserrat text-xs font-semibold uppercase tracking-[0.2em] text-gm-crimson">
          <span className={lang === 'hi' ? 'font-devanagari normal-case tracking-normal text-sm' : ''}>{t(C.compliments.label)}</span>
        </p>
        <p className={`mt-1 text-[15px] text-gm-ink/80 ${body}`}>{t(C.compliments.names)}</p>
      </BlurIn>

      <BlurIn delay={0.25} className="mx-auto mt-7 max-w-xs">
        <Kalash className="mx-auto h-16 w-auto" />
        <p className="mt-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-gm-gold-deep">
          <span className={lang === 'hi' ? 'font-devanagari normal-case tracking-normal text-sm' : ''}>{t(C.cordialFrom)}</span>
        </p>
        <p className={`mt-1 text-[13px] leading-snug text-gm-ink/75 ${body}`}>
          {t(C.host.name)} ({t(C.host.relation)}), {t(C.host.address)}
        </p>
      </BlurIn>

      <button type="button" onClick={() => void share()} className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-montserrat text-sm font-medium text-gm-crimson">
        <Share2 className="h-4 w-4" /> <span className={lang === 'hi' ? 'font-devanagari' : ''}>{t(C.copy.share)}</span>
      </button>
      
      <div className="mx-auto mt-8 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-gm-gold/50" />
        <p className="font-montserrat text-[11px] font-medium uppercase tracking-[0.25em] text-gm-ink/50">
          {DESIGNER.label} <span className="font-playfair text-base normal-case tracking-normal italic text-gm-crimson">{DESIGNER.name}</span>
        </p>
        <span className="h-px w-10 bg-gm-gold/50" />
      </div>
      
      <p className="mt-1 font-montserrat text-xs text-gm-ink/40">
        Crafted with love by{' '}
        <a href="/" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
          My Invites
        </a>
      </p> 
    </Section>
  )
}
