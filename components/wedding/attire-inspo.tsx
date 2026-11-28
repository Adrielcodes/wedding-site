// Attire inspiration — simple line-art looks for "Formal Attire, all black".
// To swap in real photos later, give an item an `image` path in /public and
// render <Image> instead of the SVG.

const STROKE = "var(--accent)"
const FILL = "#16201a"

type Look = { name: string; note: string; art: React.ReactNode }

function Figure({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 100 220" className="w-full h-auto" aria-hidden="true">
      <g fill={FILL} stroke={STROKE} strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
        {children}
      </g>
    </svg>
  )
}

const dresses: Look[] = [
  {
    name: "Slip Maxi",
    note: "Thin straps, floor-length",
    art: (
      <Figure>
        <path d="M40 22 L41 40 M60 22 L59 40" fill="none" />
        <path d="M41 40 L50 52 L59 40 Q63 60 60 78 Q58 90 62 105 L76 206 Q50 213 24 206 L38 105 Q42 90 40 78 Q37 60 41 40 Z" />
      </Figure>
    ),
  },
  {
    name: "One-Shoulder Column",
    note: "Clean, straight, long",
    art: (
      <Figure>
        <path d="M37 40 L62 22 Q65 31 62 42 Q60 62 61 80 Q58 92 60 105 L66 208 Q50 212 34 208 L40 105 Q42 92 39 80 Q40 62 37 40 Z" />
      </Figure>
    ),
  },
  {
    name: "Long-Sleeve Gown",
    note: "Fitted top, full skirt",
    art: (
      <Figure>
        <path d="M38 30 Q50 37 62 30 L67 33 L79 100 L73 102 L62 52 Q61 70 60 82 L80 208 Q50 214 20 208 L40 82 Q39 70 38 52 L27 102 L21 100 L33 33 Z" />
      </Figure>
    ),
  },
  {
    name: "Strapless Mermaid",
    note: "Fitted, flares at the hem",
    art: (
      <Figure>
        <path d="M38 42 Q50 37 62 42 Q63 62 60 80 Q58 100 60 150 Q66 176 79 208 Q50 214 21 208 Q34 176 40 150 Q42 100 40 80 Q37 62 38 42 Z" />
      </Figure>
    ),
  },
]

function Suit({ shirt, neck }: { shirt: string; neck: "tie" | "bow" | "none" }) {
  return (
    <Figure>
      {/* trousers */}
      <path d="M35 116 L65 116 L64 210 L53 210 L50 136 L47 210 L36 210 Z" />
      {/* jacket + sleeves */}
      <path d="M30 32 L42 26 L58 26 L70 32 L76 110 L68 112 L66 72 L66 120 L34 120 L34 72 L32 112 L24 110 Z" />
      {/* shirt */}
      <path d="M42 26 L50 54 L58 26 Z" fill={shirt} />
      {/* lapels */}
      <path d="M42 26 L45 48 L50 56 M58 26 L55 48 L50 56" fill="none" />
      {neck === "tie" && <path d="M48.6 30 L51.4 30 L52.8 48 L50 53 L47.2 48 Z" />}
      {neck === "bow" && <path d="M44 30 L50 32 L56 30 L56 35 L50 33 L44 35 Z" />}
      <circle cx="50" cy="80" r="1.3" />
      <circle cx="50" cy="92" r="1.3" />
    </Figure>
  )
}

const suits: Look[] = [
  { name: "Black Suit & Tie", note: "The classic", art: <Suit shirt="#e9e2d4" neck="tie" /> },
  { name: "All-Black Suit", note: "Black shirt, black tie", art: <Suit shirt={FILL} neck="tie" /> },
  { name: "Tuxedo", note: "Welcome, not required", art: <Suit shirt="#e9e2d4" neck="bow" /> },
]

function LookGrid({ title, looks, cols }: { title: string; looks: Look[]; cols: string }) {
  return (
    <div>
      <p
        className="font-sans mb-6 text-center"
        style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "var(--muted-foreground)" }}
      >
        {title}
      </p>
      <div className={`grid grid-cols-2 ${cols} gap-4 md:gap-6`}>
        {looks.map((look) => (
          <figure
            key={look.name}
            className="flex flex-col items-center px-4 pt-6 pb-5"
            style={{ border: "1px solid var(--border)", background: "rgba(255,252,244,0.45)" }}
          >
            <div className="w-full max-w-[110px] mb-4">{look.art}</div>
            <figcaption className="text-center">
              <span className="block font-serif text-foreground text-xl leading-tight">{look.name}</span>
              <span className="block font-sans text-muted-foreground mt-1" style={{ fontSize: "0.85rem" }}>
                {look.note}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function AttireInspo() {
  return (
    <div className="mt-12 text-left">
      <div className="flex items-center gap-4 mb-10">
        <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
        <p className="font-serif italic text-muted-foreground text-xl">Some inspiration</p>
        <span className="flex-1 h-px" style={{ background: "var(--border)" }} />
      </div>

      <div className="space-y-12">
        <LookGrid title="Long Dresses" looks={dresses} cols="md:grid-cols-4" />
        <LookGrid title="Suits" looks={suits} cols="md:grid-cols-3 max-w-3xl mx-auto" />
      </div>

      <p className="body-copy text-center mt-10 max-w-xl mx-auto" style={{ fontSize: "0.95rem" }}>
        Please skip short or cocktail-length dresses, colors and patterns, jeans, and sneakers.
      </p>
    </div>
  )
}
