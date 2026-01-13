import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { SolutionSection } from "@/components/sections/solution-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { OfferSection } from "@/components/sections/offer-section"
import { OrderBumpsSection } from "@/components/sections/order-bumps-section"
import { GuaranteeSection } from "@/components/sections/guarantee-section"
import { FaqSection } from "@/components/sections/faq-section"
import { UrgencySection } from "@/components/sections/urgency-section"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <TestimonialsSection />
      <OfferSection />
      <OrderBumpsSection />
      <GuaranteeSection />
      <FaqSection />
      <UrgencySection />
      <Footer />
    </main>
  )
}
