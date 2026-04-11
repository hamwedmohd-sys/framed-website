'use client'

export function QuoteBand() {
  return (
    <div 
      style={{
        background: 'linear-gradient(140deg, #322b73 0%, #604888 55%, #9e2d6a 100%)',
        padding: '100px 60px',
        textAlign: 'center'
      }}
      className="max-md:px-6 max-md:py-16"
    >
      <blockquote 
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontSize: 'clamp(24px, 4vw, 52px)',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.15,
          maxWidth: 780,
          margin: '0 auto 20px',
          letterSpacing: '-0.5px'
        }}
      >
        &ldquo;We don&apos;t believe in paying for views.<br />
        We believe in earning them.&rdquo;
      </blockquote>
      <cite 
        style={{ 
          fontSize: 11, 
          letterSpacing: '3px', 
          textTransform: 'uppercase', 
          color: 'rgba(255,255,255,0.4)', 
          fontStyle: 'normal' 
        }}
      >
        — Framed Agency
      </cite>
    </div>
  )
}
