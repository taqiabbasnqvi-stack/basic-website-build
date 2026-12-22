import { Compass, Gauge, PenTool } from 'lucide-react'
import DarkGradientHero from '@/components/ui/DarkGradientHero'
import { Section } from '@/components/section'
import { FeatureCard } from '@/components/feature-card'
import { CtaBanner } from '@/components/cta-banner'
import { HomePricing } from '@/components/home-pricing'
import { HomePortfolio } from '@/components/home-portfolio'

export default function HomePage() {
  return (
    <>
      <DarkGradientHero />

      <div className="relative z-10">
      <HomePortfolio />
      <HomePricing />
      <Section
        eyebrow="What we do"
        title="Three things, done carefully"
        description="Replace these with your own services. Each card is a reusable FeatureCard component."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={Compass}
            title="Strategy"
            description="We start by understanding your audience and goals so every page has a clear job."
          />
          <FeatureCard
            icon={PenTool}
            title="Design"
            description="Clean, accessible interfaces that feel considered rather than templated."
          />
          <FeatureCard
            icon={Gauge}
            title="Development"
            description="Fast, maintainable sites built on modern tooling that is easy to extend."
          />
        </div>
      </Section>

      <CtaBanner
        title="Have something in mind?"
        description="Tell us what you are building and we will help you shape it."
        label="Get in touch"
        href="/contact"
      />
      </div>
    </>
  )
}
