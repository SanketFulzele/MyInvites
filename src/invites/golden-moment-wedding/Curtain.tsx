import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BellString, Ganesh, Pelmet } from './art'
import { EASE, Flourish } from './ui'
import { goldenMoment as C } from './goldenMoment.config'

type Phase = 'loading' | 'ready' | 'opening'

interface Props {
  assets: string[]
  audio: HTMLAudioElement | null
  tapLabel: string
  onOpen: () => void
  onDone: () => void
}

const preloadImage = (src: string) =>
  new Promise<void>((res) => {
    const img = new Image()
    img.onload = img.onerror = () => res()
    img.src = src
  })

const preloadAudio = (a: HTMLAudioElement | null) =>
  new Promise<void>((res) => {
    if (!a || !a.src || a.readyState >= 3) return res()
    a.addEventListener('canplaythrough', () => res(), { once: true })
    a.addEventListener('error', () => res(), { once: true })
    a.load()
    // never hold guests hostage to a slow network
    window.setTimeout(res, 6000)
  })

/**
 * The opening: red velvet stage curtains hang closed over a gold Ganesh ji.
 * Tap — the bells ring and the curtains part to reveal the invitation.
 */
export default function Curtain({ assets, audio, tapLabel, onOpen, onDone }: Props) {
  const [phase, setPhase] = useState<Phase>('loading')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let done = 0
    const jobs: Promise<unknown>[] = [...assets.map(preloadImage), preloadAudio(audio), document.fonts?.ready ?? Promise.resolve()]
    jobs.forEach((j) => void j.then(() => setProgress(Math.round((++done / jobs.length) * 100))))
    void Promise.all(jobs).then(() => window.setTimeout(() => setPhase('ready'), 450))
  }, [assets, audio])

  const open = () => {
    if (phase !== 'ready') return
    onOpen()
    setPhase('opening')
    window.setTimeout(onDone, 2300)
  }

  const opening = phase === 'opening'
  const panel = 'gm-curtain absolute inset-y-0 w-1/2 will-change-transform'

  return (
    <motion.div
      className="motion-keep fixed inset-0 z-[70] overflow-hidden bg-gm-cream"
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: 0.6, delay: opening ? 1.7 : 0 }}
    >
      {/* what the curtains reveal: warm light behind the stage */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,#fff6dc_0%,#f8e4b2_70%,#eecb86_100%)]" />

      {/* curtain panels */}
      <motion.div className={`${panel} left-0 origin-left`} initial={false} animate={{ x: opening ? '-102%' : 0, scaleX: opening ? 0.86 : 1 }} transition={{ duration: 1.9, ease: [0.6, 0.05, 0.25, 1] }}>
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-gm-gold/0 via-gm-gold to-gm-gold/0" />
        <div className="absolute inset-y-0 right-3 w-px bg-gm-gold/40" />
      </motion.div>
      <motion.div className={`${panel} right-0 origin-right`} initial={false} animate={{ x: opening ? '102%' : 0, scaleX: opening ? 0.86 : 1 }} transition={{ duration: 1.9, ease: [0.6, 0.05, 0.25, 1] }}>
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-gm-gold/0 via-gm-gold to-gm-gold/0" />
        <div className="absolute inset-y-0 left-3 w-px bg-gm-gold/40" />
      </motion.div>

      {/* pelmet + hanging bells (stay put, fade as the curtains part) */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-0 z-10" initial={false} animate={{ opacity: opening ? 0 : 1, y: opening ? -30 : 0 }} transition={{ duration: 1.2, delay: opening ? 0.9 : 0 }}>
        <Pelmet className="h-[74px] w-full drop-shadow-[0_10px_14px_rgba(40,0,6,.45)] sm:h-[96px]" />
        {[
          ['4%', 2],
          ['14%', 1],
          ['86%', 1],
          ['96%', 2],
        ].map(([left, n], i) => (
          <div key={left} className="gm-swing absolute top-[58px] w-6 origin-top sm:top-[78px] sm:w-8" style={{ left: left as string, animationDelay: `${-i * 0.9}s`, marginLeft: -12 }}>
            <BellString bells={n as number} className="w-full" />
          </div>
        ))}
      </motion.div>

      {/* loader */}
      {phase === 'loading' && (
        <div className="absolute inset-0 z-20 grid place-items-center">
          <div className="flex flex-col items-center">
            <div className="relative h-24 w-24">
              <svg viewBox="0 0 96 96" className="absolute inset-0 -rotate-90">
                <circle cx="48" cy="48" r="42" fill="none" stroke="#e8c77a" strokeOpacity=".4" strokeWidth="2" />
                <circle cx="48" cy="48" r="42" fill="none" stroke="#f6e3a4" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(progress / 100) * 263.9} 263.9`} style={{ transition: 'stroke-dasharray .4s' }} />
              </svg>
              <Ganesh className="absolute inset-4 h-auto w-auto" />
            </div>
            <p className="mt-5 font-montserrat text-xs font-medium uppercase tracking-[0.3em] text-gm-gold-soft">Preparing your invitation · {progress}%</p>
          </div>
        </div>
      )}

      {/* the emblem, names and the tap target */}
      {phase !== 'loading' && (
        <motion.button
          type="button"
          onClick={open}
          aria-label={tapLabel}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center outline-none focus-visible:ring-4 focus-visible:ring-gm-gold/60"
          initial={{ opacity: 0, y: 20 }}
          animate={opening ? { opacity: 0, scale: 1.18, y: -10 } : { opacity: 1, y: 0 }}
          transition={opening ? { duration: 1.1, ease: EASE } : { duration: 1.2, ease: EASE }}
        >
          <div className="relative">
            <div aria-hidden className="gm-glow absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,.55),rgba(255,190,80,.18)_55%,transparent_72%)]" />
            <div className="relative grid h-[min(46vw,190px)] w-[min(46vw,190px)] place-items-center rounded-full border border-gm-gold/80 bg-gm-deep/70 shadow-[0_0_40px_6px_rgba(255,196,90,.28)] backdrop-blur-[2px]">
              <div className="pointer-events-none absolute inset-[6px] rounded-full border border-gm-gold/40" />
              <Ganesh className="w-[78%]" tilak="#ff4d63" />
            </div>
          </div>
          <p className="mt-6 font-devanagari text-lg font-medium text-gm-gold-soft drop-shadow-[0_2px_6px_rgba(0,0,0,.55)]">॥ श्री गणेशाय नमः ॥</p>
          <p className="mt-3 font-playfair text-[clamp(2rem,9vw,2.7rem)] italic leading-none gm-gold-text drop-shadow-[0_3px_8px_rgba(0,0,0,.5)]">
            {C.bride.name.en}
            <span className="mx-2 not-italic">&amp;</span>
            {C.groom.name.en}
          </p>
          <Flourish className="mt-3 h-3 w-28 text-gm-gold-soft" />
          <p className="mt-3 font-montserrat text-[11px] font-medium uppercase tracking-[0.34em] text-gm-gold-soft">Wedding Invitation</p>
          <motion.p className="mt-10 font-montserrat text-xs font-medium uppercase tracking-[0.3em] text-gm-ivory" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2.4, repeat: Infinity }}>
            {tapLabel}
          </motion.p>
        </motion.button>
      )}
    </motion.div>
  )
}
