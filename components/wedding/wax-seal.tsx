"use client"

/**
 * Gold wax seal with a Z&A monogram — shared by the envelope intro and the
 * RSVP envelope. `CrackingSeal` splits along a jagged crack when `cracked`.
 */

// ── Seal outline: an irregular wax blob, generated once ─────────────
export const SEAL_PATH = (() => {
  const n = 30
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    const r = 50 + 2.6 * Math.sin(i * 1.7) + 1.8 * Math.cos(i * 2.9) + 1.2 * Math.sin(i * 5.3)
    return [60 + Math.cos(a) * r, 60 + Math.sin(a) * r]
  })
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  let d = `M${mid(pts[n - 1], pts[0]).map((v) => v.toFixed(2)).join(",")}`
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const m = mid(p, pts[(i + 1) % n])
    d += ` Q${p[0].toFixed(2)},${p[1].toFixed(2)} ${m[0].toFixed(2)},${m[1].toFixed(2)}`
  }
  return d + "Z"
})()

// Jagged crack down the middle of the seal (120×120 box)
export const CRACK_L = "0,0 63,0 57,18 66,34 55,52 64,70 54,88 61,104 57,120 0,120"
export const CRACK_R = "63,0 120,0 120,120 57,120 61,104 54,88 64,70 55,52 66,34 57,18"

export function pct(points: string) {
  return points
    .split(" ")
    .map((p) => {
      const [x, y] = p.split(",").map(Number)
      return `${((x / 120) * 100).toFixed(2)}% ${((y / 120) * 100).toFixed(2)}%`
    })
    .join(", ")
}

export function SealArt({ id }: { id: string }) {
  const mono = (
    <>
      Z<tspan fontStyle="italic" fontSize="19" dx="1" dy="-1">&amp;</tspan>
      <tspan dx="1" dy="1">A</tspan>
    </>
  )
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-wax`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#f6e3a1" />
          <stop offset="28%" stopColor="#d9b65e" />
          <stop offset="62%" stopColor="#b08a35" />
          <stop offset="100%" stopColor="#6e5119" />
        </radialGradient>
        <radialGradient id={`${id}-well`} cx="58%" cy="62%" r="70%">
          <stop offset="0%" stopColor="#e2c271" />
          <stop offset="70%" stopColor="#b99340" />
          <stop offset="100%" stopColor="#8d6c27" />
        </radialGradient>
        <linearGradient id={`${id}-glint`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.4" stopColor="#fff6d8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff6d8" stopOpacity="0.7" />
          <stop offset="0.6" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={SEAL_PATH} />
        </clipPath>
      </defs>
      <path d={SEAL_PATH} fill={`url(#${id}-wax)`} />
      <path d={SEAL_PATH} fill="none" stroke="rgba(255,240,200,0.35)" strokeWidth="1.2" transform="translate(-0.6,-0.8)" />
      <circle cx="60" cy="60" r="36" fill={`url(#${id}-well)`} />
      <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(80,55,15,0.55)" strokeWidth="2" transform="translate(-0.8,-1)" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(255,238,190,0.55)" strokeWidth="1.2" transform="translate(0.8,1)" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="rgba(110,80,25,0.45)" strokeWidth="0.6" strokeDasharray="1.2 2.2" />
      <g style={{ fontFamily: "var(--font-serif), Georgia, serif" }} textAnchor="middle" fontSize="27">
        <text x="60.7" y="70.8" fill="rgba(255,240,200,0.6)">{mono}</text>
        <text x="59.3" y="69.2" fill="rgba(70,48,12,0.6)">{mono}</text>
        <text x="60" y="70" fill="#b8913c">{mono}</text>
      </g>
      <g clipPath={`url(#${id}-clip)`}>
        <rect className="ie-glint" x="-60" y="-60" width="240" height="240" fill={`url(#${id}-glint)`} />
      </g>
    </svg>
  )
}

export function CrackingSeal({ size = 72, cracked, id }: { size?: number; cracked: boolean; id: string }) {
  return (
    <span
      className={`cseal${cracked ? " cseal-cracked" : ""}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="cseal-half cseal-l" style={{ clipPath: `polygon(${pct(CRACK_L)})` }}>
        <SealArt id={`${id}-l`} />
      </span>
      <span className="cseal-half cseal-r" style={{ clipPath: `polygon(${pct(CRACK_R)})` }}>
        <SealArt id={`${id}-r`} />
      </span>
      <style>{`
        .cseal { position: relative; display: block; }
        .cseal-half { position: absolute; inset: 0; display: block; }
        .cseal-cracked .cseal-l { animation: csealL 0.95s cubic-bezier(0.3,0,0.7,1) forwards; }
        .cseal-cracked .cseal-r { animation: csealR 0.95s cubic-bezier(0.3,0,0.7,1) forwards; }
        @keyframes csealL {
          0%   { transform: none; opacity: 1; }
          14%  { transform: translate(-4%, -2%) rotate(-5deg) scale(1.05); opacity: 1; }
          100% { transform: translate(-75%, 150%) rotate(-38deg) scale(0.9); opacity: 0; }
        }
        @keyframes csealR {
          0%   { transform: none; opacity: 1; }
          14%  { transform: translate(4%, -2%) rotate(5deg) scale(1.05); opacity: 1; }
          100% { transform: translate(85%, 140%) rotate(34deg) scale(0.9); opacity: 0; }
        }
      `}</style>
    </span>
  )
}
