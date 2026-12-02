/**
 * Golden Moment artwork — Ganesh ji, kalash, temple bells, marigold garland,
 * mandap and a Dhauladhar-hills map. All hand-built SVG, no image files.
 */
import { useId, type CSSProperties } from 'react'

/** Shared gold gradient; each svg gets its own id so many can live on one page. */
function GoldDefs({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f6e3a4" />
      <stop offset=".42" stopColor="#c9a24a" />
      <stop offset=".74" stopColor="#ecd28a" />
      <stop offset="1" stopColor="#8f6a22" />
    </linearGradient>
  )
}

/* ───────────────────────── Ganesh ji (gold line emblem) ───────────────────────── */
export function Ganesh({ className = '', tilak = '#c4122f' }: { className?: string; tilak?: string }) {
  const uid = useId().replace(/:/g, '')
  const g = `url(#gg-${uid})`
  const ear = (
    <g>
      <path d="M92 90 C58 70 14 84 12 122 C10 156 36 178 62 170 C80 164 90 148 96 130" />
      <path d="M86 98 C60 86 30 98 28 124 C27 148 46 160 62 154 C74 149 82 138 88 124" strokeWidth="1.8" />
      <path d="M70 108 C54 106 44 118 46 130 C48 142 60 146 68 140" strokeWidth="1.4" />
      <circle cx="22" cy="122" r="2" fill={g} stroke="none" />
    </g>
  )
  return (
    <svg viewBox="0 0 240 236" className={className} role="img" aria-label="Lord Ganesha">
      <defs>
        <GoldDefs id={`gg-${uid}`} />
      </defs>
      <g fill="none" stroke={g} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* crown */}
        <path d="M120 6 C112 15 112 24 120 29 C128 24 128 15 120 6Z" fill={g} strokeWidth="1.5" />
        <path d="M96 70 C96 50 106 34 120 30 C134 34 144 50 144 70" />
        <path d="M104 68 C104 54 110 44 120 40 C130 44 136 54 136 68" strokeWidth="1.6" />
        <path d="M90 74 Q120 62 150 74" />
        <path d="M92 80 Q120 69 148 80" strokeWidth="1.6" />
        <circle cx="106" cy="72" r="2.4" fill={g} stroke="none" />
        <circle cx="120" cy="69" r="2.8" fill={g} stroke="none" />
        <circle cx="134" cy="72" r="2.4" fill={g} stroke="none" />
        {/* ears */}
        {ear}
        <g transform="translate(240 0) scale(-1 1)">{ear}</g>
        {/* face */}
        <path d="M96 80 C92 100 94 122 104 138" />
        <path d="M144 80 C148 100 146 122 136 138" />
        <path d="M101 109 Q108 103 115 109" />
        <path d="M125 109 Q132 103 139 109" />
        <circle cx="108" cy="111" r="1.8" fill={g} stroke="none" />
        <circle cx="132" cy="111" r="1.8" fill={g} stroke="none" />
        <path d="M99 100 Q108 93 117 99" strokeWidth="1.6" />
        <path d="M123 99 Q132 93 141 100" strokeWidth="1.6" />
        {/* trunk curling to the left */}
        <path d="M113 114 C110 134 110 152 114 168 C119 188 104 204 86 200 C72 196 70 180 82 176 C92 173 98 182 92 189" />
        <path d="M127 114 C130 134 130 154 132 170 C135 200 116 220 90 216 C64 212 56 186 74 168" />
        <path d="M114 130 q6 3 12 0 M113 144 q7 3 14 0 M114 158 q7 3 14 0" strokeWidth="1.2" />
        {/* tusk */}
        <path d="M136 146 C148 150 156 160 152 174 C150 166 144 160 134 158" />
        {/* tilak */}
        <path d="M120 82 C115 90 117 98 120 104 C123 98 125 90 120 82Z" fill={tilak} stroke={tilak} strokeWidth="1" />
      </g>
    </svg>
  )
}

/* ───────────────────────── Swastik ───────────────────────── */
export function Swastik({ className = '', color = '#c4122f' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 V34 M6 20 H34 M20 6 H31 M34 20 V31 M20 34 H9 M6 20 V9" />
      <g fill={color} stroke="none">
        <circle cx="11" cy="11" r="1.7" />
        <circle cx="29" cy="11" r="1.7" />
        <circle cx="29" cy="29" r="1.7" />
        <circle cx="11" cy="29" r="1.7" />
      </g>
    </svg>
  )
}

/* ───────────────────────── Kalash (coconut, mango leaves, swastik) ───────────────────────── */
export function Kalash({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const g = `url(#kg-${uid})`
  return (
    <svg viewBox="0 0 160 206" className={className} role="img" aria-label="Auspicious kalash">
      <defs>
        <GoldDefs id={`kg-${uid}`} />
        <radialGradient id={`kc-${uid}`} cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#c98a4b" />
          <stop offset="1" stopColor="#6b3a17" />
        </radialGradient>
      </defs>
      {/* mango leaves */}
      {[-62, -32, 0, 32, 62].map((a, i) => (
        <g key={a} transform={`rotate(${a} 80 74)`}>
          <path d="M80 74 C69 54 71 30 80 14 C89 30 91 54 80 74Z" fill={i % 2 ? '#5f8a3c' : '#4a7430'} />
          <path d="M80 70 V20" stroke="#cfe3a8" strokeWidth="1" opacity=".7" />
        </g>
      ))}
      {/* coconut */}
      <ellipse cx="80" cy="50" rx="19" ry="23" fill={`url(#kc-${uid})`} />
      <path d="M80 28 C74 20 84 15 79 7 M70 30 C62 25 64 18 58 14 M90 30 C98 25 96 18 102 14" stroke="#7a4a1f" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="74" cy="46" r="1.8" fill="#4a2a10" />
      <circle cx="86" cy="46" r="1.8" fill="#4a2a10" />
      <circle cx="80" cy="54" r="1.8" fill="#4a2a10" />
      {/* pot */}
      <rect x="51" y="72" width="58" height="11" rx="5.5" fill={g} />
      <path d="M54 83 C55 92 60 94 60 98 H100 C100 94 105 92 106 83Z" fill={g} />
      <path d="M60 98 C30 108 26 146 44 168 C54 178 66 182 80 182 C94 182 106 178 116 168 C134 146 130 108 100 98Z" fill={g} />
      <path d="M46 130 C56 138 104 138 114 130" stroke="#8f6a22" strokeWidth="1.4" fill="none" opacity=".7" />
      <path d="M58 150 C70 156 90 156 102 150" stroke="#8f6a22" strokeWidth="1.2" fill="none" opacity=".6" />
      <path d="M40 124 C42 112 50 106 58 103" stroke="#fff6d6" strokeWidth="2.4" fill="none" opacity=".55" strokeLinecap="round" />
      <g transform="translate(62 112) scale(.9)" fill="none" stroke="#c4122f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 V34 M6 20 H34 M20 6 H31 M34 20 V31 M20 34 H9 M6 20 V9" />
      </g>
      {/* base plate + marigolds */}
      <ellipse cx="80" cy="190" rx="72" ry="10" fill={g} />
      <ellipse cx="80" cy="187" rx="64" ry="7" fill="#e6c577" opacity=".7" />
      {[24, 42, 118, 136].map((x, i) => (
        <g key={x} transform={`translate(${x} ${186 + (i % 2) * 2})`}>
          <circle r="7" fill={i % 2 ? '#f29a0c' : '#f5b400'} />
          <circle r="3.4" fill="#e8730c" />
        </g>
      ))}
    </svg>
  )
}

/* ───────────────────────── Temple bells ───────────────────────── */
function BellShape({ y, g }: { y: number; g: string }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <circle cx="20" cy="5" r="3.2" fill="none" stroke={g} strokeWidth="1.6" />
      <path d="M9 40 C9 22 14 12 20 11 C26 12 31 22 31 40Z" fill={g} />
      <path d="M5 41 Q20 35 35 41 L35 45 Q20 40 5 45Z" fill={g} />
      <path d="M11 29 Q20 25 29 29" stroke="#8f6a22" strokeWidth="1.2" fill="none" opacity=".7" />
      <path d="M13 20 C15 16 17 14 19 13" stroke="#fff6d6" strokeWidth="1.6" fill="none" opacity=".6" strokeLinecap="round" />
      <circle cx="20" cy="49" r="3.6" fill={g} />
    </g>
  )
}

/** A hanging chain of gold temple bells. */
export function BellString({ bells = 3, className = '', style }: { bells?: number; className?: string; style?: CSSProperties }) {
  const uid = useId().replace(/:/g, '')
  const g = `url(#bg-${uid})`
  const step = 64
  return (
    <svg viewBox={`0 0 40 ${bells * step + 4}`} className={className} style={style} aria-hidden>
      <defs>
        <GoldDefs id={`bg-${uid}`} />
      </defs>
      <line x1="20" y1="0" x2="20" y2={bells * step - 12} stroke={g} strokeWidth="1.4" />
      {Array.from({ length: bells }).map((_, i) => (
        <BellShape key={i} y={i * step + 6} g={g} />
      ))}
    </svg>
  )
}

/* ───────────────────────── Marigold garland ───────────────────────── */
export function MarigoldGarland({ className = '' }: { className?: string }) {
  const n = 13
  return (
    <svg viewBox="0 0 420 70" className={className} aria-hidden>
      <path d={`M0 10 Q210 ${10 + 44} 420 10`} fill="none" stroke="#8f6a22" strokeWidth="1.2" />
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1)
        const x = t * 420
        const y = 10 + 44 * 2 * t * (1 - t) + 6
        const warm = i % 2 === 0
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M0 0 C8 8 14 10 20 8 C14 14 6 14 0 0Z" fill="#5f8a3c" opacity=".9" transform="rotate(35)" />
            {Array.from({ length: 10 }).map((__, k) => (
              <ellipse key={k} cx="0" cy="-8" rx="4.2" ry="8" fill={warm ? '#f29a0c' : '#f5b400'} transform={`rotate(${k * 36})`} />
            ))}
            <circle r="5" fill={warm ? '#e8730c' : '#f29a0c'} />
          </g>
        )
      })}
    </svg>
  )
}

/* ───────────────────────── Curtain pelmet (swag with gold fringe) ───────────────────────── */
export function Pelmet({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const g = `url(#pg-${uid})`
  const scallops = 6
  const w = 400 / scallops
  return (
    <svg viewBox="0 0 400 62" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <GoldDefs id={`pg-${uid}`} />
        <linearGradient id={`pr-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a0a17" />
          <stop offset=".6" stopColor="#a3162b" />
          <stop offset="1" stopColor="#7a1021" />
        </linearGradient>
      </defs>
      <path d={`M0 0 H400 V30 ${Array.from({ length: scallops }).map((_, i) => `Q${400 - i * w - w / 2} 60 ${400 - (i + 1) * w} 30`).join(' ')} Z`} fill={`url(#pr-${uid})`} />
      <path d={`M400 30 ${Array.from({ length: scallops }).map((_, i) => `Q${400 - i * w - w / 2} 60 ${400 - (i + 1) * w} 30`).join(' ')}`} fill="none" stroke={g} strokeWidth="2.4" />
      <path d={`M400 25 ${Array.from({ length: scallops }).map((_, i) => `Q${400 - i * w - w / 2} 52 ${400 - (i + 1) * w} 25`).join(' ')}`} fill="none" stroke={g} strokeWidth="1" opacity=".7" />
      {Array.from({ length: scallops }).map((_, i) => (
        <circle key={i} cx={w / 2 + i * w} cy="48" r="2.6" fill={g} />
      ))}
      <rect x="0" y="0" width="400" height="5" fill={g} />
    </svg>
  )
}

/* ───────────────────────── Mandap (faint watermark) ───────────────────────── */
export function Mandap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 250" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 6 V22 M144 22 H156" />
      <path d="M40 78 C70 44 110 28 150 24 C190 28 230 44 260 78" />
      <path d="M52 86 C84 58 118 46 150 44 C182 46 216 58 248 86" />
      <path d="M36 82 H264 M30 90 H270" />
      {/* hanging garlands under the canopy */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${48 + i * 51} 90 Q${73 + i * 51} 116 ${99 + i * 51} 90`} strokeDasharray="1 5" strokeWidth="4" />
      ))}
      {/* pillars */}
      <path d="M52 90 V222 M96 90 V222 M204 90 V222 M248 90 V222" strokeWidth="2.2" />
      <path d="M46 222 H102 M198 222 H254 M40 232 H260" />
      {/* drapes */}
      <path d="M96 96 C112 140 116 186 112 222 M204 96 C188 140 184 186 188 222" />
      <path d="M52 96 C66 140 70 186 66 222 M248 96 C234 140 230 186 234 222" />
      {/* sacred fire */}
      <path d="M150 196 C144 188 150 182 150 176 C158 184 158 192 150 196Z" />
      <path d="M136 206 H164" />
    </svg>
  )
}

/* ───────────────────────── Dhauladhar hills + venue pin ───────────────────────── */
export function HillsMap({ label, className = '' }: { label: string; className?: string }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 400 270" className={className} role="img" aria-label={`Illustrated map: ${label}`}>
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe8c8" />
          <stop offset=".55" stopColor="#fdf3dc" />
          <stop offset="1" stopColor="#fff9ea" />
        </linearGradient>
        <linearGradient id={`pk-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d3e6" />
          <stop offset="1" stopColor="#e7dff0" />
        </linearGradient>
      </defs>
      <rect width="400" height="270" fill={`url(#sky-${uid})`} />
      <circle cx="318" cy="52" r="26" fill="#f6d27a" opacity=".75" />
      {/* snow peaks */}
      <path d="M0 150 L56 84 L88 112 L142 40 L192 108 L236 62 L292 122 L342 72 L400 130 V270 H0Z" fill={`url(#pk-${uid})`} />
      <path d="M142 40 L118 74 L132 70 L142 82 L154 68 L166 76Z M236 62 L218 88 L230 84 L238 94 L248 82 L258 90Z M56 84 L42 104 L52 100 L58 108 L68 98Z M342 72 L326 94 L336 90 L344 100 L354 88Z" fill="#fff" opacity=".95" />
      <path d="M142 40 L192 108 L170 104 Z M236 62 L292 122 L264 116Z" fill="#aab6cf" opacity=".35" />
      {/* hills & tea terraces */}
      <path d="M0 192 C70 150 150 176 220 152 C290 128 350 160 400 148 V270 H0Z" fill="#a9c28f" />
      <path d="M0 224 C100 188 220 214 400 186 V270 H0Z" fill="#6f9a5a" />
      <g stroke="#4f7a3e" strokeWidth="1.3" fill="none" opacity=".55">
        <path d="M0 214 C100 180 220 206 400 178" />
        <path d="M0 226 C100 192 220 218 400 190" />
        <path d="M0 238 C100 204 220 230 400 202" />
        <path d="M0 250 C100 216 220 242 400 214" />
      </g>
      {/* little pine trees */}
      {[34, 64, 330, 364].map((x, i) => (
        <path key={x} d={`M${x} ${196 + (i % 2) * 8} l-7 18 h14z M${x} ${186 + (i % 2) * 8} l-6 16 h12z`} fill="#3f6a31" />
      ))}
      {/* the bhawan */}
      <g transform="translate(250 172)">
        <rect x="-26" y="2" width="52" height="24" rx="1.5" fill="#fff4dc" stroke="#c9a24a" strokeWidth="1.4" />
        <path d="M-30 4 L0 -14 L30 4Z" fill="#a3162b" stroke="#7a1021" strokeWidth="1" />
        <rect x="-5" y="12" width="10" height="14" fill="#c9a24a" />
        <path d="M0 -14 V-22" stroke="#c9a24a" strokeWidth="1.6" />
        <circle cx="0" cy="-24" r="2.4" fill="#e8730c" />
        {[-16, 16].map((x) => (
          <rect key={x} x={x - 3} y="10" width="6" height="8" fill="#e8c77a" />
        ))}
      </g>
      {/* pin */}
      <ellipse cx="250" cy="168" rx="26" ry="8" fill="none" stroke="#a3162b" strokeWidth="1.6" opacity=".6" className="gm-pulse" />
      <g className="gm-pin">
        <path d="M250 150 C250 150 232 124 232 108 C232 97 240 89 250 89 C260 89 268 97 268 108 C268 124 250 150 250 150Z" fill="#a3162b" stroke="#7a1021" strokeWidth="1.4" />
        <circle cx="250" cy="108" r="7" fill="#f6e3a4" />
        <path d="M250 103 V113 M245 108 H255" stroke="#a3162b" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}
