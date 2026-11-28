import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap'
});

const jost = Jost({ 
  subsets: ["latin"],
  weight: ['200', '300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zamiandadriel.com'),
  title: 'Zamirah & Adriel | Our Wedding',
  description: 'Join us in celebrating our love. Zamirah & Adriel are getting married on July 2, 2027.',
  openGraph: {
    type: 'website',
    url: 'https://zamiandadriel.com',
    siteName: 'Zamirah & Adriel',
    title: 'Zamirah & Adriel · July 2, 2027',
    description: "You're invited — join us in Miami as we say I do.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'An ivory envelope sealed with a gold Z&A wax seal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zamirah & Adriel · July 2, 2027',
    description: "You're invited — join us in Miami as we say I do.",
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  // The site is already dark-themed — stop Dark Reader from recoloring it
  // (it rewrites the SVG/inline styles, which also breaks React hydration).
  other: {
    'darkreader-lock': 'true',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${jost.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
