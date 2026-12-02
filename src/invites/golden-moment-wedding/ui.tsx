import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { motion, useInView } from 'framer-motion'
import type { Bi } from './goldenMoment.config'

export const EASE = [0.22, 1, 0.36, 1] as const

/* ───────── language (English / हिन्दी) ───────── */
export type Lang = 'en' | 'hi'
const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })
export const useLang = () => useContext(LangCtx)
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>
}
/** Pick the right language from a bilingual string. */
export function useT() {
  const { lang } = useLang()
  return (b: Bi) => b[lang]
}
/** Body font class for the current language. */
export const useBody = () => (useLang().lang === 'hi' ? 'font-devanagari' : 'font-montserrat')

/* ───────── small reveals ───────── */
export function BlurIn({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'p' | 'h2' | 'h3' | 'span' }) {
  const M = motion[Tag]
  return (
    <M className={className} initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }} whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1, delay, ease: EASE }}>
      {children}
    </M>
  )
}

/** Types a name letter by letter, each letter blurring in. */
export function TypedName({ text, start, delay = 0, className = '' }: { text: string; start: boolean; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span key={i} aria-hidden className="inline-block" initial={{ opacity: 0, filter: 'blur(6px)', y: 6 }} animate={start ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}} transition={{ duration: 0.5, delay: delay + i * 0.09, ease: 'easeOut' }}>
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

export function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 16" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <path d="M0 8 H62" />
      <path d="M98 8 H160" />
      <path d="M62 8 C68 2 74 2 80 8 C86 14 92 14 98 8" />
      <path d="M62 8 C68 14 74 14 80 8 C86 2 92 2 98 8" />
      <circle cx="80" cy="8" r="2.2" fill="currentColor" />
    </svg>
  )
}

/** Ornamental section title: small-caps label + heading + gold flourish. */
export function SectionTitle({ eyebrow, title, light = false, className = '' }: { eyebrow?: string; title: ReactNode; light?: boolean; className?: string }) {
  const { lang } = useLang()
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <BlurIn as="p" className={`text-xs font-medium uppercase tracking-[0.32em] ${lang === 'hi' ? 'font-devanagari tracking-[0.1em]' : 'font-montserrat'} ${light ? 'text-gm-gold-soft/90' : 'text-gm-gold-deep'}`}>
          {eyebrow}
        </BlurIn>
      )}
      <BlurIn as="h2" delay={0.1} className={`mt-2 text-[2.3rem] leading-[1.15] ${lang === 'hi' ? 'font-devanagari font-semibold' : 'font-playfair italic'} ${light ? 'gm-gold-text' : 'text-gm-maroon'}`}>
        {title}
      </BlurIn>
      <Flourish className={`mx-auto mt-3 h-4 w-40 ${light ? 'text-gm-gold-soft' : 'text-gm-gold'}`} />
    </div>
  )
}

/** Pauses CSS loops while an element is off-screen. */
export function useOffscreenPause(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => el.classList.toggle('gm-offscreen', !e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
}

export function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useOffscreenPause(ref)
  return (
    <section id={id} ref={ref} className={`relative scroll-mt-6 px-5 ${className}`}>
      {children}
    </section>
  )
}

export function useSeen<T extends Element>(amount = 0.4) {
  const ref = useRef<T>(null)
  const seen = useInView(ref, { once: true, amount })
  return [ref, seen] as const
}

/* ───────── temple-bell chime (synthesised — no audio file needed) ───────── */
let audioCtx: AudioContext | null = null
export function chime() {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    audioCtx ??= new AC()
    void audioCtx.resume()
    const ctx = audioCtx
    const now = ctx.currentTime
    const f0 = 760 + Math.random() * 140
    const partials = [
      [1, 0.26, 2.4],
      [2.76, 0.13, 1.5],
      [5.4, 0.06, 0.9],
    ] as const
    for (const [mul, gain, decay] of partials) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = f0 * mul
      g.gain.setValueAtTime(0, now)
      g.gain.linearRampToValueAtTime(gain, now + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay)
      osc.connect(g).connect(ctx.destination)
      osc.start(now)
      osc.stop(now + decay + 0.05)
    }
  } catch {
    /* audio unavailable — the bell still swings */
  }
}

/* ───────── marigold & rose petals drifting down a fixed canvas ───────── */
export function PetalRain({ burstKey = 0, base = 7 }: { burstKey?: number; base?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const burstRef = useRef(burstKey)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const colors = ['#f5b400', '#f29a0c', '#e8730c', '#c4122f', '#f1c6c4', '#a3162b']
    type P = { x: number; y: number; vy: number; vx: number; r: number; rot: number; spin: number; ph: number; c: string; life: number }
    const make = (top: boolean, life = Infinity): P => ({
      x: Math.random() * w,
      y: top ? -20 - Math.random() * h * 0.5 : Math.random() * h,
      vy: 0.6 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.4,
      r: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.05,
      ph: Math.random() * 6,
      c: colors[Math.floor(Math.random() * colors.length)],
      life,
    })
    let ps: P[] = Array.from({ length: base }, () => make(false))
    let last = burstRef.current
    let raf = 0
    let running = true

    const loop = () => {
      if (!running) return
      if (burstRef.current !== last) {
        last = burstRef.current
        ps = ps.concat(Array.from({ length: w < 640 ? 34 : 60 }, () => make(true, 1)))
      }
      ctx.clearRect(0, 0, w, h)
      ps = ps.filter((p) => {
        p.ph += 0.02
        p.y += p.vy
        p.x += p.vx + Math.sin(p.ph) * 0.6
        p.rot += p.spin
        if (p.y > h + 20) {
          if (p.life !== Infinity) return false
          Object.assign(p, make(true))
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.scale(Math.abs(Math.cos(p.ph)) * 0.7 + 0.3, 1)
        ctx.fillStyle = p.c
        ctx.globalAlpha = 0.85
        ctx.beginPath()
        ctx.moveTo(0, -p.r)
        ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.6, p.r * 0.7, p.r * 0.8, 0, p.r)
        ctx.bezierCurveTo(-p.r * 0.7, p.r * 0.8, -p.r * 0.9, -p.r * 0.6, 0, -p.r)
        ctx.fill()
        ctx.restore()
        return true
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const onVis = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', resize)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', resize)
    }
  }, [base])

  useEffect(() => {
    burstRef.current = burstKey
  }, [burstKey])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full" />
}
