import type { ThemeMeta } from '../../themes/registry'
import { AshokChakra, BodhiCanopy, Buddha } from '../../invites/bodhi-wedding/art'
import { Medallion, ROSE_CLUSTER } from '../../invites/royal-rose-wedding/art'
import { Ganesh, Kalash } from '../../invites/golden-moment-wedding/art'

/** Pure-CSS preview artwork for each theme (no external images needed). */
export default function ThemePreview({ preview }: { preview: ThemeMeta['preview'] }) {
  if (preview === 'iron-man') return <IronManPreview />
  if (preview === 'sakura') return <SakuraPreview />
  if (preview === 'bodhi') return <BodhiPreview />
  if (preview === 'royal-rose') return <RoyalRosePreview />
  if (preview === 'golden-moment') return <GoldenMomentPreview />
  return null
}

function BodhiPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#fff2cf_0%,#fde6b5_40%,#fbf5e9_100%)]">
      <BodhiCanopy className="absolute inset-x-0 top-0 h-[34%] w-full" />
      <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute left-1/2 top-[22%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,226,140,.95),rgba(232,163,61,.3)_50%,transparent_70%)]" />
          <AshokChakra className="absolute left-1/2 top-[22%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 opacity-30" spin />
          <Buddha className="relative h-24 w-auto" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5 text-center">
        <p className="font-marathi text-xs text-bodhi-gold-deep">बोधि</p>
        <p className="mt-1 font-display text-2xl text-bodhi-maroon">Aarti ❀ Akhilesh</p>
        <div className="mx-auto mt-2 h-px w-20 bg-bodhi-gold" />
      </div>
    </div>
  )
}

function SakuraPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#2e2a55_0%,#6b4b6e_34%,#e9afc0_68%,#fff4e8_100%)]">
      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff8e6_0%,#ffd9b8_45%,rgba(255,205,180,0)_72%)]" />
      <svg viewBox="0 0 240 170" className="absolute -left-4 -top-3 w-40 opacity-90" aria-hidden="true">
        <path d="M-6 168 C44 136 76 108 110 72 C138 42 176 25 242 12" fill="none" stroke="#5c3c4b" strokeWidth="2.4" />
        {[
          [52, 128],
          [90, 82],
          [130, 52],
          [176, 30],
          [212, 18],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill="#f7d9e1">
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="3.6" ry="5.2" transform={`rotate(${a})`} />
            ))}
            <circle r="2" fill="#c6a46a" />
          </g>
        ))}
      </svg>
      {[18, 34, 52, 68, 84].map((left, i) => (
        <span
          key={left}
          className="absolute h-2.5 w-2 animate-float rounded-[80%_20%_70%_30%] bg-sakura-blush/80"
          style={{ left: `${left}%`, top: `${20 + ((i * 17) % 55)}%`, animationDelay: `${i * 0.7}s` }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-5 text-center">
        <p className="text-[9px] font-semibold tracking-[0.45em] text-sakura-ink/60">THE WEDDING OF</p>
        <p className="mt-1 font-display text-2xl italic text-sakura-ink">Anushka &amp; Virat</p>
        <div className="mx-auto mt-2 h-px w-20 bg-sakura-gold" />
      </div>
    </div>
  )
}

function IronManPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#3a0a10_0%,#0b0b10_55%,#050508_100%)]">
      {/* HUD grid */}
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(127,233,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(127,233,255,.18)_1px,transparent_1px)] [background-size:26px_26px]" />
      {/* Red/gold sweep */}
      <div className="absolute -left-1/4 top-1/3 h-40 w-[150%] -rotate-12 bg-gradient-to-r from-transparent via-stark-red/40 to-transparent blur-2xl" />
      <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-stark-gold/20 blur-3xl" />

      {/* Arc reactor */}
      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-32 w-32 sm:h-36 sm:w-36">
          <div className="absolute inset-0 rounded-full bg-reactor/25 blur-2xl animate-reactor" />
          <div className="absolute inset-0 rounded-full border border-reactor/40 animate-spin-slow [border-style:dashed]" />
          <div className="absolute inset-3 rounded-full border-[3px] border-stark-gold/70" />
          <div className="absolute inset-5 rounded-full border border-reactor/60 animate-spin-rev" />
          <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,#ffffff_0%,#bff6ff_30%,#3fd0f5_65%,transparent_72%)] shadow-[0_0_40px_10px_rgba(127,233,255,.45)]" />
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="absolute inset-[22%]" style={{ transform: `rotate(${i * 36}deg)` }}>
              <span className="absolute left-1/2 top-0 h-[22%] w-[9%] -translate-x-1/2 rounded-sm bg-reactor/60" />
            </span>
          ))}
        </div>
      </div>

      {/* Names */}
      <div className="absolute inset-x-0 bottom-6 text-center">
        <p className="font-hud text-[9px] tracking-[0.5em] text-reactor/80">WEDDING PROTOCOL</p>
        <p className="mt-1.5 font-display text-2xl font-semibold text-stark-amber">The Wedding Suit-Up</p>
        <div className="mx-auto mt-2 h-px w-24 bg-gradient-to-r from-transparent via-stark-gold to-transparent" />
      </div>

      {/* Corner brackets */}
      {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map(
        (c) => (
          <span key={c} className={`absolute h-5 w-5 border-reactor/60 ${c}`} />
        ),
      )}
    </div>
  )
}

function RoyalRosePreview() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(120% 80% at 50% 40%, #fff6f2 0%, #f7e1df 55%, #eec7c8 100%)' }}>
      <img src={ROSE_CLUSTER} alt="" aria-hidden className="absolute -left-8 -top-8 w-32 opacity-90" />
      <img src={ROSE_CLUSTER} alt="" aria-hidden className="absolute -bottom-8 -right-8 w-32 rotate-180 opacity-90" />
      <div className="absolute left-1/2 top-[38%] h-[46%] -translate-x-1/2 -translate-y-1/2" style={{ perspective: 600 }}>
        <div className="rr-velvet relative flex aspect-[3/4] h-full max-h-36 flex-col items-center justify-center rounded-r-md rounded-l-sm shadow-[0_20px_30px_-14px_rgba(74,18,32,.8)]" style={{ transform: 'rotateY(-16deg) rotateX(6deg)' }}>
          <div className="absolute inset-1.5 rounded-sm border border-[#c6a15b]/80" />
          <Medallion className="h-12 w-12" />
          <p className="mt-2 font-playfair text-[10px] italic rr-gold-text">Akhilesh &amp; Aarti</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5 text-center">
        <p className="font-montserrat text-[9px] font-semibold uppercase tracking-[0.3em] text-rr-gold-deep">Tap the book to open</p>
        <p className="mt-1 font-playfair text-2xl italic text-rr-wine">Royal Rose</p>
      </div>
    </div>
  )
}

function GoldenMomentPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: 'radial-gradient(110% 70% at 50% 28%, #fff6dc 0%, #f8e4b2 62%, #eecb86 100%)' }}>
      {/* red velvet drapes sweeping down the top corners */}
      <div aria-hidden className="absolute -left-3 -top-2 h-28 w-24 [clip-path:polygon(0_0,100%_0,62%_40%,0_100%)] gm-curtain" />
      <div aria-hidden className="absolute -right-3 -top-2 h-28 w-24 [clip-path:polygon(0_0,100%_0,100%_100%,38%_40%)] gm-curtain" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#8f6a22,#f6e3a4,#c9a24a,#f6e3a4,#8f6a22)]" />
      <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2">
        <div className="gm-glow absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,.7),transparent_70%)]" />
        <Ganesh className="relative h-[5.6rem] w-auto" />
      </div>
      <p className="absolute inset-x-0 top-[50%] text-center font-devanagari text-[10px] text-gm-maroon">॥ श्री गणेशाय नमः ॥</p>
      <p className="absolute inset-x-0 top-[57%] text-center font-playfair text-[1.7rem] font-bold leading-none text-gm-crimson">Shabnam</p>
      <p className="absolute inset-x-0 top-[68%] text-center font-montserrat text-[8px] font-bold uppercase tracking-[0.4em] text-gm-gold-deep">with</p>
      <p className="absolute inset-x-0 top-[72%] text-center font-playfair text-[1.7rem] font-bold leading-none text-gm-crimson">Sunny</p>
      <Kalash className="absolute -left-1 bottom-9 h-16 w-auto opacity-95" />
      <div className="absolute inset-x-0 bottom-5 text-center">
        <p className="font-montserrat text-[9px] font-semibold uppercase tracking-[0.3em] text-gm-gold-deep">Tap to open the curtains</p>
        <p className="mt-1 font-playfair text-2xl italic text-gm-maroon">Golden Moment</p>
      </div>
    </div>
  )
}
