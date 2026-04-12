'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const steps = [
  { n: '01', t: 'Discovery & Strategy', d: 'Brand dive, content pillars, monthly brief before we touch a camera.' },
  { n: '02', t: 'Content Production', d: 'Native TikTok and Reels — real people, real moments, trending formats.' },
  { n: '03', t: 'Publish & Manage', d: 'Uploading, scheduling, community management, end to end.' },
  { n: '04', t: 'AI Automation & Report', d: 'Comment funnels fire automatically. Monthly reports delivered.' }
]

export function Process() {
  const lineRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.to(lineRef.current, {
      attr: { x2: '100%' },
      scrollTrigger: {
        trigger: '#process',
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1
      }
    })
  }, [])

  return (
    <section 
      id="process" 
      style={{ 
        background: '#f5f4f1', 
        padding: '110px 60px' 
      }}
      className="max-md:px-5 max-md:py-12"
    >
      {/* Header */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: 80, 
          alignItems: 'center', 
          marginBottom: 70 
        }}
        className="max-md:grid-cols-1 max-md:gap-4 max-md:mb-10"
      >
        <div>
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 10, 
              fontSize: 10, 
              letterSpacing: '3px', 
              textTransform: 'uppercase', 
              color: '#ed3428', 
              marginBottom: 14 
            }}
          >
            <div style={{ width: 24, height: 1, background: '#ed3428' }} />
            Process
          </div>
          <h2 
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 60, 
              fontWeight: 800, 
              color: '#1a1a1a', 
              letterSpacing: '-2px' 
            }}
            className="max-md:text-3xl"
          >
            Brief to <em style={{ color: '#ed3428', fontStyle: 'italic' }}>viral.</em>
          </h2>
        </div>
        <p 
          style={{ fontSize: 15, color: '#7a7a7a', lineHeight: 1.85 }}
          className="max-md:text-sm max-md:leading-relaxed"
        >
          A clear, proven process that delivers consistent results every single month — for every client, in every industry.
        </p>
      </div>

      {/* 4-step horizontal with SVG line */}
      <div style={{ position: 'relative' }}>
        <svg 
          style={{ 
            position: 'absolute', 
            top: 20, 
            left: '10%', 
            width: '80%', 
            height: 2 
          }}
          className="max-md:hidden"
        >
          <line x1="0" y1="1" x2="100%" y2="1" stroke="#e2e0dd" strokeWidth="2" />
          <line 
            ref={lineRef}
            x1="0" 
            y1="1" 
            x2="0" 
            y2="1" 
            stroke="#ed3428" 
            strokeWidth="2" 
          />
        </svg>
        
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: 24 
          }}
          className="max-md:grid-cols-2 max-md:gap-6"
        >
          {steps.map(s => (
            <div 
              key={s.n} 
              className="proc-cell"
              style={{ paddingTop: 52 }}
            >
              <div 
                className="process-circle"
                style={{ 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  background: '#fff', 
                  border: '2px solid #ed3428', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontFamily: 'var(--font-syne), Syne, sans-serif', 
                  fontSize: 13, 
                  fontWeight: 700, 
                  color: '#ed3428', 
                  marginBottom: 20 
                }}
              >
                {s.n}
              </div>
              <div 
                style={{ 
                  fontFamily: 'var(--font-syne), Syne, sans-serif', 
                  fontSize: 20, 
                  fontWeight: 700, 
                  color: '#1a1a1a', 
                  marginBottom: 10 
                }}
              >
                {s.t}
              </div>
              <div style={{ fontSize: 13, color: '#7a7a7a', lineHeight: 1.8 }}>
                {s.d}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
