import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const exploreLinks = [
  { label: 'Portfolio', href: '/#work' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const heightClass = 'h-[clamp(520px,85svh,720px)]'

/**
 * Curtain-reveal footer. The wrapper clips a fixed-position inner layer, so the
 * footer stays pinned to the bottom of the viewport and is uncovered as the page
 * scrolls. The layer is transparent, which lets the fixed hero light show
 * through and keeps the page seamless.
 */
export function CurtainFooter() {
  return (
    <footer
      className={`relative z-10 ${heightClass}`}
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <div className={`fixed bottom-0 w-full ${heightClass}`}>
        <div className="relative flex h-full flex-col justify-between overflow-hidden px-6 py-10 text-white md:px-16 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
          />

          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8">
            <div className="flex flex-col items-start gap-5">
              <span className="rounded-full border border-white/10 bg-black/30 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
                Have something in mind?
              </span>
              <h2 className="text-balance text-4xl font-bold leading-[0.95] tracking-tighter md:text-7xl">
                <span className="block bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                  LET&apos;S BUILD
                </span>
                <span className="block bg-gradient-to-r from-cyan-300 via-purple-300 to-white/50 bg-clip-text text-transparent">
                  YOUR SITE.
                </span>
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-white/50 md:text-base">
                See your website before you pay. Tell us about your business and
                we will have a preview ready for you.
              </p>
              <Link
                href="/contact"
                className="group relative overflow-hidden rounded-full bg-white px-8 py-3 font-semibold text-black"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-[#3b30bc] transition-transform duration-300 ease-out group-hover:translate-y-0"
                />
                <span className="font-outfit relative z-10 transition-colors duration-300 group-hover:text-white">
                  Get A Free Preview
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 md:grid-cols-4 md:gap-8">
              {exploreLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between text-base text-white/60 transition-colors hover:text-cyan-300 md:text-xl"
                >
                  {item.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 opacity-0 transition-opacity group-hover:opacity-100 md:size-5"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 pt-6 font-mono text-[10px] uppercase tracking-widest text-white/30 sm:flex-row sm:items-center sm:justify-between">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition-colors hover:text-cyan-300"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
