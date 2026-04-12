'use client'

export function QuoteBand() {
  return (
    <div 
      style={{
        background: '#000000',
        padding: '120px 60px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)'
      }}
      className="max-md:px-5 max-md:py-16"
    >
      <h2 
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontSize: 'clamp(32px, 5vw, 72px)',
          fontWeight: 800,
          color: '#fff',
          lineHeight: 1.1,
          maxWidth: 1000,
          margin: '0 auto',
          letterSpacing: '-2px'
        }}
      >
        Stop watching others go viral.<br />
        <span style={{ color: '#ed3428' }}>It&apos;s your turn.</span>
      </h2>
    </div>
  )
}
