import Link from 'next/link'
import { Compass, Gauge, PenTool } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Section } from '@/components/section'
import { FeatureCard } from '@/components/feature-card'
import { CtaBanner } from '@/components/cta-banner'
import { siteConfig } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      <div
        className="mx-auto max-w-5xl px-6 pt-20 pb-12 sm:pt-28"
        style={{
          backgroundColor: 'transparent',
          backgroundImage:
            'linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, #ffffff 100%)',
        }}
      >
        <p className="mb-4 text-sm font-medium text-primary">
          {siteConfig.name}
        </p>
        <h1 className="max-w-3xl font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
          {siteConfig.tagline}.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className={cn(buttonVariants(), 'h-11 px-5 text-base')}
          >
            Start a project
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 px-5 text-base',
            )}
          >
            About us
          </Link>
        </div>
      </div>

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
    </>
  )
}
