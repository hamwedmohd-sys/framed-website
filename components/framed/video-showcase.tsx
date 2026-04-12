'use client'

import { useState, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { clients } from '@/lib/clients'
import { VideoCard } from './video-card'
import { VideoModal } from './video-modal'
import type { Client } from '@/lib/clients'

export function VideoShowcase() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.from('.video-card-item', {
      scrollTrigger: { trigger: '#work', start: 'top 80%' },
      opacity: 0,
      y: 50,
      scale: 0.94,
      stagger: { amount: 0.5, grid: [2, 4], from: 'start' },
      ease: 'power3.out',
      duration: 0.8
    })
  }, [])

  return (
    <>
      <section 
        id="work" 
        style={{ 
          background: '#080808', 
          padding: '80px 60px' 
        }}
        className="max-md:px-5 max-md:py-10"
      >
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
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
            The Work
          </div>
          <h2 
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 40, 
              fontWeight: 800, 
              letterSpacing: '-1px', 
              color: '#fff', 
              marginBottom: 6 
            }}
            className="max-md:text-3xl"
          >
            Content that earns attention.
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.5px' }}>
            Hover to preview · Click to watch
          </p>
        </div>

        {/* 4-COLUMN VIDEO GRID */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 14
          }}
          className="max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-3"
        >
          {clients.map((c) => (
            <div key={c.id} className="video-card-item">
              <VideoCard {...c} onClick={() => setSelectedClient(c)} />
            </div>
          ))}
        </div>

        {/* Load more */}
        <div 
          style={{
            textAlign: 'center',
            marginTop: 36,
            fontSize: 12,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            cursor: 'pointer',
            transition: 'color 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
        >
          Load more →
        </div>
      </section>

      {selectedClient && (
        <VideoModal 
          client={selectedClient} 
          onClose={() => setSelectedClient(null)} 
        />
      )}
    </>
  )
}
