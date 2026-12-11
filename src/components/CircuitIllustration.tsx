import { Cpu, Code2 } from 'lucide-react'

export function CircuitIllustration() {
  return (
    <div className="circuit-art" aria-hidden="true">
      <div className="circuit-topline">
        <span>HARDWARE × SOFTWARE</span>
        <Cpu size={15} />
      </div>
      <svg viewBox="0 0 540 430" className="circuit-svg">
        <defs>
          <linearGradient id="board" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#242b3e" />
            <stop offset="1" stopColor="#10141f" />
          </linearGradient>
          <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#67759f" />
            <stop offset="0.5" stopColor="#323b56" />
            <stop offset="1" stopColor="#1d2437" />
          </linearGradient>
          <linearGradient id="chipFace" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#252e46" />
            <stop offset="1" stopColor="#101723" />
          </linearGradient>
          <radialGradient id="glow">
            <stop stopColor="#6f87d6" stopOpacity="0.24" />
            <stop offset="1" stopColor="#6f87d6" stopOpacity="0" />
          </radialGradient>
          <pattern id="dots" width="21" height="21" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.75" fill="#61719b" opacity="0.25" />
          </pattern>
        </defs>
        <ellipse cx="290" cy="243" rx="236" ry="170" fill="url(#glow)" />
        <rect x="0" y="0" width="540" height="430" fill="url(#dots)" />
        <g className="board-group">
          <path d="M56 235 268 105 487 232 278 365Z" fill="#090c13" stroke="#2d354a" />
          <path d="M56 225 268 95 487 222 278 355Z" fill="url(#board)" stroke="#3d4763" />
          <g fill="none" stroke="#596c9b" strokeWidth="1.2" opacity="0.6">
            <path d="m224 204-50-29-53 32m117 5-63-36-36 22m112 7-81-46-34 21m111 39-85 53-52-30m149-9-73 45-69-40m147-2-81 50-58-33m162-4 53 31 68-42m-105 0 62 36 63-39m-112-7 74 43 65-40m-117 3 79-48 56 32m-125 9 76-46 70 40m-148-1 78-48 58 33" />
            <path d="m172 285-31 19m226-127 29-17m-228 22-29-17m225 117 40 23" />
          </g>
          <g fill="#9babd4">
            <circle cx="121" cy="207" r="3" />
            <circle cx="127" cy="246" r="3" />
            <circle cx="194" cy="319" r="3" />
            <circle cx="423" cy="229" r="3" />
            <circle cx="388" cy="183" r="3" />
            <circle cx="396" cy="160" r="3" />
          </g>
          <g stroke="#7b89ae" strokeWidth="5">
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i}>
                <path d={`m${195 + i * 9} ${202 - i * 5.5} -15 -9`} />
                <path d={`m${203 + i * 9} ${263 - i * 5.5} -15 9`} />
                <path d={`m${278 + i * 9} ${173 + i * 5.2} 15 -9`} />
                <path d={`m${279 + i * 9} ${277 - i * 5.4} 15 9`} />
              </g>
            ))}
          </g>
          <path d="m186 207 88-54 92 53v35l-89 54-91-53z" fill="#111725" stroke="#5c6b92" />
          <path
            d="m186 207 88-54 92 53-89 54z"
            fill="url(#chip)"
            stroke="#a1b2dc"
            strokeOpacity="0.6"
          />
          <path
            d="m201 205 73-44 76 44-73 44z"
            fill="url(#chipFace)"
            stroke="#7e92c5"
            strokeOpacity="0.5"
          />
          <g transform="translate(275 200) rotate(-30) skewX(30)">
            <text
              textAnchor="middle"
              fill="#dbe3ff"
              fontSize="29"
              fontFamily="Space Grotesk Variable, sans-serif"
              fontWeight="500"
            >
              p.
            </text>
            <text y="20" textAnchor="middle" fill="#8898be" fontSize="6" letterSpacing="2">
              BUILT TO EXPLORE
            </text>
          </g>
          <path d="m277 260 0 35m89-89v35" stroke="#8193be" strokeOpacity="0.4" />
        </g>
        <g fontFamily="monospace" fontSize="10" fill="#7c89a6">
          <text x="52" y="134">
            INPUT
          </text>
          <text x="404" y="331">
            POSSIBILITY
          </text>
        </g>
        <path d="M54 143h49l37 22M402 316h-34l-24-14" fill="none" stroke="#3b4866" />
      </svg>
      <div className="circuit-tag tag-one">
        <Code2 size={14} />
        <span>Software</span>
      </div>
      <div className="circuit-tag tag-two">
        <Cpu size={14} />
        <span>Systems</span>
      </div>
      <div className="circuit-bottomline">
        <span>Curiosity is the starting point.</span>
        <span className="mono">phatnbt / CE</span>
      </div>
    </div>
  )
}
