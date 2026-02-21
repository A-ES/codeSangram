'use client'

import Hero from '@/components/hero'
import WomenFounders from '@/components/women-founders'
import Features from '@/components/features'
import HowItWorks from '@/components/how-it-works'
import SDGGoals from '@/components/sdg-goals'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-background w-full">
      <Hero />
      <WomenFounders />
      <Features />
      <HowItWorks />
      <SDGGoals />
      <CTA />
      <Footer />
    </main>
  )
}
