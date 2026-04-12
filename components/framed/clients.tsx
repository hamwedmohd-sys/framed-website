'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Placeholder client logos for KSA
const ksaClients = [
  { name: 'Tawuniya' },
  { name: 'SCCC by STC' },
  { name: 'Lucaland' },
  { name: 'Dallah Hospitals' },
  { name: 'Dr Paws' },
  { name: 'Elite Vet' },
  { name: 'STC Esports' },
  { name: 'Client Logo' },
]

// Placeholder client logos for UAE
const uaeClients = [
  { name: 'Apex Gym' },
  { name: 'Client Logo' },
  { name: 'Client Logo' },
  { name: 'Client Logo' },
]

function LogoPlaceholder({ name }: { name: string }) {
  return (
    <div 
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 12,
        padding: '32px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 100,
        transition: 'background 0.2s, border-color 0.2s'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
      }}
    >
      <span 
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontSize: 14,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.5)',
          textAlign: 'center',
          letterSpacing: '0.5px'
        }}
      >
        {name}
      </span>
    </div>
  )
}

export function Clients() {
  const sectionRef = useRef<HTMLElement>(null)
  const ksaRef = useRef<HTMLDivElement>(null)
  const uaeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate KSA section
      gsap.from(ksaRef.current?.querySelectorAll('.logo-item') || [], {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ksaRef.current,
          start: 'top 80%'
        }
      })

      // Animate UAE section
      gsap.from(uaeRef.current?.querySelectorAll('.logo-item') || [], {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.08,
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

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16
          }}
          className="max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-3"
        >
          {ksaClients.map((client, i) => (
            <div key={`ksa-${i}`} className="logo-item">
              <LogoPlaceholder name={client.name} />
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

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16
          }}
          className="max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-3"
        >
          {uaeClients.map((client, i) => (
            <div key={`uae-${i}`} className="logo-item">
              <LogoPlaceholder name={client.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
