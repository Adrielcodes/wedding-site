"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { CRACK_L, CRACK_R, SealArt, pct } from "./wax-seal"

/**
 * Full-screen envelope entrance — the screen is the back of the envelope,
 * and the website (#letter in app/page.tsx) is the letter inside it.
 *
 *  enter — ivory envelope fills the viewport; the gold wax seal stamps down.
 *  idle  — seal glints and pulses; "Tap the seal to open".
 *  open  — the seal cracks and falls away in a burst of gold, then all four
 *          flaps swing open toward the viewer at once — top up, bottom down,
 *          sides out — while the site behind settles forward into place.
 *
 * Opens on its own after a few seconds if nobody taps.
 */

type Phase = "enter" | "idle" | "open" | "done"

const T_DONE = 2900
const AUTO_OPEN = 9000

const SPARKS = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08)
  const dist = 90 + (i % 4) * 34
  return {
    dx: Math.round(Math.cos(a) * dist),
    dy: Math.round(Math.sin(a) * dist),
    size: i % 3 === 0 ? 5 : i % 3 === 1 ? 3.5 : 2.5,
    delay: (i % 5) * 25,
  }
})

// Envelope geometry (percent of the viewport)
const FLAP_H = 58 // flap tip sits 58% down the screen
const FLAP_CLIP = "polygon(0 0, 100% 0, 52.6% 94%, 51.3% 98%, 50% 100%, 48.7% 98%, 47.4% 94%)"
const SIDE_L_CLIP = "polygon(0 0, 50% 56%, 0 100%)"
const SIDE_R_CLIP = "polygon(100% 0, 50% 56%, 100% 100%)"
const BOTTOM_CLIP = "polygon(0 100%, 47.5% 52.5%, 50% 50.6%, 52.5% 52.5%, 100% 100%)"

export function IntroAnimation() {
  const [phase, setPhase] = useState<Phase>("enter")
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearAll = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms))
  }

  const open = useCallback(() => {
    setPhase((p) => {
      if (p !== "enter" && p !== "idle") return p
      clearAll()
      later(() => setPhase("done"), T_DONE)
      return "open"
    })
  }, [])

  const skip = useCallback(() => {
    clearAll()
    setPhase("open")
    later(() => setPhase("done"), T_DONE)
  }, [])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done")
      return
    }
    window.scrollTo(0, 0)
    later(() => setPhase((p) => (p === "enter" ? "idle" : p)), 1700)
    later(open, AUTO_OPEN)
    return clearAll
  }, [open])

  // Drive the letter (#letter) + scroll lock + the hero's entrance hold
  useEffect(() => {
    const html = document.documentElement
    const letterState =
      phase === "done" ? null : phase === "open" ? "open" : "inside"
    if (letterState) html.dataset.letter = letterState
    else delete html.dataset.letter
    // let the hero's own text animate in as the letter comes out
    html.classList.toggle("intro-playing", phase === "enter" || phase === "idle")
    document.body.style.overflow = phase === "done" ? "" : "hidden"
    return () => {
      delete html.dataset.letter
      html.classList.remove("intro-playing")
      document.body.style.overflow = ""
    }
  }, [phase])

  useEffect(() => {
    if (phase === "done") return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip()
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [phase, open, skip])

  if (phase === "done") return null

  const opened = phase === "open"
  const cls = ["ie", `ie-${phase}`, opened && "ie-opened"].filter(Boolean).join(" ")

  return (
    <>
      {/* Envelope body — sits in front of the letter */}
      <div className={cls} role="dialog" aria-label="Wedding invitation">
        <div className="ie-fadein" aria-hidden="true" />
        <div className="ie-dim" aria-hidden="true" />

        <div className="ie-env">
          {/* side and bottom flaps — each hinged on its own edge */}
          <div className="ie-fold ie-fold-l">
            <div className="ie-paper ie-paper-l" style={{ clipPath: SIDE_L_CLIP }}>
              <div className="ie-fold-shade" />
            </div>
          </div>
          <div className="ie-fold ie-fold-r">
            <div className="ie-paper ie-paper-r" style={{ clipPath: SIDE_R_CLIP }}>
              <div className="ie-fold-shade" />
            </div>
          </div>
          <div className="ie-fold ie-fold-b">
            <div className="ie-paper ie-paper-b" style={{ clipPath: BOTTOM_CLIP }}>
              <div className="ie-fold-shade" />
            </div>
          </div>

          <div className="ie-hint">
            <span className="ie-hint-line" />
            Tap the seal to open
            <span className="ie-hint-line" />
          </div>

          {/* flap */}
          <div className="ie-flap">
            <div className="ie-flap-shadow">
              <div className="ie-paper ie-paper-flap" style={{ clipPath: FLAP_CLIP }}>
                <div className="ie-address">
                  <p className="ie-address-pre">Together with their families</p>
                  <p className="ie-address-names">
                    Zamirah <span>&amp;</span> Adriel
                  </p>
                  <p className="ie-address-date"><span>July 2, 2027</span><i> · </i><span>Miami, Florida</span></p>
                </div>
                <div className="ie-flap-shade" />
              </div>
            </div>
          </div>

          {/* seal */}
          <button
            type="button"
            className="ie-seal"
            onClick={open}
            aria-label="Open the invitation"
            tabIndex={opened ? -1 : 0}
          >
            <span className="ie-seal-ring" />
            <span className="ie-seal-ring ie-seal-ring-2" />
            <span className="ie-seal-stamp">
              <span className="ie-seal-half ie-seal-l" style={{ clipPath: `polygon(${pct(CRACK_L)})` }}>
                <SealArt id="ie-seal-l" />
              </span>
              <span className="ie-seal-half ie-seal-r" style={{ clipPath: `polygon(${pct(CRACK_R)})` }}>
                <SealArt id="ie-seal-r" />
              </span>
            </span>
            <span className="ie-sparks">
              {SPARKS.map((s, i) => (
                <span
                  key={i}
                  style={
                    {
                      width: s.size,
                      height: s.size,
                      "--dx": `${s.dx}px`,
                      "--dy": `${s.dy}px`,
                      animationDelay: `${s.delay}ms`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </span>
          </button>
        </div>

        {/* light spilling out as it opens */}
        <div className="ie-spill" aria-hidden="true" />

        <button type="button" className="ie-skip" onClick={skip}>
          Skip
        </button>
      </div>

      <style>{CSS}</style>
    </>
  )
}

const PAPER_NOISE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.35 0 0 0 0 0.27 0 0 0 0 0.15 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const CSS = `
/* ── the letter: the site itself ─────────────────────────────── */
html[data-letter], html[data-letter] body { overflow: hidden; overflow: clip; }
html[data-letter] #letter {
  transform-origin: 50% 50vh;
  will-change: transform;
}
html[data-letter="inside"] #letter { transform: scale(0.9); }
html[data-letter="open"] #letter {
  transform: scale(1);
  transition: transform 2.1s cubic-bezier(0.22, 1, 0.36, 1) 0.35s;
}

/* dims the site until the flaps clear */
.ie-dim {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(5,10,7,0.35) 0%, rgba(5,10,7,0.85) 100%);
}
.ie-opened .ie-dim { opacity: 0; transition: opacity 1.6s ease 0.5s; }

/* ── envelope body ────────────────────────────────────────────── */
.ie {
  position: fixed; inset: 0; z-index: 10000;
  overflow: hidden;
}
.ie-opened { pointer-events: none; }

.ie-fadein {
  position: absolute; inset: 0; z-index: 20; pointer-events: none;
  background: #050a07;
  animation: ieFadeOut 1.4s cubic-bezier(0.4,0,0.2,1) 0.1s forwards;
}
@keyframes ieFadeOut { to { opacity: 0; visibility: hidden; } }

.ie-env {
  position: absolute; inset: 0;
  animation: ieSettle 2.2s cubic-bezier(0.16,1,0.3,1) both;
}
@keyframes ieSettle { from { transform: scale(1.07); } to { transform: none; } }

.ie-paper {
  position: absolute; inset: 0;
  background-color: #f1e7d4;
  background-image: ${PAPER_NOISE};
  background-size: 220px 220px;
}
.ie-paper-l {
  background-image: ${PAPER_NOISE}, linear-gradient(90deg, #e9dcc1 0%, #f2e8d6 60%, #efe3cd 100%);
  background-size: 220px 220px, auto;
}
.ie-paper-r {
  background-image: ${PAPER_NOISE}, linear-gradient(270deg, #e4d5b8 0%, #efe3cd 60%, #ebdfc7 100%);
  background-size: 220px 220px, auto;
}
.ie-paper-b {
  background-image: ${PAPER_NOISE}, radial-gradient(80% 60% at 50% 100%, #f8f2e6 0%, #f2e9d8 55%, #eadcc3 100%);
  background-size: 220px 220px, auto;
}
.ie-paper-flap {
  background-image: ${PAPER_NOISE}, radial-gradient(90% 80% at 30% 0%, #fbf6ec 0%, #f3eadb 50%, #eadcc3 100%);
  background-size: 220px 220px, auto;
}

.ie-fold { position: absolute; inset: 0; }
.ie-fold-l { z-index: 1; transform-origin: 0 50%; }
.ie-fold-r { z-index: 1; transform-origin: 100% 50%; }
.ie-fold-l, .ie-fold-r { filter: drop-shadow(0 0 1px rgba(120,90,45,0.35)) drop-shadow(0 0 10px rgba(60,40,15,0.12)); }
.ie-fold-b {
  z-index: 2; transform-origin: 50% 100%;
  filter: drop-shadow(0 -1px 1px rgba(120,90,45,0.3)) drop-shadow(0 -8px 18px rgba(60,40,15,0.16));
}
.ie-fold-shade { position: absolute; inset: 0; background: rgba(30,20,8,0.5); opacity: 0; }

/* everything swings open toward the viewer at once */
.ie-opened .ie-fold-b { animation: ieOpenB 1.6s cubic-bezier(0.42, 0, 0.36, 1) 0.3s forwards; }
.ie-opened .ie-fold-l { animation: ieOpenL 1.6s cubic-bezier(0.42, 0, 0.36, 1) 0.42s forwards; }
.ie-opened .ie-fold-r { animation: ieOpenR 1.6s cubic-bezier(0.42, 0, 0.36, 1) 0.42s forwards; }
.ie-opened .ie-fold-shade { animation: ieShade 1.6s ease-in 0.36s forwards; }
@keyframes ieOpenB {
  0%   { transform: perspective(2200px) rotateX(0deg); opacity: 1; }
  84%  { opacity: 1; }
  100% { transform: perspective(2200px) rotateX(-100deg); opacity: 0; }
}
@keyframes ieOpenL {
  0%   { transform: perspective(2200px) rotateY(0deg); opacity: 1; }
  84%  { opacity: 1; }
  100% { transform: perspective(2200px) rotateY(-100deg); opacity: 0; }
}
@keyframes ieOpenR {
  0%   { transform: perspective(2200px) rotateY(0deg); opacity: 1; }
  84%  { opacity: 1; }
  100% { transform: perspective(2200px) rotateY(100deg); opacity: 0; }
}

/* address on the top flap */
.ie-address {
  position: absolute; left: 0; right: 0; top: clamp(14%, 22vh, 30%);
  display: flex; flex-direction: column; align-items: center; text-align: center;
  padding: 0 1.5rem;
  animation: ieUp 1.6s cubic-bezier(0.16,1,0.3,1) 0.9s both;
}
.ie-address-pre {
  margin: 0; font-family: var(--font-serif); font-style: italic;
  font-size: clamp(0.85rem, 1.5vw, 1.05rem); color: rgba(90,64,30,0.62); letter-spacing: 0.05em;
}
.ie-address-names {
  margin: 0.35em 0 0.45em; font-family: var(--font-serif); font-weight: 400;
  font-size: clamp(1.75rem, 5vw, 4rem); line-height: 1; letter-spacing: 0.01em;
  background: linear-gradient(100deg, #7a5a1c 0%, #b8913c 25%, #e2c478 42%, #b8913c 58%, #7a5a1c 100%);
  background-size: 240% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: ieFoil 5s ease-in-out 1.4s infinite;
}
.ie-address-names span { font-style: italic; font-size: 0.72em; }
@keyframes ieFoil { 0%, 100% { background-position: 100% 0; } 50% { background-position: 0% 0; } }
.ie-address-date {
  margin: 0; font-family: var(--font-sans); text-transform: uppercase;
  font-size: clamp(0.55rem, 0.9vw, 0.68rem); letter-spacing: 0.42em; padding-left: 0.42em;
  color: rgba(70,50,22,0.6);
}
.ie-address-date i { font-style: normal; }
@media (max-width: 640px) {
  .ie-address { top: 16%; }
  .ie-address-date span { display: block; line-height: 2.1; }
  .ie-address-date i { display: none; }
}
.ie-hint {
  position: absolute; left: 0; right: 0; z-index: 2; top: calc(${FLAP_H}% + clamp(64px, 9vw, 104px));
  display: flex; align-items: center; justify-content: center; gap: 0.9rem;
  font-family: var(--font-sans); font-size: 0.58rem; letter-spacing: 0.48em; text-transform: uppercase;
  color: rgba(150,115,50,0.85);
  opacity: 0; transition: opacity 0.5s ease;
}
.ie-hint-line { display: inline-block; width: 32px; height: 1px; background: rgba(184,145,60,0.5); }
.ie-idle .ie-hint { opacity: 1; animation: ieBreath 2.8s ease-in-out infinite; }
.ie-opened .ie-hint { opacity: 0; animation: none; }
@keyframes ieBreath { 0%,100% { opacity: 0.45; } 50% { opacity: 1; } }
@keyframes ieUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* flap */
.ie-flap {
  position: absolute; left: 0; right: 0; top: 0; height: ${FLAP_H}%;
  z-index: 3;
  transform-origin: 50% 0;
  transform: perspective(2200px) rotateX(0deg);
}
.ie-opened .ie-flap { animation: ieFlap 1.6s cubic-bezier(0.42, 0, 0.36, 1) 0.3s forwards; }
@keyframes ieFlap {
  0%   { transform: perspective(2200px) rotateX(0deg); opacity: 1; }
  84%  { opacity: 1; }
  100% { transform: perspective(2200px) rotateX(100deg); opacity: 0; }
}
.ie-flap-shadow {
  position: absolute; inset: 0;
  filter: drop-shadow(0 2px 1.5px rgba(110,80,40,0.35)) drop-shadow(0 16px 26px rgba(50,32,10,0.28));
}
.ie-flap-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(30,20,8,0.1), rgba(30,20,8,0.55)); opacity: 0; }
.ie-opened .ie-flap-shade { animation: ieShade 1.6s ease-in 0.3s forwards; }
@keyframes ieShade { to { opacity: 1; } }

/* warm light as it opens */
.ie-spill {
  position: absolute; inset: 0; z-index: 4; pointer-events: none; opacity: 0;
  background: radial-gradient(70% 60% at 50% 55%, rgba(255,226,150,0.18), rgba(255,226,150,0) 75%);
  mix-blend-mode: screen;
}
.ie-opened .ie-spill { animation: ieSpill 2s ease 0.4s forwards; }
@keyframes ieSpill { 0% { opacity: 0; } 35% { opacity: 1; } 100% { opacity: 0; } }

/* seal */
.ie-seal {
  position: absolute; left: 50%; top: ${FLAP_H - 1.2}%;
  width: clamp(92px, 11vw, 140px); height: clamp(92px, 11vw, 140px);
  transform: translate(-50%, -50%);
  z-index: 5;
  padding: 0; border: 0; background: none; cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ie-seal:focus-visible { outline: 1px solid rgba(184,145,60,0.7); outline-offset: 10px; border-radius: 50%; }
.ie-opened .ie-seal { cursor: default; }
.ie-seal-stamp {
  position: absolute; inset: 0; display: block;
  filter: drop-shadow(0 7px 12px rgba(40,25,5,0.42)) drop-shadow(0 1px 2px rgba(40,25,5,0.4));
  animation: ieStamp 0.9s cubic-bezier(0.3, 1.45, 0.55, 1) 1.05s both;
  transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
}
@keyframes ieStamp {
  0%   { opacity: 0; transform: scale(1.7); filter: drop-shadow(0 30px 30px rgba(40,25,5,0.25)); }
  45%  { opacity: 1; }
  100% { opacity: 1; transform: scale(1); }
}
.ie-idle .ie-seal:hover .ie-seal-stamp { transform: scale(1.06); }
.ie-seal-half { position: absolute; inset: 0; display: block; }
.ie-seal-ring {
  position: absolute; inset: 4%; border-radius: 50%;
  border: 1px solid rgba(184,145,60,0.75);
  opacity: 0;
}
.ie-idle .ie-seal-ring { animation: iePing 2.8s cubic-bezier(0.2,0.6,0.35,1) infinite; }
.ie-idle .ie-seal-ring-2 { animation-delay: 1.4s; }
@keyframes iePing { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(2); opacity: 0; } }

.ie-glint { transform-box: fill-box; transform: translate(-60%, -60%); animation: ieGlint 3.6s ease-in-out 2s infinite; }
@keyframes ieGlint { 0% { transform: translate(-60%, -60%); } 45%, 100% { transform: translate(40%, 40%); } }

.ie-opened .ie-seal-l { animation: ieSealL 1.1s cubic-bezier(0.3,0,0.7,1) forwards; }
.ie-opened .ie-seal-r { animation: ieSealR 1.1s cubic-bezier(0.3,0,0.7,1) forwards; }
@keyframes ieSealL {
  0%   { transform: none; opacity: 1; }
  12%  { transform: translate(-4%, -2%) rotate(-5deg) scale(1.04); opacity: 1; }
  100% { transform: translate(-80%, 190%) rotate(-40deg) scale(0.9); opacity: 0; }
}
@keyframes ieSealR {
  0%   { transform: none; opacity: 1; }
  12%  { transform: translate(4%, -2%) rotate(5deg) scale(1.04); opacity: 1; }
  100% { transform: translate(90%, 180%) rotate(36deg) scale(0.9); opacity: 0; }
}

.ie-sparks { position: absolute; left: 50%; top: 50%; width: 0; height: 0; display: block; }
.ie-sparks span {
  position: absolute; left: 0; top: 0; border-radius: 50%; display: block;
  background: #f3dc98;
  box-shadow: 0 0 7px 1px rgba(243,220,152,0.85);
  opacity: 0;
}
.ie-opened .ie-sparks span { animation: ieSpark 1s cubic-bezier(0.1,0.7,0.3,1) both; }
@keyframes ieSpark {
  0%   { transform: translate(-50%, -50%) scale(1.4); opacity: 0; }
  10%  { opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy) + 40px)) scale(0); opacity: 0; }
}

.ie-skip {
  position: absolute; right: 1.25rem; bottom: 1rem; z-index: 6;
  background: none; border: 0; cursor: pointer; padding: 0.5rem;
  font-family: var(--font-sans); font-size: 0.58rem; letter-spacing: 0.4em; text-transform: uppercase;
  color: rgba(90,64,30,0.4);
  transition: color 0.3s, opacity 0.4s;
  animation: ieUp 1s ease 2.2s both;
}
.ie-skip:hover { color: rgba(150,115,50,0.95); }
.ie-opened .ie-skip { opacity: 0; pointer-events: none; }

/* hold the hero's own entrance until the envelope opens */
html.intro-playing .hero-name,
html.intro-playing .hero-sub,
html.intro-playing .hero-date { animation-play-state: paused; }
`
