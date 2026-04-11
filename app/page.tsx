'use client'

import { useState } from 'react'
import { Preloader } from '@/components/framed/preloader'
import { CustomCursor } from '@/components/framed/custom-cursor'
import { SmoothScroll } from '@/components/framed/smooth-scroll'
import { Navigation } from '@/components/framed/navigation'
import { Hero } from '@/components/framed/hero'
import { StatsBar } from '@/components/framed/stats-bar'
import { Ticker } from '@/components/framed/ticker'
import { HookStatement } from '@/components/framed/hook-statement'
import { VideoShowcase } from '@/components/framed/video-showcase'
import { SocialProof } from '@/components/framed/social-proof'
import { Services } from '@/components/framed/services'
import { Process } from '@/components/framed/process'
import { QuoteBand } from '@/components/framed/quote-band'
import { CTA } from '@/components/framed/cta'
import { Footer } from '@/components/framed/footer'
import { StickyCTA } from '@/components/framed/sticky-cta'

export default function HomePage() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <CustomCursor />
      <SmoothScroll />
      
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.3s' }}>
        <Navigation />
        
        <main>
          <Hero />
          <StatsBar />
          <Ticker />
          <HookStatement />
          <VideoShowcase />
          <SocialProof />
          <Services />
          <Process />
          <QuoteBand />
          <CTA />
        </main>
        
        <Footer />
        <StickyCTA />
      </div>
    </>
  )
}
