'use client'

import StemHero from '@/components/StemHero'
import StemStatistics from '@/components/StemStatistics'
import StemPrograms from '@/components/StemPrograms'
import StemAwards from '@/components/StemAwards'
import StemFees from '@/components/StemFees'
import StemPartners from '@/components/StemPartners'
import StemCTA from '@/components/StemCTA'
import StemSponsors from '@/components/StemSponsors'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <StemHero />
      {/* <StemStatistics /> */}
      <StemPrograms />
      <StemAwards />
      <StemFees />
      <StemPartners />
      {/* <StemSponsors /> */}
      <StemCTA />
    </main>
  )
}