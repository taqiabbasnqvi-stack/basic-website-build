'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

type NavItem = { name: string; href: string }

export function SwipeMaskNav({
  items,
  className,
}: {
  items: NavItem[]
  className?: string
}) {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-1 rounded-full border border-border bg-card/60 p-1">
        {items.map((item) => {
          const active = pathname === item.href
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="group relative block overflow-hidden rounded-full px-4 py-1.5 text-sm"
              >
                <span
                  className={cn(
                    'relative block transition-colors',
                    active ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.name}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 flex items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0',
                    active ? 'translate-x-0' : '-translate-x-full',
                  )}
                >
                  {item.name}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
