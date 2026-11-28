import { Navigation } from "@/components/wedding/navigation"
import { HeroSection } from "@/components/wedding/hero-section"
import { OurStory } from "@/components/wedding/our-story"
import { PhotoGallery } from "@/components/wedding/photo-gallery"
import { EventDetails } from "@/components/wedding/event-details"
import { Location } from "@/components/wedding/location"
import { RSVPForm } from "@/components/wedding/rsvp-form"
import { Footer } from "@/components/wedding/footer"
import { IntroAnimation } from "@/components/wedding/intro-animation"
import { SiteChrome } from "@/components/wedding/site-chrome"
import { MarqueeBand } from "@/components/wedding/marquee-band"
import { CountdownTimer } from "@/components/wedding/countdown-timer"
import { RegistrySection } from "@/components/wedding/registry-section"
import { PhotoBreak } from "@/components/wedding/photo-break"
import { SmoothScroll } from "@/components/wedding/smooth-scroll"

export default function WeddingPage() {
  return (
    <main className="min-h-screen">
      <IntroAnimation />
      <SmoothScroll />
      <SiteChrome />
      {/* The site itself is the letter inside the intro envelope */}
      <div id="letter">
        <Navigation />
        <HeroSection />
        <CountdownTimer />
        <OurStory />
        <PhotoBreak
          src="/hero/break-walking.jpg"
          alt="Zamirah and Adriel walking hand in hand"
          eyebrow="Miami · 07.02.2027"
          line="Hand in hand, from here on."
          position="50% 45%"
        />
        <MarqueeBand />
        <PhotoGallery />
        <EventDetails />
        <Location />
        <RegistrySection />
        <PhotoBreak
          src="/hero/break-running.jpg"
          alt="Zamirah and Adriel running across a terrace"
          eyebrow="Save the date"
          line="We can't wait to celebrate with you."
          position="50% 60%"
          tone="warm"
        />
        <RSVPForm />
        <Footer />
      </div>
    </main>
  )
}
