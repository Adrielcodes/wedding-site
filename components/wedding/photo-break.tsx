"use client"

import { useEffect, useRef } from "react"

/**
 * PhotoBreak — a full-bleed photo band between sections. The image drifts
 * slower than the page (parallax) and carries a short line of copy.
 */
export function PhotoBreak({
  src,
  alt,
  eyebrow,
  line,
  position = "50% 50%",
  tone = "mono",
}: {
  src: string
  alt: string
  eyebrow?: string
  line: string
  position?: string
  tone?: "mono" | "warm"
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const wrap = wrapRef.current
    const img = imgRef.current
    if (!wrap || !img) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      const vh = window.innerHeight
      if (r.bottom < 0 || r.top > vh) return
      // -1 when the band enters at the bottom → 1 when it leaves at the top
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
      img.style.transform = `translate3d(0, ${(p * 12).toFixed(2)}%, 0) scale(1.18)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={wrapRef} className={`photo-break photo-break-${tone}`} aria-label={alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} />
      <div className="photo-break-shade" aria-hidden="true" />
      <div className="photo-break-copy">
        {eyebrow && <p className="photo-break-eyebrow">{eyebrow}</p>}
        <p className="photo-break-line">{line}</p>
        <span className="photo-break-rule" aria-hidden="true" />
      </div>

      <style>{`
        .photo-break {
          position: relative; overflow: hidden;
          height: clamp(380px, 72vh, 720px);
          display: flex; align-items: center; justify-content: center;
          background: var(--forest-deep);
        }
        .photo-break img {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover;
          transform: scale(1.18);
          will-change: transform;
        }
        .photo-break-mono img { filter: grayscale(1) contrast(1.08) brightness(0.8); }
        .photo-break-warm img { filter: saturate(0.85) contrast(1.05) brightness(0.78); }
        .photo-break-shade {
          position: absolute; inset: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 50% 45% at 50% 50%, rgba(8,20,14,0.5) 0%, rgba(8,20,14,0) 100%),
            linear-gradient(180deg, rgba(8,20,14,0.55) 0%, rgba(8,20,14,0.15) 30%, rgba(8,20,14,0.15) 70%, rgba(8,20,14,0.6) 100%);
        }
        .photo-break-mono .photo-break-shade::after {
          content: ""; position: absolute; inset: 0;
          background: #2f6b4a; mix-blend-mode: color; opacity: 0.35;
        }
        .photo-break-copy {
          position: relative; z-index: 1; text-align: center; padding: 0 1.5rem;
        }
        .photo-break-eyebrow {
          font-family: var(--font-sans); font-size: 0.68rem; letter-spacing: 0.5em; text-transform: uppercase;
          color: rgba(233,207,134,0.9); margin-bottom: 1.1rem; padding-left: 0.5em;
        }
        .photo-break-line {
          font-family: var(--font-serif); font-style: italic; font-weight: 300;
          font-size: clamp(2rem, 5vw, 4rem); line-height: 1.1; color: #f6efe1;
          text-shadow: 0 2px 30px rgba(0,0,0,0.35);
        }
        .photo-break-rule {
          display: block; width: 70px; height: 1px; margin: 1.6rem auto 0;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
        }
      `}</style>
    </section>
  )
}
