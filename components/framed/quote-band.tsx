'use client'

export function QuoteBand() {
  return (
    <div 
      style={{
        background: 'linear-gradient(140deg, #322b73 0%, #604888 55%, #9e2d6a 100%)',
        padding: '100px 60px',
        textAlign: 'center'
      }}
      className="max-md:px-5 max-md:py-12"
    >
      <blockquote 
        style={{
          fontFamily: 'var(--font-syne), Syne, sans-serif',
          fontSize: 'clamp(24px, 4vw, 52px)',
          fontWeight: 700,
          color: '#fff',
          lineHeight: 1.2,
          maxWidth: 900,
          margin: '0 auto 20px',
          letterSpacing: '-0.5px',
          fontStyle: 'italic'
        }}
      >
        Ads get skipped. Content gets shared.<br />
        <span style={{ color: '#ed3428' }}>We make content that spreads.</span>
      </blockquote>
      <div 
        style={{ 
          fontSize: 10, 
          letterSpacing: '3px', 
          textTransform: 'uppercase', 
          color: 'rgba(255,255,255,0.5)', 
          marginTop: 30
        }}
      >
        100% ORGANIC · NO PAID ADS · 1,000,000,000+ VIEWS GENERATED
      </div>
    </div>
  )
}
