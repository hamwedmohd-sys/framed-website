'use client'

const footerLinks = [
  { label: 'Pages', links: [
    { text: 'Services', href: '#services' },
    { text: 'Results', href: '#results' },
    { text: 'Process', href: '#process' },
    { text: 'Contact', href: '#contact' }
  ]},
  { label: 'Contact', links: [
    { text: 'info@framedagency.ae', href: 'mailto:info@framedagency.ae' },
    { text: 'WhatsApp', href: 'https://wa.me/966504841198' }
  ]},
  { label: 'Follow', links: [
    { text: 'TikTok', href: '#' },
    { text: 'Instagram', href: '#' },
    { text: 'framedx.co', href: 'https://framedx.co' }
  ]}
]

export function Footer() {
  return (
    <footer 
      style={{ 
        background: '#050505', 
        borderTop: '1px solid rgba(255,255,255,0.04)', 
        padding: '64px 60px 36px' 
      }}
      className="max-md:px-5 max-md:py-10 max-md:pb-24"
    >
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: 48, 
          paddingBottom: 56, 
          borderBottom: '1px solid rgba(255,255,255,0.05)', 
          marginBottom: 32 
        }}
        className="max-md:flex-col max-md:gap-8 max-md:pb-8"
      >
        <div>
          <div 
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 22, 
              fontWeight: 800, 
              background: 'linear-gradient(90deg, #ed3428, #604888, #322b73)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            FRAMED<span style={{ WebkitTextFillColor: '#ed3428' }}>.</span>
          </div>
          <div 
            style={{ 
              fontSize: 10, 
              letterSpacing: '2.5px', 
              textTransform: 'uppercase', 
              color: 'rgba(255,255,255,0.18)', 
              marginTop: 12 
            }}
          >
            Strategy · Content · AI · Management
          </div>
        </div>
        
        <div 
          style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}
          className="max-md:gap-10"
        >
          {footerLinks.map(col => (
            <div key={col.label}>
              <div 
                style={{ 
                  fontSize: 9, 
                  letterSpacing: '3px', 
                  textTransform: 'uppercase', 
                  color: 'rgba(255,255,255,0.18)', 
                  marginBottom: 20 
                }}
              >
                {col.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {col.links.map(l => (
                  <a 
                    key={l.text} 
                    href={l.href} 
                    className="footer-link"
                    style={{ 
                      fontSize: 14, 
                      fontWeight: 300, 
                      color: 'rgba(255,255,255,0.38)', 
                      textDecoration: 'none' 
                    }}
                  >
                    {l.text}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16
        }}
        className="max-md:flex-col max-md:items-start max-md:gap-4"
      >
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.16)' }}>
          © 2026 Framed Agency. All rights reserved. framedx.co
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Riyadh', 'UAE'].map(m => (
            <div 
              key={m} 
              style={{ 
                fontSize: 9, 
                letterSpacing: '2px', 
                textTransform: 'uppercase', 
                padding: '5px 13px', 
                borderRadius: 2, 
                border: '1px solid rgba(255,255,255,0.08)', 
                color: 'rgba(255,255,255,0.22)' 
              }}
            >
              {m}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
