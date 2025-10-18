import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { HowItWorks } from "@/components/how-it-works"
import { StickerGallery } from "@/components/sticker-gallery"
import { Bonuses } from "@/components/bonuses"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { UrgencyBanner } from "@/components/urgency-banner"

export default function Home() {
  return (
    <main className="min-h-screen">
      <UrgencyBanner />
      <Hero />
      <Benefits />
      <HowItWorks />
      <StickerGallery />
      <Bonuses />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}
