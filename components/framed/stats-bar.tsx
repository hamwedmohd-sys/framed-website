'use client'

const stats = [
  { num: '1B+', label: 'Organic Views' },
  { num: '100+', label: 'Clients Served' },
  { num: '0', label: 'Paid Ads. Ever.' },
  { num: 'KSA+UAE', label: 'Primary Markets' }
]

export function StatsBar() {
  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        background: '#0d0d0d',
        borderTop: '1px solid rgba(255,255,255,0.06)'
      }}
      className="max-md:grid-cols-2"
    >
      {stats.map((s, i) => (
        <div 
          key={i} 
          style={{
            padding: '24px 20px',
            textAlign: 'center',
            borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none'
          }}
          className="max-md:py-4 max-md:px-3 max-md:border-b max-md:border-[rgba(255,255,255,0.06)]"
        >
          <div 
            className="stat-num"
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 32, 
              fontWeight: 800, 
              color: '#fff' 
            }}
          >
            {s.num}
          </div>
          <div 
            style={{ 
              fontSize: 10, 
              color: 'rgba(255,255,255,0.3)', 
              letterSpacing: '2px', 
              textTransform: 'uppercase', 
              marginTop: 4 
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}
