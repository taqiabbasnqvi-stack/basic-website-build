import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Outfit, Raleway, Space_Grotesk } from 'next/font/google'
import { CurtainFooter } from '@/components/ui/curtain-footer'
import { siteConfig } from '@/lib/site'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})
const raleway = Raleway({ subsets: ['latin'], variable: '--font-raleway-var' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit-var' })

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${raleway.variable} ${outfit.variable} dark bg-background`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <main className="flex-1">{children}</main>
        <CurtainFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
