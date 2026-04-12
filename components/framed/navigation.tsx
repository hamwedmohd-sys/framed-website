'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const navLinks = ['Services', 'Results', 'Clients', 'Process', 'Contact']

export function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    gsap.from(navRef.current, { 
      opacity: 0, 
      y: -20, 
      duration: 0.8, 
      delay: 1.8 
    })
  }, [])

  return (
    <>
      <nav 
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 60px',
          height: 72,
          background: 'rgba(8,8,8,0.94)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)'
        }}
        className="max-md:px-5"
      >
        <a 
          href="#"
          style={{
            fontFamily: 'var(--font-syne), Syne, sans-serif',
            fontSize: 20,
            fontWeight: 800,
            background: 'linear-gradient(90deg, #ed3428, #604888, #322b73)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textDecoration: 'none'
          }}
        >
          FRAMED<span style={{ WebkitTextFillColor: '#ed3428' }}>.</span>
        </a>

        {/* Desktop nav */}
        <ul 
          style={{ 
            display: 'flex', 
            gap: 36, 
            listStyle: 'none',
            margin: 0,
            padding: 0
          }}
          className="max-md:hidden"
        >
          {navLinks.map(link => (
            <li key={link}>
              <a 
                href={`#${link.toLowerCase()}`} 
                className="nav-link"
                style={{
                  fontSize: 11,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.4)',
                  textDecoration: 'none',
                  transition: 'color 0.2s'
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a 
          href="#contact" 
          className="max-md:hidden"
          style={{
            background: '#ed3428',
            color: '#fff',
            padding: '12px 28px',
            borderRadius: 3,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.02)'
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(237,52,40,0.3)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Book a Call
        </a>

        {/* Mobile hamburger */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            padding: 10,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: 5
          }}
        >
          <span style={{ width: 24, height: 2, background: '#fff' }} />
          <span style={{ width: 24, height: 2, background: '#fff' }} />
          <span style={{ width: 16, height: 2, background: '#fff' }} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(8,8,8,0.98)',
            zIndex: 300,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32
          }}
        >
          <button 
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: 32,
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
          
          {navLinks.map(link => (
            <a 
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontSize: 32,
                fontWeight: 700,
                color: '#fff',
                textDecoration: 'none'
              }}
            >
              {link}
            </a>
          ))}
          
          <a 
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              background: '#ed3428',
              color: '#fff',
              padding: '16px 40px',
              borderRadius: 3,
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              marginTop: 20
            }}
          >
            Book a Call
          </a>
        </div>
      )}
    </>
  )
}
