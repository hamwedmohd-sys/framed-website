'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, { 
          opacity: 0, 
          duration: 0.4, 
          onComplete 
        })
      }
    })
    
    tl.to(logoRef.current, { 
      opacity: 1, 
      y: 0, 
      duration: 0.6, 
      ease: 'power3.out' 
    })
    .to(lineRef.current, { 
      scaleX: 1, 
      duration: 0.5, 
      ease: 'power3.out' 
    }, '-=0.2')
    .to(logoRef.current, { 
      opacity: 0, 
      y: -20, 
      duration: 0.4, 
      delay: 0.6 
    })
  }, [onComplete])

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#080808',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000
      }}
    >
      <div 
        ref={logoRef}
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontSize: 48,
          fontWeight: 800,
          background: 'linear-gradient(90deg, #ed3428, #604888, #322b73)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0,
          transform: 'translateY(20px)'
        }}
      >
        FRAMED<span style={{ color: '#ed3428', WebkitTextFillColor: '#ed3428' }}>.</span>
      </div>
      <div 
        ref={lineRef}
        style={{
          height: 2,
          width: 120,
          background: '#ed3428',
          marginTop: 12,
          transformOrigin: 'left',
          transform: 'scaleX(0)'
        }} 
      />
    </div>
  )
}
