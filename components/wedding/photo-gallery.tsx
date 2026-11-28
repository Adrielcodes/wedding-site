"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionOrnament, CornerAccents } from "./section-ornament"

const photos = [
  {
    src: "/handhold2.jpg",
    alt: "Zamirah and Adriel holding hands",
    col: "col-span-2",
    row: "row-span-2",
  },
  {
    src: "/BZ7A8181.jpg",
    alt: "Captured moment",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/BZ7A8183.jpg",
    alt: "Captured moment",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/BZ7A8202.jpg",
    alt: "Captured moment",
    col: "col-span-1",
    row: "row-span-2",
  },
  {
    src: "/IMG_2965.jpg",
    alt: "Captured moment",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/walking.jpg",
    alt: "Zamirah and Adriel walking together",
    col: "col-span-2",
    row: "row-span-1",
  },
  {
    src: "/C93679DD-D674-46D5-91D9-8DD5FF930594.png",
    alt: "Captured moment",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/stairsbothsmiling.jpg",
    alt: "Zamirah and Adriel smiling on the stairs",
    col: "col-span-2",
    row: "row-span-2",
  },
  {
    src: "/engagement/adrielturnzamismile.jpg",
    alt: "Adriel and Zamirah sharing a smile",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/nightzamikissing.jpg",
    alt: "Romantic evening together",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/lookingateachotherorg.jpg",
    alt: "Zamirah and Adriel gazing at each other",
    col: "col-span-1",
    row: "row-span-2",
  },
  {
    src: "/engagement/blackwhitepickup.jpg",
    alt: "Classic black and white moment",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/silly1.jpg",
    alt: "Laughing and being silly together",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/running.jpg",
    alt: "Running together",
    col: "col-span-2",
    row: "row-span-1",
  },
  {
    src: "/engagement/zamikissingdown.jpg",
    alt: "Sweet kiss",
    col: "col-span-1",
    row: "row-span-2",
  },
  {
    src: "/engagement/blackwhitewalking.jpg",
    alt: "Walking together in black and white",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/distancelookingateachother.jpg",
    alt: "Looking at each other",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/silly2.jpg",
    alt: "Fun moment together",
    col: "col-span-2",
    row: "row-span-1",
  },
  {
    src: "/engagement/stairsbothsmilingzoom.jpg",
    alt: "Up close smiles on the stairs",
    col: "col-span-1",
    row: "row-span-1",
  },
  {
    src: "/engagement/blackandwhiteturnsmile.jpg",
    alt: "Turning to smile in black and white",
    col: "col-span-1",
    row: "row-span-1",
  },
]

// Optimised copies live in /public/gallery/{thumb,full}/<name>.jpg
const baseName = (src: string) => src.split("/").pop()!.replace(/\.[^.]+$/, "") + ".jpg"
const thumb = (src: string) => `/gallery/thumb/${baseName(src)}`
const full = (src: string) => `/gallery/full/${baseName(src)}`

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
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`scroll-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function PhotoGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const [dir, setDir] = useState<1 | -1>(1)
  const touchX = useRef<number | null>(null)

  const prev = () => {
    setDir(-1)
    setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
  }
  const next = () => {
    setDir(1)
    setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length))
  }

  // Lock page scroll (and pause smooth scrolling) while the lightbox is open
  useEffect(() => {
    const html = document.documentElement
    if (lightboxIndex === null) return
    html.dataset.scrollLock = "1"
    document.body.style.overflow = "hidden"
    return () => {
      delete html.dataset.scrollLock
      document.body.style.overflow = ""
    }
  }, [lightboxIndex])

  // Preload neighbours so swiping feels instant
  useEffect(() => {
    if (lightboxIndex === null) return
    for (const d of [1, -1]) {
      const img = new window.Image()
      img.src = full(photos[(lightboxIndex + d + photos.length) % photos.length].src)
    }
  }, [lightboxIndex])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null)
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex])

  return (
    <section id="gallery" className="relative py-28 md:py-36 bg-secondary overflow-hidden">
      {/* Corner accents */}
      <CornerAccents size={64} />

      <div className="container mx-auto px-6 md:px-10 max-w-7xl relative z-10">

        {/* Top ornament */}
        <RevealBlock className="mb-14">
          <SectionOrnament />
        </RevealBlock>

        {/* Header */}
        <RevealBlock className="text-center mb-20">
          <p className="luxury-label mb-4">Captured Moments</p>
          <h2 className="font-serif text-foreground leading-none" style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            Our Gallery
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="gold-divider" />
          </div>
        </RevealBlock>

        {/* Editorial masonry grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          style={{ gridAutoRows: "200px", gridAutoFlow: "dense" } as React.CSSProperties}
        >
          {photos.map((photo, index) => (
            <RevealBlock
              key={index}
              delay={index * 80}
              className={`${photo.col} ${photo.row} relative overflow-hidden group cursor-pointer gold-sweep`}
            >
              <button
                onClick={() => setLightboxIndex(index)}
                className="absolute inset-0 w-full h-full"
                aria-label={`View: ${photo.alt}`}
              >
                <Image
                  src={thumb(photo.src)}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ boxShadow: "inset 0 0 0 2px rgba(201,168,76,0.5)" }}
                />
              </button>
            </RevealBlock>
          ))}
        </div>

        {/* Bottom ornament */}
        <RevealBlock className="mt-16">
          <SectionOrnament flip />
        </RevealBlock>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            touchX.current = null
            if (Math.abs(dx) > 45) {
              if (dx < 0) next()
              else prev()
            }
          }}
        >
          <button className="lb-btn lb-close" onClick={() => setLightboxIndex(null)} aria-label="Close">
            <X className="w-5 h-5" />
          </button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous photo">
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure className="lb-stage" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={lightboxIndex}
              src={full(photos[lightboxIndex].src)}
              alt={photos[lightboxIndex].alt}
              className="lb-img"
              style={{ "--from": `${dir * 28}px` } as React.CSSProperties}
            />
          </figure>

          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next photo">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="lb-meta" onClick={(e) => e.stopPropagation()}>
            <span className="lb-rule" />
            <span>{String(lightboxIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
            <span className="lb-rule" />
          </div>

          <style>{`
            .lb {
              position: fixed; inset: 0; z-index: 9500;
              display: flex; align-items: center; justify-content: center;
              background: radial-gradient(ellipse at center, rgba(16,36,26,0.94) 0%, rgba(6,14,10,0.98) 100%);
              backdrop-filter: blur(6px);
              animation: lbIn 0.45s cubic-bezier(0.16,1,0.3,1) both;
            }
            @keyframes lbIn { from { opacity: 0; } to { opacity: 1; } }
            .lb-stage {
              position: relative; margin: 0;
              width: min(88vw, 1200px); height: min(80vh, 820px);
              display: flex; align-items: center; justify-content: center;
            }
            .lb-img {
              max-width: 100%; max-height: 100%; object-fit: contain;
              box-shadow: 0 30px 80px rgba(0,0,0,0.5);
              outline: 1px solid rgba(201,168,76,0.35); outline-offset: 10px;
              animation: lbImg 0.55s cubic-bezier(0.16,1,0.3,1) both;
            }
            @keyframes lbImg {
              from { opacity: 0; transform: translateX(var(--from)) scale(0.985); }
              to   { opacity: 1; transform: none; }
            }
            .lb-btn {
              position: absolute; z-index: 2;
              display: inline-flex; align-items: center; justify-content: center;
              width: 48px; height: 48px; border-radius: 50%;
              color: rgba(245,237,224,0.75); border: 1px solid rgba(201,168,76,0.35);
              background: rgba(10,22,16,0.4);
              transition: color 0.25s, border-color 0.25s, background 0.25s;
            }
            .lb-btn:hover { color: #f5ede0; border-color: var(--gold); background: rgba(201,168,76,0.12); }
            .lb-close { top: 1.25rem; right: 1.25rem; }
            .lb-prev { left: clamp(0.5rem, 2.5vw, 2rem); }
            .lb-next { right: clamp(0.5rem, 2.5vw, 2rem); }
            @media (max-width: 640px) { .lb-prev, .lb-next { top: auto; bottom: 1.25rem; } .lb-meta { bottom: 2.1rem !important; } }
            .lb-meta {
              position: absolute; bottom: 1.6rem; left: 50%; transform: translateX(-50%);
              display: flex; align-items: center; gap: 0.9rem;
              font-family: var(--font-sans); font-size: 0.68rem; letter-spacing: 0.35em;
              color: rgba(233,207,134,0.85);
            }
            .lb-rule { width: 28px; height: 1px; background: rgba(201,168,76,0.45); }
          `}</style>
        </div>
      )}
    </section>
  )
}
