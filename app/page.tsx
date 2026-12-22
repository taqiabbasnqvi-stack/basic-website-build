import DarkGradientHero from '@/components/ui/DarkGradientHero'
import { HomePricing } from '@/components/home-pricing'
import { HomePortfolio } from '@/components/home-portfolio'
import { HomeServices, HomeCta } from '@/components/home-services'

export default function HomePage() {
  return (
    <>
      <DarkGradientHero />

      <div className="relative -mt-40 overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(76,29,149,0.35),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[900px] bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(0,102,230,0.18),transparent_70%)]"
        />
        <div className="relative pt-40">
          <HomePortfolio />
          <HomePricing />
          <HomeServices />
          <HomeCta />
        </div>
      </div>
    </>
  )
}
