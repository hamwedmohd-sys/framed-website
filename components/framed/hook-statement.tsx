'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function HookStatement() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const words = sectionRef.current?.querySelectorAll('.hook-word')
    if (words) {
      gsap.from(words, {
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 80%' 
        },
        opacity: 0,
        y: 40,
        clipPath: 'inset(100% 0 0 0)',
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out'
      })
    }
  }, [])

  const lines = [
    'Your competitors',
    'are running ads.',
    'Your audience',
    'is on TikTok.'
  ]

  return (
    <section 
      ref={sectionRef}
      style={{ 
        background: '#080808', 
        padding: '100px 60px', 
        textAlign: 'center', 
        borderTop: '1px solid rgba(255,255,255,0.04)' 
      }}
      className="max-md:px-5 max-md:py-12"
    >
      <h2 
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontWeight: 800,
          lineHeight: 1.15,
          color: '#fff',
          marginBottom: 28
        }}
        className="text-[clamp(28px,5vw,72px)] tracking-[-2px] max-md:tracking-[-1px]"
      >
        {lines.map((line, i) => (
          <span key={i}>
            {line.split(' ').map((word, j) => (
              <span 
                key={j} 
                className="hook-word" 
                style={{ display: 'inline-block', marginRight: '0.3em' }}
              >
                {word}
              </span>
            ))}
            <br />
          </span>
        ))}
        <span style={{ color: '#ed3428' }}>
          {'We know which one wins.'.split(' ').map((word, j) => (
            <span 
              key={j} 
              className="hook-word" 
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              {word}
            </span>
          ))}
        </span>
      </h2>
      <p 
        style={{ 
          fontSize: 11, 
          letterSpacing: '3px', 
          textTransform: 'uppercase', 
          color: 'rgba(255,255,255,0.2)' 
        }}
      >
        100% Organic · No Paid Ads · 1,000,000,000+ Views Generated
      </p>
    </section>
  )
}
