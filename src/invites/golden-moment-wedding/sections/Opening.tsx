import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Ganesh, Kalash } from '../art'
import { HeroDrapes } from '../Decor'
import { BlurIn, Flourish, TypedName, useBody, useLang, useT } from '../ui'
import { dayParts } from '../dates'
import { goldenMoment as C } from '../goldenMoment.config'

/** Page one — exactly one phone screen: Ganesh ji, the verse and the two names. */
export function Hero({ started, onRing }: { started: boolean; onRing: () => void }) {
  const t = useT()
  const { lang } = useLang()
  const bride = C.bride.name.en
  const groom = C.groom.name.en
  const groomDelay = 1.5 + bride.length * 0.09
  const fade = (d: number) => ({
    initial: { opacity: 0, filter: 'blur(6px)', y: 8 },
    animate: started ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {},
    transition: { duration: 0.9, delay: d, ease: 'easeOut' as const },
  })
  const first = dayParts(C.days[0].date, lang)
  const last = dayParts(C.days[C.days.length - 1].date, lang)

  return (
    <section id="welcome" className="relative flex h-[100svh] min-h-[640px] flex-col items-center justify-center overflow-hidden px-5 pb-10 pt-16 text-center">
      <HeroDrapes onRing={onRing} />

      {/* soft halo behind the emblem */}
      <div aria-hidden className="gm-glow absolute left-1/2 top-[21%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,.55),rgba(255,214,120,.14)_55%,transparent_72%)]" />

      <motion.p {...fade(0.05)} className="relative font-devanagari text-xl font-semibold text-gm-gold-deep">
        ॥ श्री ॥
      </motion.p>
      <motion.div {...fade(0.2)} className="relative">
        <Ganesh className="h-[clamp(96px,17svh,150px)] w-auto drop-shadow-[0_6px_10px_rgba(143,106,34,.25)]" />
      </motion.div>

      <motion.div {...fade(0.5)} className="relative mt-2 font-devanagari text-[clamp(.95rem,4.2vw,1.1rem)] leading-relaxed text-gm-maroon">
        {C.shloka.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </motion.div>

      <div className="relative mt-[clamp(10px,2.4svh,22px)]">
        <h1 className="font-playfair text-[clamp(3rem,15vw,4.4rem)] font-bold leading-none text-gm-crimson">
          <TypedName text={bride} start={started} delay={0.9} />
        </h1>
        <motion.p {...fade(groomDelay - 0.35)} className="my-[clamp(2px,.8svh,8px)] font-montserrat text-xs font-semibold uppercase tracking-[0.5em] text-gm-gold-deep">
          {t(C.copy.withLabel)}
        </motion.p>
        <h1 className="font-playfair text-[clamp(3rem,15vw,4.4rem)] font-bold leading-none text-gm-crimson">
          <TypedName text={groom} start={started} delay={groomDelay} />
        </h1>
      </div>

      <motion.div {...fade(groomDelay + 0.7 + groom.length * 0.09)} className="relative mt-[clamp(10px,2.4svh,22px)]">
        <Flourish className="mx-auto h-3 w-32 text-gm-gold" />
        <p className={`mt-2 text-sm font-medium text-gm-maroon ${lang === 'hi' ? 'font-devanagari' : 'font-montserrat tracking-wide'}`}>
          {first.day} · {last.day} {last.month} 2027
        </p>
        <p className={`mt-0.5 text-[13px] text-gm-ink/70 ${lang === 'hi' ? 'font-devanagari' : 'font-montserrat'}`}>{t(C.venue.name)}</p>
      </motion.div>

      <motion.a
        href="#invitation"
        aria-label="Scroll down"
        className="absolute bottom-[max(10px,env(safe-area-inset-bottom))] left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center text-gm-crimson"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: groomDelay + 1.8 }}
      >
        <ChevronDown className="gm-bob h-7 w-7" strokeWidth={1.5} />
      </motion.a>
    </section>
  )
}

/** The invitation proper — printed-card wording, laid out as a framed scroll. */
export function Invitation() {
  const t = useT()
  const body = useBody()
  const { lang } = useLang()
  const sub = `text-[13px] leading-snug text-gm-ink/75 ${body}`
  return (
    <section id="invitation" className="relative scroll-mt-6 px-5 py-16">
      <BlurIn className="gm-paper relative mx-auto max-w-md rounded-[26px] border border-gm-gold/70 px-6 pb-12 pt-14 text-center shadow-[0_40px_60px_-38px_rgba(122,16,33,.7)]">
        <div aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-gm-gold/40" />
        <Kalash className="absolute left-1/2 top-0 h-[74px] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_8px_rgba(122,16,33,.25)]" />

        <div className="relative">
          <p className={`text-xl font-semibold text-gm-crimson ${lang === 'hi' ? 'font-devanagari' : 'font-playfair'}`}>{t(C.host.name)}</p>
          <p className={sub}>({t(C.host.relation)})</p>
          <p className={`mx-auto mt-3 max-w-[19rem] text-[15px] leading-relaxed text-gm-ink/85 ${body}`}>{t(C.host.invite)}</p>

          {/* bride */}
          <div className="mt-6">
            <h2 className="font-playfair text-[clamp(2.7rem,13vw,3.6rem)] font-bold leading-none text-gm-crimson">{C.bride.name.en}</h2>
            {lang === 'hi' && <p className="mt-1 font-devanagari text-lg text-gm-gold-deep">{C.bride.name.hi}</p>}
            <p className={`mx-auto mt-2 max-w-[17rem] ${sub} font-medium`}>({t(C.bride.parentage)})</p>
          </div>

          <p className="my-4 font-montserrat text-xs font-bold uppercase tracking-[0.5em] text-gm-gold-deep">{lang === 'hi' ? 'संग' : 'WITH'}</p>

          {/* groom */}
          <div>
            <h2 className="font-playfair text-[clamp(2.7rem,13vw,3.6rem)] font-bold leading-none text-gm-crimson">{C.groom.name.en}</h2>
            {lang === 'hi' && <p className="mt-1 font-devanagari text-lg text-gm-gold-deep">{C.groom.name.hi}</p>}
            <p className={`mx-auto mt-2 max-w-[17rem] ${sub} font-medium`}>({t(C.groom.parentage)})</p>
            <p className={`mx-auto mt-0.5 max-w-[17rem] ${sub}`}>{t(C.groom.residence)}</p>
          </div>
        </div>
      </BlurIn>
    </section>
  )
}
