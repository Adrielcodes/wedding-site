"use client"

import { useEffect } from "react"
import Lenis from "lenis"

/**
 * Smooth, eased wheel scrolling (Lenis). Touch scrolling stays native.
 * Paused while the envelope intro is on screen, and handles the in-page
 * #anchor links (offset for the fixed nav).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -72 },
    })

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    })

    // The intro marks <html data-letter>; the lightbox sets data-scroll-lock
    const html = document.documentElement
    const sync = () => (html.dataset.letter || html.dataset.scrollLock ? lenis.stop() : lenis.start())
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(html, { attributes: true, attributeFilter: ["data-letter", "data-scroll-lock"] })

    return () => {
      mo.disconnect()
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return null
}
