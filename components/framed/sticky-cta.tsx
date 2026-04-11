'use client'

import { useEffect, useState } from 'react'

export function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div 
      className="md:hidden"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#0d0d0d',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '14px 20px',
        paddingBottom: 'calc(14px + env(safe-area-inset-bottom, 0px))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000
      }}
    >
      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
        Ready to go viral?
      </span>
      <a 
        href="mailto:info@framedagency.ae" 
        style={{
          background: '#ed3428',
          color: '#fff',
          padding: '10px 20px',
          borderRadius: 3,
          fontSize: 12,
          fontWeight: 500,
          textDecoration: 'none',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}
      >
        Book a Call
      </a>
    </div>
  )
}
