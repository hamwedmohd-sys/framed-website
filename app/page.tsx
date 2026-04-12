'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Navigation } from '@/components/framed/navigation'
import { Hero } from '@/components/framed/hero'
import { StatsBar } from '@/components/framed/stats-bar'
import { Ticker } from '@/components/framed/ticker'
import { HookStatement } from '@/components/framed/hook-statement'
import { VideoShowcase } from '@/components/framed/video-showcase'
import { SocialProof } from '@/components/framed/social-proof'
import { Clients } from '@/components/framed/clients'
import { Services } from '@/components/framed/services'
import { Process } from '@/components/framed/process'
import { QuoteBand } from '@/components/framed/quote-band'
import { CTA } from '@/components/framed/cta'
import { Footer } from '@/components/framed/footer'
import { StickyCTA } from '@/components/framed/sticky-cta'

// Lazy load heavy components with ssr: false to prevent hydration issues
const CustomCursor = dynamic(() => import('@/components/framed/custom-cursor').then(m => ({ default: m.CustomCursor })), { ssr: false })
const Preloader = dynamic(() => import('@/components/framed/preloader').then(m => ({ default: m.Preloader })), { ssr: false })

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [showCursor, setShowCursor] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Only show cursor on desktop devices
    const isDesktop = !window.matchMedia('(hover: none)').matches && window.innerWidth >= 768
    setShowCursor(isDesktop)
  }, [])

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {/* Only render cursor after mount and on desktop */}
      {mounted && showCursor && <CustomCursor />}
      
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.3s' }}>
        <Navigation />
        
        <main>
          <Hero />
          <StatsBar />
          <Ticker />
          <HookStatement />
          <VideoShowcase />
          <SocialProof />
          <Clients />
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
