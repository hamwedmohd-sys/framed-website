'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

// KSA client logos
const ksaLogos = [
  { src: '/images/clients/ksa-tawuniya.png', alt: 'Tawuniya Insurance' },
  { src: '/images/clients/ksa-dallah.png', alt: 'Dallah Hospitals' },
  { src: '/images/clients/ksa-stc-esports.png', alt: 'STC Esports World Cup' },
  { src: '/images/clients/ksa-cloud.png', alt: 'Alibaba Cloud SCCC & SCCC by STC' },
  { src: '/images/clients/ksa-entertainment.png', alt: 'Riyadh Season, LucaLand, Luca Park' },
  { src: '/images/clients/ksa-elitevet.png', alt: 'Elite Vet' },
]

export function Clients() {
  const sectionRef = useRef<HTMLElement>(null)
  const ksaRef = useRef<HTMLDivElement>(null)
  const uaeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate KSA section
      gsap.from(ksaRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ksaRef.current,
          start: 'top 80%'
        }
      })

      // Animate UAE section
      gsap.from(uaeRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: uaeRef.current,
          start: 'top 80%'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="clients"
      ref={sectionRef}
      style={{ 
        background: '#080808', 
        padding: '110px 60px', 
        borderTop: '1px solid rgba(255,255,255,0.05)' 
      }}
      className="max-md:px-5 max-md:py-12"
    >
      {/* Section header */}
      <div style={{ marginBottom: 80 }} className="max-md:mb-12">
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 14, 
            marginBottom: 20 
          }}
        >
          <div style={{ width: 32, height: 1, background: '#ed3428' }} />
          <span 
            style={{ 
              fontSize: 11, 
              letterSpacing: '2.5px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.35)' 
            }}
          >
            Who We Work With
          </span>
        </div>
        <h2 
          style={{ 
            fontFamily: 'var(--font-syne), Syne, sans-serif', 
            fontSize: 'clamp(40px, 6vw, 72px)', 
            fontWeight: 800, 
            color: '#fff', 
            letterSpacing: '-2px',
            lineHeight: 1.1
          }}
        >
          Our <em style={{ color: '#ed3428', fontStyle: 'italic' }}>Clients</em>
        </h2>
      </div>

      {/* KSA Clients */}
      <div ref={ksaRef} style={{ marginBottom: 80 }} className="max-md:mb-12">
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 32
          }}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, #006c35 0%, #006c35 100%)',
              padding: '6px 16px',
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#fff'
            }}
          >
            KSA
          </div>
          <h3 
            style={{
              fontFamily: 'var(--font-syne), Syne, sans-serif',
              fontSize: 24,
              fontWeight: 700,
              color: '#fff'
            }}
            className="max-md:text-xl"
          >
            Saudi Arabia Clients
          </h3>
        </div>

        {/* KSA Logo Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20
          }}
          className="max-md:grid-cols-1 max-md:gap-4"
        >
          {ksaLogos.map((logo, i) => (
            <div
              key={i}
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 120
              }}
              className="max-md:p-4 max-md:min-h-[80px]"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={400}
                height={150}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: 100,
                  objectFit: 'contain'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* UAE Clients */}
      <div ref={uaeRef}>
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 32
          }}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, #ed3428 0%, #c41e1e 100%)',
              padding: '6px 16px',
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#fff'
            }}
          >
            UAE
          </div>
          <h3 
            style={{
              fontFamily: 'var(--font-syne), Syne, sans-serif',
              fontSize: 24,
              fontWeight: 700,
              color: '#fff'
            }}
            className="max-md:text-xl"
          >
            United Arab Emirates Clients
          </h3>
        </div>

        {/* UAE Logos - Two images stacked, with invert filter for dark theme */}
        <div 
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24
          }}
        >
          {/* Main UAE logos grid */}
          <div 
            style={{
              borderRadius: 16,
              padding: '40px',
              display: 'flex',
              justifyContent: 'center'
            }}
            className="max-md:p-5 max-md:rounded-xl"
          >
            <Image
              src="/images/ksa-clients-logos.png"
              alt="UAE Clients - Challenger Metal Work, City Doctor, Grazie, Luca Park, Manasaty Hub, Green Lines, 2U Juice, IRMA Fitness, Revive, Lamir Kitchen, Local Burger, Riyadh Season, Swift, and more"
              width={1100}
              height={800}
              style={{
                width: '100%',
                height: 'auto',
                maxWidth: 1100,
                objectFit: 'contain',
                filter: 'invert(1)'
              }}
            />
          </div>

          {/* Secondary UAE logos */}
          <div 
            style={{
              borderRadius: 16,
              padding: '40px',
              display: 'flex',
              justifyContent: 'center'
            }}
            className="max-md:p-5 max-md:rounded-xl"
          >
            <Image
              src="/images/uae-clients-logos.png"
              alt="UAE Clients - Laba Eatery, Al Naeem Spa, Al Ameer Butchery, Luca Park, Sand Wave, Ayla Hotels, LucaLand"
              width={1100}
              height={400}
              style={{
                width: '100%',
                height: 'auto',
                maxWidth: 1100,
                objectFit: 'contain',
                filter: 'invert(1)'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
