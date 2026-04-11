'use client'

import { useEffect } from 'react'
import type { Client } from '@/lib/clients'

interface VideoModalProps {
  client: Client
  onClose: () => void
}

export function VideoModal({ client, onClose }: VideoModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div 
      onClick={onClose} 
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 5000,
        padding: 20
      }}
    >
      <div 
        onClick={e => e.stopPropagation()} 
        style={{
          width: '100%',
          maxWidth: 380,
          position: 'relative'
        }}
      >
        <button 
          onClick={onClose} 
          style={{
            position: 'absolute',
            top: -44,
            right: 0,
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 24,
            cursor: 'pointer',
            padding: 10,
            transition: 'color 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#fff'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
        >
          ✕
        </button>

        <video
          src={client.src}
          autoPlay
          loop
          playsInline
          controls
          style={{ 
            width: '100%', 
            borderRadius: 12, 
            aspectRatio: '9/16', 
            objectFit: 'cover',
            background: '#111'
          }}
        />

        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <div 
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 20, 
              fontWeight: 700, 
              color: '#fff' 
            }}
          >
            {client.client}
          </div>
          <div 
            style={{ 
              fontSize: 24, 
              fontWeight: 900, 
              color: '#ed3428', 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              margin: '4px 0' 
            }}
          >
            {client.result}
          </div>
          <div 
            style={{ 
              fontSize: 13, 
              color: 'rgba(255,255,255,0.4)', 
              lineHeight: 1.6 
            }}
          >
            {client.detail}
          </div>
        </div>
      </div>
    </div>
  )
}
