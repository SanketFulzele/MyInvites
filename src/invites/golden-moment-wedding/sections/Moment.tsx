import { motion } from 'framer-motion'
import { CalendarPlus, Flame, Heart, Music, PartyPopper, Sparkles, Users, Utensils, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { Kalash } from '../art'
import { EASE, Flourish, Section, SectionTitle, useBody, useLang, useT } from '../ui'
import { calendarUrl, dayParts, dayText, firstEvent, timeText, toDate } from '../dates'
import { goldenMoment as C, type EventKind, type GmDay } from '../goldenMoment.config'
import { useCountdown } from '../../../hooks/useCountdown'

const ICON: Record<EventKind, LucideIcon> = {
  maine: Sparkles,
  sangeet: Music,
  samuhat: Users,
  hawan: Flame,
  dham: Utensils,
  barat: PartyPopper,
  dinner: UtensilsCrossed,
  vidai: Heart,
}

function Countdown() {
  const t = useT()
  const { lang } = useLang()
  const ev = firstEvent()
  const c = useCountdown(toDate(ev.start))
  const units = [
    [c.days, lang === 'en' ? 'Days' : 'दिन'],
    [c.hours, lang === 'en' ? 'Hours' : 'घंटे'],
    [c.minutes, lang === 'en' ? 'Min' : 'मिनट'],
    [c.seconds, lang === 'en' ? 'Sec' : 'सेकंड'],
  ] as const
  if (c.isPast) return <p className="mt-6 text-center font-playfair text-xl italic text-gm-maroon">{lang === 'en' ? 'The celebrations are here!' : 'उत्सव आरंभ हो चुका है!'}</p>
  return (
    <div className="mt-8 text-center">
      <p className={`text-[13px] uppercase tracking-[0.24em] text-gm-gold-deep ${lang === 'hi' ? 'font-devanagari tracking-normal normal-case text-sm' : 'font-montserrat font-medium'}`}>{t(C.copy.celebrationsBegin)}</p>
      <div className="mx-auto mt-3 grid max-w-xs grid-cols-4 gap-2" aria-live="off">
        {units.map(([n, label]) => (
          <div key={label} className="gm-velvet relative rounded-xl border border-gm-gold/60 px-1 pb-2 pt-2.5 shadow-[0_14px_22px_-14px_rgba(70,9,15,.9)]">
            <p className="gm-gold-text font-playfair text-[1.65rem] leading-none tabular-nums">{String(n).padStart(2, '0')}</p>
            <p className={`mt-1 text-[10px] uppercase tracking-[0.16em] text-gm-gold-soft ${lang === 'hi' ? 'font-devanagari normal-case tracking-normal' : 'font-montserrat'}`}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function DayCard({ day, index }: { day: GmDay; index: number }) {
  const { lang } = useLang()
  const t = useT()
  const body = useBody()
  const p = dayParts(day.date, lang)
  return (
    <motion.article
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-[22px] border border-gm-gold/60 bg-gm-ivory shadow-[0_30px_46px_-32px_rgba(122,16,33,.75)]"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {/* velvet header */}
      <header className="gm-velvet relative flex items-center gap-4 px-5 py-4">
        <div aria-hidden className="pointer-events-none absolute inset-1.5 rounded-[16px] border border-gm-gold/50" />
        <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gm-gold/80 bg-gm-deep/60">
          <p className="gm-gold-text font-playfair text-3xl font-bold leading-none">{p.day}</p>
        </div>
        <div className="relative text-left">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-gm-gold-soft/90 font-montserrat">{lang === 'en' ? `Day ${index + 1}` : `दिन ${index + 1}`}</p>
          <h3 className={`gm-gold-text text-[1.35rem] leading-tight ${lang === 'hi' ? 'font-devanagari font-semibold' : 'font-playfair italic'}`}>{dayText(day.date, lang)}</h3>
        </div>
      </header>

      {/* timeline */}
      <ol className="relative px-5 pb-5 pt-4">
        <span aria-hidden className="absolute bottom-9 left-[38px] top-9 w-px bg-gradient-to-b from-gm-gold/0 via-gm-gold/70 to-gm-gold/0" />
        {day.events.map((e, i) => {
          const Icon = ICON[e.kind]
          return (
            <motion.li
              key={e.id}
              className="relative flex items-center gap-3 py-2.5"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: EASE }}
            >
              <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gm-gold/70 bg-gm-ivory text-gm-crimson shadow-[0_6px_12px_-8px_rgba(122,16,33,.8)]">
                <Icon className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <div className="flex min-w-0 flex-1 items-baseline gap-2">
                <span className={`shrink-0 text-[15px] font-semibold text-gm-maroon ${body}`}>{t(e.name)}</span>
                <span aria-hidden className="mb-1 min-w-4 flex-1 border-b border-dotted border-gm-gold-deep/50" />
                <span className="shrink-0 font-montserrat text-[13px] font-medium tabular-nums text-gm-ink/85">{timeText(e)}</span>
              </div>
              <a
                href={calendarUrl(e)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${C.copy.addToCalendar.en}: ${e.name.en}`}
                className="-mr-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-gm-gold-deep transition hover:bg-gm-gold/15 active:scale-95"
              >
                <CalendarPlus className="h-[17px] w-[17px]" strokeWidth={1.6} />
              </a>
            </motion.li>
          )
        })}
      </ol>
    </motion.article>
  )
}

/** "Golden Moment" — countdown plus the three days of celebration, as on the printed card. */
export default function Moment() {
  const t = useT()
  const { lang } = useLang()
  return (
    <Section id="golden-moment" className="py-16">
      <div className="mx-auto mb-1 flex justify-center">
        <Kalash className="h-16 w-auto drop-shadow-[0_8px_8px_rgba(122,16,33,.2)]" />
      </div>
      <SectionTitle eyebrow={lang === 'en' ? 'Save the dates' : 'तिथियाँ सुरक्षित करें'} title={t(C.copy.goldenMoment)} />
      <Countdown />
      <Flourish className="mx-auto mt-8 h-3 w-28 text-gm-gold" />
      <div className="mt-8 space-y-7">
        {C.days.map((d, i) => (
          <DayCard key={d.id} day={d} index={i} />
        ))}
      </div>
    </Section>
  )
}
