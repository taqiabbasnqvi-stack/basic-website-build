'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/lib/site'
import { buttonVariants } from '@/components/ui/button'

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-heading text-lg font-semibold tracking-tight"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground',
                  active
                    ? 'bg-accent font-medium text-accent-foreground'
                    : 'text-muted-foreground',
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: 'sm' }),
              'ml-2 hidden h-8 px-3 sm:inline-flex',
            )}
          >
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  )
}
