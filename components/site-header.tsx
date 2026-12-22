'use client'

import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { SwipeMaskNav } from '@/components/ui/SwipeMaskNav'

const NAV_LINKS = siteConfig.nav.map((item) => ({
  name: item.label,
  href: item.href,
}))

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-5xl grid-cols-[1fr_auto_1fr] items-center px-6">
        <Link
          href="/"
          className="justify-self-start font-heading text-lg font-semibold tracking-tight"
        >
          {siteConfig.name}
        </Link>
        <SwipeMaskNav items={NAV_LINKS} />
        <div aria-hidden="true" />
      </div>
    </header>
  )
}
