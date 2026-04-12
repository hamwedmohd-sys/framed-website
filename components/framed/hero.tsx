'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { clients } from '@/lib/clients'
import { VideoCard } from './video-card'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heroTl = gsap.timeline({ delay: 2 })
    
    heroTl
      .from('.hero-kicker', { opacity: 0, y: 20, duration: 0.8 })
      .from('.hero-line', { 
        opacity: 0, 
        y: 60, 
        clipPath: 'inset(100% 0 0 0)', 
        duration: 0.9, 
        stagger: 0.15, 
        ease: 'power3.out' 
      }, '-=0.4')
      .from('.hero-sub', { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
      .from('.hero-btns', { opacity: 0, y: 20, scale: 0.95, duration: 0.6 }, '-=0.3')
      .from('.hero-proof', { opacity: 0, duration: 0.5 }, '-=0.2')
  }, [])

  return (
    <section 
      ref={sectionRef}
      style={{
        height: '100svh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        paddingTop: 72
      }}
      className="max-md:grid-cols-1 max-md:h-auto max-md:min-h-[100svh] max-md:pt-20"
    >
      {/* Left side - text */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          paddingLeft: 60,
          paddingRight: 40
        }}
        className="max-md:px-5 max-md:py-10"
      >
        {/* Kicker */}
        <div 
          className="hero-kicker"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12, 
            fontSize: 10, 
            letterSpacing: '3.5px', 
            textTransform: 'uppercase', 
            color: 'rgba(255,255,255,0.35)', 
            marginBottom: 24 
          }}
        >
          <div style={{ width: 28, height: 1, background: '#ed3428' }} />
          KSA · UAE · 100% Organic
        </div>

        {/* H1 */}
        <h1 
          style={{
            fontFamily: 'var(--font-syne), Syne, sans-serif',
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: '-2px',
            color: '#fff',
            marginBottom: 20
          }}
          className="text-[clamp(42px,12vw,110px)] max-md:text-[clamp(32px,9vw,48px)] max-md:leading-[1] max-md:tracking-[-1px]"
        >
          <span className="hero-line" style={{ display: 'block' }}>WE ARE</span>
          <span className="hero-line" style={{ display: 'block' }}>THE</span>
          <span className="hero-line" style={{ display: 'block', color: '#ed3428' }}>CONTENT.</span>
        </h1>

        {/* Sub */}
        <p 
          className="hero-sub max-md:text-[14px] max-md:mb-8"
          style={{ 
            fontSize: 16, 
            fontWeight: 300, 
            color: 'rgba(255,255,255,0.45)', 
            lineHeight: 1.75, 
            maxWidth: 440, 
            marginBottom: 36 
          }}
        >
          No paid ads. No influencers. Just content that earns attention — and AI that converts your audience into real business leads.
        </p>

        {/* CTAs */}
        <div 
          className="hero-btns max-md:flex-col max-md:gap-3"
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
        >
          <a 
            href="#contact" 
            className="magnetic-btn max-md:w-full max-md:text-center max-md:py-4"
            style={{
              background: '#ed3428',
              color: '#fff',
              padding: '16px 38px',
              borderRadius: 3,
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1.5px solid #ed3428',
              transition: 'transform 0.2s'
            }}
          >
            Book a Call
          </a>
          <a 
            href="#work"
            className="max-md:w-full max-md:text-center max-md:py-4"
            style={{
              background: 'transparent',
              color: 'rgba(255,255,255,0.6)',
              padding: '16px 38px',
              borderRadius: 3,
              fontSize: 12,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1.5px solid rgba(255,255,255,0.16)',
              transition: 'border-color 0.2s, color 0.2s'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.9)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.16)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
            }}
          >
            See Results
          </a>
        </div>

        {/* Proof */}
        <div 
          className="hero-proof max-md:mt-6"
          style={{ 
            marginTop: 32, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 10, 
            fontSize: 10, 
            color: 'rgba(255,255,255,0.2)', 
            letterSpacing: '2.5px', 
            textTransform: 'uppercase' 
          }}
        >
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#ed3428', flexShrink: 0 }} />
          <span className="max-md:text-[9px]">No paid ads · No influencers · 1B+ organic views</span>
        </div>

      </div>

      {/* Right side - video columns (shows on md and up) */}
      <div 
        style={{ 
          position: 'relative', 
          overflow: 'hidden',
          height: '100%'
        }}
        className="max-md:hidden"
      >
        {/* Dark overlay — left fade + top/bottom fade */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            background: `
              linear-gradient(to right, #080808 0%, transparent 15%),
              linear-gradient(to top, #080808 0%, transparent 15%),
              linear-gradient(to bottom, #080808 0%, transparent 10%)
            `,
            pointerEvents: 'none'
          }} 
        />

        {/* Two columns - positioned to reach right edge */}
        <div style={{ 
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          display: 'flex', 
          gap: 16,
          paddingRight: 30
        }}>
          {/* Column 1 — speed 25s */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 16, 
              animation: 'scrollUp 25s linear infinite'
            }}
          >
            {[clients[0], clients[1], clients[2], clients[3], clients[0], clients[1], clients[2], clients[3]].map((c, i) => (
              <VideoCard key={`col1-${i}`} {...c} small />
            ))}
          </div>

          {/* Column 2 — speed 20s, offset */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 16, 
              animation: 'scrollUp 20s linear infinite',
              marginTop: -100
            }}
          >
            {[clients[4], clients[5], clients[6], clients[7], clients[4], clients[5], clients[6], clients[7]].map((c, i) => (
              <VideoCard key={`col2-${i}`} {...c} small />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
