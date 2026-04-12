'use client'

const stats = [
  { num: '1B+', label: 'Organic Views' },
  { num: '100+', label: 'Clients' },
  { num: '0', label: 'Paid Ads' },
  { num: 'KSA+UAE', label: 'Markets' }
]

export function StatsBar() {
  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        background: '#0d0d0d',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden'
      }}
      className="max-md:grid-cols-4"
    >
      {stats.map((s, i) => (
        <div 
          key={i} 
          style={{
            padding: '24px 20px',
            textAlign: 'center',
            borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none'
          }}
          className="max-md:py-4 max-md:px-2"
        >
          <div 
            className="stat-num max-md:text-lg"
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
            className="max-md:text-[8px] max-md:tracking-[1px]"
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}
