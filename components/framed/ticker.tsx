'use client'

const tickerItems = [
  { value: '1B+', label: 'Organic Views' },
  { value: '50M+', label: 'Views — Tawuniya' },
  { value: '200K', label: 'in 24hrs — SCCC by STC' },
  { value: '25M+', label: 'Views — Lucaland' },
  { value: '350K', label: 'Week 1 — Dallah Hospitals' },
  { value: '400K', label: 'Week 1 — Dr Paws' },
  { value: '11M+', label: 'Views — Apex Gym UAE' },
  { value: '100+', label: 'Clients Served' }
]

export function Ticker() {
  return (
    <div 
      className="ticker-container"
      style={{ 
        background: '#080808', 
        overflow: 'hidden', 
        padding: '16px 0', 
        borderTop: '1px solid rgba(255,255,255,0.05)' 
      }}
    >
      <div 
        style={{ 
          display: 'flex', 
          animation: 'ticker 35s linear infinite', 
          whiteSpace: 'nowrap' 
        }}
      >
        {[0, 1].map(i => (
          <div 
            key={i} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 28, 
              padding: '0 28px', 
              fontSize: 11, 
              letterSpacing: '2.5px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.3)' 
            }}
          >
            {tickerItems.map((item, idx) => (
              <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: '#ed3428' }}>·</span>
                <strong style={{ color: 'rgba(255,255,255,0.8)' }}>{item.value}</strong>
                {item.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
