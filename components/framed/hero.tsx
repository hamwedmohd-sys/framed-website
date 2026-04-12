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
        minHeight: '100svh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        paddingTop: 72
      }}
      className="max-md:grid-cols-1 max-md:min-h-[auto]"
    >
      {/* Left side - text */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          padding: '80px 60px' 
        }}
        className="max-md:px-5 max-md:py-10 max-md:pt-6"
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
            lineHeight: 0.92,
            letterSpacing: '-3px',
            color: '#fff',
            marginBottom: 20
          }}
          className="text-[clamp(42px,12vw,110px)] max-md:text-[clamp(38px,11vw,60px)] max-md:leading-[0.95] max-md:tracking-[-2px]"
        >
          <span className="hero-line" style={{ display: 'block' }}>WE ARE</span>
          <span className="hero-line" style={{ display: 'block' }}>
            THE <span style={{ color: '#ed3428' }}>CONTENT.</span>
          </span>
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

        {/* Mobile video row - horizontal scroll (only on mobile, inside left column) */}
        <div 
          className="md:hidden overflow-x-auto mt-8"
          style={{
            display: 'flex',
            gap: 12,
            marginLeft: -20,
            marginRight: -20,
            paddingLeft: 20,
            paddingRight: 20,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {clients.slice(0, 5).map((c, i) => (
            <div key={`mobile-${i}`} style={{ flexShrink: 0, width: 120 }}>
              <VideoCard {...c} small />
            </div>
          ))}
        </div>
      </div>

      {/* Right side - video columns (shows on md and up) */}
      <div 
        style={{ 
          position: 'relative', 
          overflow: 'hidden',
          minHeight: 600
        }}
        className="max-md:hidden"
      >
        {/* Dark overlay — left fade + bottom fade */}
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            background: `
              linear-gradient(to right, #080808 0%, rgba(8,8,8,0.15) 35%, rgba(8,8,8,0.15) 65%, #080808 100%),
              linear-gradient(to top, #080808 0%, transparent 30%)
            `,
            pointerEvents: 'none'
          }} 
        />

        {/* Three columns */}
        <div style={{ display: 'flex', gap: 10, padding: 10, height: '100%' }}>
          {/* Column 1 — speed 22s */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 10, 
              animation: 'scrollUp 22s linear infinite',
              flexShrink: 0
            }}
          >
            {[clients[0], clients[1], clients[2], clients[0], clients[1], clients[2]].map((c, i) => (
              <VideoCard key={`col1-${i}`} {...c} small />
            ))}
          </div>

          {/* Column 2 — speed 17s, margin-top -60px */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 10, 
              animation: 'scrollUp 17s linear infinite',
              marginTop: -60,
              flexShrink: 0
            }}
          >
            {[clients[3], clients[4], clients[5], clients[3], clients[4], clients[5]].map((c, i) => (
              <VideoCard key={`col2-${i}`} {...c} small />
            ))}
          </div>

          {/* Column 3 — speed 20s */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 10, 
              animation: 'scrollUp 20s linear infinite',
              flexShrink: 0
            }}
          >
            {[clients[6], clients[7], clients[0], clients[6], clients[7], clients[0]].map((c, i) => (
              <VideoCard key={`col3-${i}`} {...c} small />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
