import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Lenis from 'lenis'
import { goldenMoment as C } from './goldenMoment.config'
import Curtain from './Curtain'
import { CornerFlowers } from './Decor'
import { LangProvider, PetalRain, chime, useLang, useT } from './ui'
import { Hero, Invitation } from './sections/Opening'
import Moment from './sections/Moment'
import Venue from './sections/Venue'
import { Closing, LittleOnes, Rsvp } from './sections/Finale'
import PetalTrail from '../royal-rose-wedding/PetalTrail'

/** Optional music on one preloaded <audio>, faded in softly when the curtains open. */
function useSong(src: string) {
  const audio = useMemo(() => {
    if (!src) return null
    const a = new Audio()
    a.src = src
    a.loop = true
    a.preload = 'auto'
    a.volume = 0
    return a
  }, [src])
  const [playing, setPlaying] = useState(false)
  const fade = useRef<number | undefined>(undefined)

  const play = useCallback(async () => {
    if (!audio) return
    try {
      window.clearInterval(fade.current)
      await audio.play()
      setPlaying(true)
      fade.current = window.setInterval(() => {
        audio.volume = Math.min(0.5, audio.volume + 0.02)
        if (audio.volume >= 0.5) window.clearInterval(fade.current)
      }, 80)
    } catch {
      setPlaying(false)
    }
  }, [audio])

  const pause = useCallback(() => {
    window.clearInterval(fade.current)
    if (audio) {
      audio.pause()
      audio.volume = 0
    }
    setPlaying(false)
  }, [audio])

  useEffect(() => {
    const onVis = () => document.hidden && pause()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.clearInterval(fade.current)
      audio?.pause()
    }
  }, [audio, pause])

  return { audio, playing, play, toggle: () => (playing ? pause() : void play()) }
}

function LangPill() {
  const { lang, setLang } = useLang()
  return (
    <div role="group" aria-label="Language" className="fixed right-3 top-3 z-50 flex rounded-full border border-gm-gold/50 bg-gm-ivory/90 p-0.5 shadow-[0_8px_20px_-12px_rgba(122,16,33,.6)] backdrop-blur">
      {(
        [
          ['en', 'EN'],
          ['hi', 'हिंदी'],
        ] as const
      ).map(([k, label]) => (
        <button
          key={k}
          type="button"
          aria-pressed={lang === k}
          onClick={() => setLang(k)}
          className={`min-h-[40px] min-w-[44px] rounded-full px-3 text-xs transition ${k === 'hi' ? 'font-devanagari' : 'font-montserrat font-semibold tracking-wider'} ${lang === k ? 'bg-gm-crimson text-gm-ivory' : 'text-gm-crimson/80'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function Invite() {
  const t = useT()
  const { lang } = useLang()
  const [opened, setOpened] = useState(false)
  const [started, setStarted] = useState(false)
  const [burst, setBurst] = useState(0)
  const song = useSong(C.music.src)
  const assets = useMemo<string[]>(() => [], [])

  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector('meta[name="theme-color"]')
    const prevColor = meta?.getAttribute('content')
    document.title = C.meta.pageTitle
    meta?.setAttribute('content', C.meta.themeColor)
    document.body.style.background = '#fbf1da'
    return () => {
      document.title = prevTitle
      if (prevColor) meta?.setAttribute('content', prevColor)
      document.body.style.background = ''
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  useEffect(() => {
    if (!opened) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, touchMultiplier: 1.3 })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [opened])

  const ring = useCallback(() => {
    chime()
    setBurst((b) => b + 1)
  }, [])

  const onOpen = () => {
    void song.play()
    ring()
    window.scrollTo(0, 0)
    window.setTimeout(() => setStarted(true), 1500)
  }

  return (
    <div className="motion-keep gm-paper relative min-h-screen overflow-x-clip font-montserrat text-gm-ink" lang={lang === 'hi' ? 'hi' : 'en'}>
      {/* one continuous page: cream → warm gold washes, no hard section lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,228,178,0)_0%,rgba(248,228,178,.5)_18%,rgba(251,241,218,0)_32%,rgba(248,228,178,.45)_48%,rgba(251,241,218,0)_62%,rgba(248,228,178,.5)_80%,rgba(251,241,218,0)_100%)]" />

      <AnimatePresence>{!opened && <Curtain assets={assets} audio={song.audio} tapLabel={t(C.copy.tapCurtain)} onOpen={onOpen} onDone={() => setOpened(true)} />}</AnimatePresence>

      <PetalRain burstKey={burst} base={opened ? 6 : 0} />
      <PetalTrail />
      {opened && <CornerFlowers />}

      {opened && (
        <>
          <LangPill />
          {song.audio && (
            <motion.button
              type="button"
              onClick={song.toggle}
              aria-label={song.playing ? 'Pause music' : 'Play music'}
              aria-pressed={song.playing}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-50 flex h-14 w-14 items-center justify-center gap-[3px] rounded-full border border-gm-gold/60 bg-gm-crimson shadow-[0_14px_30px_-12px_rgba(70,9,15,.8)]"
            >
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="block w-[3px] origin-bottom rounded-full bg-[#f6e3a4]" style={{ height: 16, transform: song.playing ? undefined : 'scaleY(.3)', animation: song.playing ? `gm-eq ${0.7 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` : 'none' }} />
              ))}
            </motion.button>
          )}
        </>
      )}

      <main className="relative z-10">
        <Hero started={started} onRing={ring} />
        <Invitation />
        <Moment />
        <Venue />
        <LittleOnes />
        <Rsvp />
        <Closing />
      </main>
    </div>
  )
}

export default function GoldenMomentInvite() {
  return (
    <MotionConfig reducedMotion="never">
      <LangProvider>
        <Invite />
      </LangProvider>
    </MotionConfig>
  )
}
