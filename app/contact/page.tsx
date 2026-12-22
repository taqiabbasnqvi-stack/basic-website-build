import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { ContactForm } from '@/components/contact-form'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch to start a project.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Tell us a little about your project and we will get back to you."
      />
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_18rem]">
          <ContactForm />
          <aside className="h-fit rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Mail className="size-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-lg font-semibold">Email us</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer email? Write to{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </aside>
        </div>
      </Section>
    </>
  )
}
