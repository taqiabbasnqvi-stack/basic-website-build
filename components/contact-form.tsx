'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

const fieldClass =
  'w-full rounded-lg border border-input bg-card px-3 py-2 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-xl border border-border bg-accent p-6 text-accent-foreground"
      >
        <h3 className="font-heading text-lg font-semibold">Message received</h3>
        <p className="mt-2 text-sm leading-relaxed">
          Thanks for reaching out. We&apos;ll reply within two business days.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className={fieldClass}
          placeholder="Your name"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
          placeholder="you@example.com"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={fieldClass}
          placeholder="Tell us about your project"
        />
      </div>
      <Button type="submit" className="h-11 self-start px-5 text-base">
        Send message
      </Button>
    </form>
  )
}
