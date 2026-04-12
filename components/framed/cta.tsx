'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function CTA() {
  const btnRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(btn, { 
        x: x * 0.35, 
        y: y * 0.35, 
        duration: 0.4, 
        ease: 'power2.out' 
      })
    }

    const handleMouseLeave = () => {
      gsap.to(btn, { 
        x: 0, 
        y: 0, 
        duration: 0.7, 
        ease: 'elastic.out(1, 0.4)' 
      })
    }

    btn.addEventListener('mousemove', handleMouseMove)
    btn.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove)
      btn.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section 
      id="contact" 
      style={{ 
        background: '#080808', 
        padding: '100px 60px', 
        position: 'relative', 
        overflow: 'hidden',
        textAlign: 'center'
      }}
      className="max-md:px-5 max-md:py-12"
    >
      <div 
        style={{ 
          fontSize: 10, 
          letterSpacing: '3px', 
          textTransform: 'uppercase', 
          color: 'rgba(255,255,255,0.2)', 
          marginBottom: 24 
        }}
      >
        Ready when you are
      </div>
      
      <h2 
        style={{ 
          fontFamily: 'var(--font-syne), Syne, sans-serif', 
          fontSize: 56, 
          fontWeight: 800, 
          color: '#fff', 
          letterSpacing: '-2px', 
          marginBottom: 20 
        }}
        className="max-md:text-3xl max-md:tracking-[-1px]"
      >
        Let&apos;s make you<br />
        <span style={{ color: '#ed3428' }}>viral today.</span>
      </h2>
      
      <p 
        style={{ 
          fontSize: 14, 
          color: 'rgba(255,255,255,0.3)', 
          lineHeight: 1.8, 
          maxWidth: 400, 
          marginBottom: 40,
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        Book a discovery call. We&apos;ll walk you through exactly how we&apos;d approach your brand — strategy first, no commitments.
      </p>
      
      <a 
        ref={btnRef}
        href="mailto:info@framedagency.ae?subject=Book a Call — Framed Agency" 
        className="magnetic-btn max-md:w-full max-md:text-center max-md:block"
        style={{
          display: 'inline-block',
          background: '#ed3428',
          color: '#fff',
          padding: '18px 52px',
          borderRadius: 3,
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          textDecoration: 'none',
          border: '1.5px solid #ed3428',
          transition: 'background 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 4px 30px rgba(237,52,40,0.4)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        Book a Discovery Call
      </a>
      
      <p 
        style={{ 
          marginTop: 18, 
          fontSize: 11, 
          color: 'rgba(255,255,255,0.18)' 
        }}
      >
        We work with a limited number of clients at a time
      </p>

      {/* Contact info */}
      <div 
        style={{ 
          marginTop: 80, 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'flex-start'
        }}
        className="max-md:flex-col max-md:gap-8 max-md:items-center"
      >
        <div style={{ textAlign: 'left' }} className="max-md:text-center">
          <div 
            style={{ 
              fontSize: 9, 
              letterSpacing: '3px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.18)', 
              marginBottom: 12 
            }}
          >
            Email
          </div>
          <a 
            href="mailto:info@framedagency.ae" 
            style={{ 
              fontSize: 14, 
              color: 'rgba(255,255,255,0.6)', 
              textDecoration: 'none' 
            }}
          >
            info@framedagency.ae
          </a>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{ 
              fontSize: 9, 
              letterSpacing: '3px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.18)', 
              marginBottom: 12 
            }}
          >
            Phone
          </div>
          <a 
            href="tel:+966504841198" 
            style={{ 
              fontSize: 14, 
              color: 'rgba(255,255,255,0.6)', 
              textDecoration: 'none' 
            }}
          >
            +966 50 484 1198
          </a>
        </div>
        <div style={{ textAlign: 'right' }} className="max-md:text-center">
          <div 
            style={{ 
              fontSize: 9, 
              letterSpacing: '3px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.18)', 
              marginBottom: 12 
            }}
          >
            Website
          </div>
          <a 
            href="https://framedx.co" 
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              fontSize: 14, 
              color: 'rgba(255,255,255,0.6)', 
              textDecoration: 'none' 
            }}
          >
            framedx.co
          </a>
        </div>
      </div>
    </section>
  )
}
