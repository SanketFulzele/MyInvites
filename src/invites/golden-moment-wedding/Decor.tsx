import { useId, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { BellString } from './art'
import { ROSE_CLUSTER } from '../royal-rose-wedding/art'

/** One red-velvet drape that sweeps down a top corner, edged in gold beads. */
function Drape({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 290" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden>
      <defs>
        <linearGradient id={`d-${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a0a17" />
          <stop offset=".45" stopColor="#a3162b" />
          <stop offset="1" stopColor="#7a1021" />
        </linearGradient>
        <linearGradient id={`t-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a4" />
          <stop offset=".5" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#8f6a22" />
        </linearGradient>
      </defs>
      <path d="M0 0 H200 C170 16 142 52 124 112 C108 164 62 238 0 284Z" fill={`url(#d-${uid})`} />
      <g fill="none" strokeLinecap="round">
        <path d="M30 0 C60 40 52 120 0 214" stroke="#2a0008" strokeOpacity=".35" strokeWidth="9" />
        <path d="M70 0 C106 30 100 100 54 196" stroke="#2a0008" strokeOpacity=".28" strokeWidth="8" />
        <path d="M112 0 C140 24 128 80 100 150" stroke="#2a0008" strokeOpacity=".22" strokeWidth="7" />
        <path d="M48 0 C80 36 76 110 24 208" stroke="#ff8d9a" strokeOpacity=".28" strokeWidth="5" />
        <path d="M92 0 C124 28 116 90 76 172" stroke="#ff8d9a" strokeOpacity=".22" strokeWidth="4" />
      </g>
      <path d="M200 2 C170 18 142 54 124 114 C108 166 62 240 0 286" fill="none" stroke={`url(#t-${uid})`} strokeWidth="3" />
      <path d="M200 8 C170 24 142 60 124 120 C108 172 62 246 0 292" fill="none" stroke={`url(#t-${uid})`} strokeWidth="4" strokeDasharray="0.1 7" strokeLinecap="round" opacity=".95" />
      <rect x="0" y="0" width="200" height="5" fill={`url(#t-${uid})`} />
    </svg>
  )
}

/**
 * Hero corner drapes with hanging bells. The bells swing with scroll speed and
 * can be tapped: they chime, swing hard and shower marigold petals.
 */
export function HeroDrapes({ onRing }: { onRing: () => void }) {
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const swingA = useSpring(useTransform(velocity, [-2000, 0, 2000], [14, 0, -14]), { stiffness: 60, damping: 6 })
  const swingB = useSpring(useTransform(velocity, [-2000, 0, 2000], [10, 0, -10]), { stiffness: 45, damping: 5 })
  const [rings, setRings] = useState<Record<string, number>>({})

  const ring = (id: string) => {
    setRings((r) => ({ ...r, [id]: (r[id] ?? 0) + 1 }))
    onRing()
  }

  const bells = [
    { id: 'l1', side: 'left', off: 20, n: 2, swing: swingA },
    { id: 'l2', side: 'left', off: 66, n: 1, swing: swingB },
    { id: 'r1', side: 'right', off: 66, n: 1, swing: swingA },
    { id: 'r2', side: 'right', off: 20, n: 2, swing: swingB },
  ] as const

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-0">
      <Drape className="absolute left-0 top-0 w-[44%] max-w-[210px] drop-shadow-[0_14px_16px_rgba(60,0,10,.35)]" />
      <Drape flip className="absolute right-0 top-0 w-[44%] max-w-[210px] drop-shadow-[0_14px_16px_rgba(60,0,10,.35)]" />
      {bells.map((b, i) => (
        <motion.div key={b.id} className="absolute top-[6px] w-7 origin-top sm:w-9" style={b.side === 'left' ? { left: b.off, rotate: b.swing } : { right: b.off, rotate: b.swing }}>
          <motion.button
            key={rings[b.id] ?? 0}
            type="button"
            aria-label="Ring the temple bell"
            onClick={() => ring(b.id)}
            initial={false}
            animate={rings[b.id] ? { rotate: [0, 16, -12, 8, -4, 0] } : {}}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="gm-swing pointer-events-auto block w-full origin-top cursor-pointer"
            style={{ animationDelay: `${-i * 1.1}s` }}
          >
            <BellString bells={b.n} className="w-full drop-shadow-[0_4px_4px_rgba(60,30,0,.35)]" />
          </motion.button>
        </motion.div>
      ))}
    </div>
  )
}

/** Rose clusters fixed at the screen corners; the top pair fade in once the hero drapes scroll away. */
export function CornerFlowers() {
  const { scrollY, scrollYProgress } = useScroll()
  const topOpacity = useTransform(scrollY, [120, 520], [0, 0.9])
  const drift = useTransform(scrollYProgress, [0, 1], [0, -36])
  const driftUp = useTransform(scrollYProgress, [0, 1], [0, 30])
  const corners = [
    { cls: '-left-12 -top-12 w-40 sm:w-56', rot: 0, y: drift, top: true, delay: 0.2 },
    { cls: '-right-12 -top-12 w-36 sm:w-52', rot: 90, y: drift, top: true, delay: 0.35 },
    { cls: '-left-12 -bottom-12 w-36 sm:w-52', rot: -90, y: driftUp, top: false, delay: 0.5 },
    { cls: '-right-12 -bottom-12 w-40 sm:w-56', rot: 180, y: driftUp, top: false, delay: 0.65 },
  ]
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {corners.map((c, i) => (
        <motion.div key={i} className={`absolute ${c.cls}`} style={{ y: c.y, opacity: c.top ? topOpacity : 0.9 }}>
          <div style={{ transform: `rotate(${c.rot}deg)` }}>
            <motion.div initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, delay: c.delay, ease: [0.22, 1, 0.36, 1] }}>
              <img src={ROSE_CLUSTER} alt="" className="gm-sway w-full" style={{ animationDelay: `${-i * 1.4}s`, transformOrigin: '20% 20%' }} draggable={false} />
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
