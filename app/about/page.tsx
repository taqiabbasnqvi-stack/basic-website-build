import type { Metadata } from 'next'
import { Heart, Lightbulb, Users } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { FeatureCard } from '@/components/feature-card'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn who we are and how we work.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About us"
        description="We are a small team that believes good websites are simple, fast, and built around people."
      />

      <Section eyebrow="Our story" title="Small team, focused work">
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          <p>
            Write your story here. Explain why you started, what you care
            about, and what makes your approach different.
          </p>
          <p>
            This page is built from the Section and FeatureCard components, so
            you can add, remove, or reorder blocks freely.
          </p>
        </div>
      </Section>

      <Section eyebrow="Values" title="How we work" className="pt-0">
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={Lightbulb}
            title="Clarity first"
            description="If it is not clear, it is not finished. We cut what does not help."
          />
          <FeatureCard
            icon={Users}
            title="Collaborative"
            description="You are involved at every step, with honest updates along the way."
          />
          <FeatureCard
            icon={Heart}
            title="Built to last"
            description="Simple code and tidy structure so the site is easy to maintain."
          />
        </div>
      </Section>

      <CtaBanner
        title="Want to work together?"
        description="We would love to hear about your project."
        label="Contact us"
        href="/contact"
      />
    </>
  )
}
