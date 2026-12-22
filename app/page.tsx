import DarkGradientHero from '@/components/ui/DarkGradientHero'
import { HomePricing } from '@/components/home-pricing'
import { HomePortfolio } from '@/components/home-portfolio'

export default function HomePage() {
  return (
    <>
      <DarkGradientHero />

      <div className="relative z-10">
      <HomePortfolio />
      <HomePricing />
      </div>
    </>
  )
}
