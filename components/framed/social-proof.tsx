'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { clientNames } from '@/lib/clients'

const counters = [
  { num: '1,000,000,000', suffix: '+', label: 'Organic Views', end: 1000000000, format: (v: number) => (v/1000000000).toFixed(1) + 'B+' },
  { num: '100', suffix: '+', label: 'Clients Served', end: 100, format: (v: number) => Math.floor(v) + '+' },
  { num: '0', suffix: '', label: 'Paid Ads. Ever.', end: 0, format: () => '0' }
]

export function SocialProof() {
  const countRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    countRefs.current.forEach((el, i) => {
      if (!el) return
      const counter = counters[i]
      
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: counter.end,
            duration: 2.5,
            ease: 'power2.out',
            onUpdate: function() {
              if (el) el.textContent = counter.format(this.targets()[0].val)
            }
          })
        },
        once: true
      })
    })
  }, [])

  return (
    <section 
      id="results"
      style={{ 
        background: '#080808', 
        padding: '100px 60px', 
        borderTop: '1px solid rgba(255,255,255,0.04)' 
      }}
      className="max-md:px-5 max-md:py-12"
    >
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: 100, 
          marginBottom: 60,
          flexWrap: 'wrap'
        }}
        className="max-md:gap-8 max-md:flex-col max-md:items-center"
      >
        {counters.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div 
              ref={el => { countRefs.current[i] = el }}
              style={{
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontSize: 'clamp(48px, 9vw, 120px)',
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1
              }}
            >
              0
            </div>
            <div 
              style={{ 
                fontSize: 10, 
                color: 'rgba(255,255,255,0.3)', 
                letterSpacing: '2.5px', 
                textTransform: 'uppercase', 
                marginTop: 10 
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Marquee */}
      <div 
        style={{ 
          overflow: 'hidden', 
          borderTop: '1px solid rgba(255,255,255,0.05)', 
          paddingTop: 28 
        }}
      >
        <div 
          style={{ 
            display: 'flex', 
            animation: 'ticker 28s linear infinite', 
            whiteSpace: 'nowrap' 
          }}
        >
          {[0, 1].map(i => (
            <div 
              key={i} 
              style={{ 
                display: 'flex', 
                gap: 32, 
                padding: '0 16px', 
                fontSize: 12, 
                letterSpacing: '2px', 
                textTransform: 'uppercase', 
                color: 'rgba(255,255,255,0.18)' 
              }}
            >
              {clientNames.map(n => (
                <span key={n} style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {n} <span style={{ color: '#ed3428' }}>·</span>
                </span>
              ))}
              <span>and 80+ more</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
