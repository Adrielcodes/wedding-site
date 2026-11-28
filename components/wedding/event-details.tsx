"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { Clock, MapPin, Calendar, CalendarPlus, Shirt } from "lucide-react"
import { AttireInspo } from "./attire-inspo"
import { SectionOrnament, CornerAccents } from "./section-ornament"

function RevealBlock({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("from-above")
          el.classList.add("in-view")
        } else {
          el.classList.remove("in-view")
          if (entry.boundingClientRect.top < 0) el.classList.add("from-above")
          else el.classList.remove("from-above")
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const GOOGLE_CAL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent("Zamirah & Adriel's Wedding") +
  "&dates=20270702/20270703" +
  "&location=" + encodeURIComponent("Cinco Farm Gardens, 18850 SW 232nd St, Miami, FL 33170") +
  "&details=" + encodeURIComponent("Ceremony & reception. Times coming soon at https://zamiandadriel.com")

export function EventDetails() {
  return (
    <section
      id="details"
      className="paper-section relative py-28 md:py-36 overflow-hidden"
    >
      {/* Corner accents */}
      <CornerAccents size={64} />

      <div className="container mx-auto px-6 md:px-10 max-w-7xl relative z-10">

        {/* Top ornament */}
        <RevealBlock className="mb-14">
          <SectionOrnament />
        </RevealBlock>

        {/* Header */}
        <RevealBlock className="text-center mb-20">
          <p
            className="font-sans mb-4"
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            When &amp; Where
          </p>
          <h2 className="font-serif text-foreground leading-none" style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            Wedding Details
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="gold-divider" />
          </div>
        </RevealBlock>

        {/* Ceremony & Reception — details + photo */}
        <RevealBlock delay={150} className="mb-20">
          <div
            className="grid md:grid-cols-[1.15fr_1fr] lift gold-sweep"
            style={{ border: "1px solid var(--border)", background: "var(--card)" }}
          >
            <div className="p-9 md:p-14 flex flex-col">
              <div
                className="inline-flex items-center justify-center w-11 h-11 mb-8"
                style={{ border: "1px solid var(--accent)" }}
              >
                <Calendar className="w-4 h-4" style={{ color: "var(--accent)" }} />
              </div>

              <p className="luxury-label mb-3">Friday · July 2, 2027</p>
              <h3 className="font-serif text-foreground mb-8 leading-tight" style={{ fontSize: "clamp(2.1rem, 4vw, 2.8rem)" }}>
                Ceremony &amp; Reception
              </h3>

              {/* Venue */}
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: "var(--accent)" }} />
                <div>
                  <p className="font-serif text-foreground text-xl mb-0.5">Cinco Farm Gardens</p>
                  <p className="font-sans text-muted-foreground" style={{ fontSize: "0.95rem" }}>
                    18850 SW 232nd St, Miami, FL 33170
                  </p>
                </div>
              </div>

              <div className="h-px w-full mb-6" style={{ background: "var(--border)", opacity: 0.6 }} />

              {/* Times — not set yet */}
              <div className="flex items-start gap-3 mb-10">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: "var(--accent)" }} />
                <p className="body-copy" style={{ fontSize: "1rem" }}>
                  Ceremony and reception times are coming soon. We&apos;ll post the full schedule here once it&apos;s set.
                </p>
              </div>

              {/* Add to calendar */}
              <div className="mt-auto flex flex-wrap gap-3">
                <a href={GOOGLE_CAL} target="_blank" rel="noopener noreferrer" className="cal-btn">
                  <CalendarPlus className="w-3.5 h-3.5" /> Google Calendar
                </a>
                <a href="/zamirah-adriel-wedding.ics" download className="cal-btn">
                  <CalendarPlus className="w-3.5 h-3.5" /> Apple / Outlook
                </a>
              </div>
            </div>

            <div className="relative min-h-[320px] md:min-h-full overflow-hidden">
              <Image
                src="/hero/details-night.jpg"
                alt="Zamirah and Adriel at night under the columns"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
              <div className="absolute inset-3 pointer-events-none" style={{ border: "1px solid rgba(233,207,134,0.45)" }} />
            </div>
          </div>
          <style>{`
            .cal-btn {
              display: inline-flex; align-items: center; gap: 0.55rem;
              font-family: var(--font-sans); font-size: 0.66rem; letter-spacing: 0.26em; text-transform: uppercase;
              padding: 0.85rem 1.4rem; border: 1px solid var(--accent); color: var(--accent);
              transition: background 0.3s, color 0.3s;
            }
            .cal-btn:hover { background: var(--accent); color: var(--beige); }
          `}</style>
        </RevealBlock>

        {/* Dress Code */}
        <RevealBlock delay={300}>
          <div
            className="text-center py-14 px-6 md:px-12"
            style={{ border: "1px solid var(--border)", background: "var(--card)" }}
          >
            <div
              className="inline-flex items-center justify-center w-10 h-10 mb-6"
              style={{ border: "1px solid var(--accent)" }}
            >
              <Shirt className="w-4 h-4" style={{ color: "var(--accent)" }} />
            </div>
            <p
              className="font-sans mb-3"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              Dress Code
            </p>
            <h3 className="font-serif text-foreground text-3xl md:text-4xl mb-4">
              Formal Attire
            </h3>
            <p className="body-copy max-w-xl mx-auto mb-3">
              Long dresses and suits. No need for a tuxedo or ball gown, but please dress up.
            </p>
            <p className="body-copy max-w-xl mx-auto">
              Suggested palette: BLACK! That&apos;s it! Please avoid any color.
            </p>
            <AttireInspo />
          </div>
        </RevealBlock>

        {/* Bottom ornament */}
        <RevealBlock className="mt-16">
          <SectionOrnament flip />
        </RevealBlock>
      </div>
    </section>
  )
}
