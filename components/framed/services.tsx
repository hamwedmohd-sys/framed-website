'use client'

const services = [
  { num: '01', title: 'Organic Content', desc: 'TikTok & Instagram · Video Production · Content Strategy & Planning' },
  { num: '02', title: 'AI UGC Content', desc: 'AI UGC Production · AI Video Avatars · Multilingual Arabic/English' },
  { num: '03', title: 'AI Lead Generation', desc: 'Comment-Triggered Funnels · AI Lead Filtering · Smart DM Sequences' },
  { num: '04', title: 'Personal Branding', desc: 'Individual brand strategy · Authority content · Founder & executive positioning on TikTok & Instagram' }
]

export function Services() {
  return (
    <section 
      id="services" 
      style={{ 
        background: '#080808', 
        padding: '110px 60px', 
        borderTop: '1px solid rgba(255,255,255,0.05)' 
      }}
      className="max-md:px-5 max-md:py-12"
    >
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: 80, 
          alignItems: 'flex-end', 
          marginBottom: 60 
        }}
        className="max-md:grid-cols-1 max-md:gap-4 max-md:mb-10"
      >
        <div>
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
            Services
          </div>
          <h2 
            style={{ 
              fontFamily: 'var(--font-syne), Syne, sans-serif', 
              fontSize: 48, 
              fontWeight: 800, 
              color: '#fff', 
              letterSpacing: '-2px' 
            }}
            className="max-md:text-3xl"
          >
            What we do.
          </h2>
        </div>
        <p 
          style={{ fontSize: 15, color: 'rgba(255,255,255,0.35)', lineHeight: 1.85 }}
          className="max-md:text-sm max-md:leading-relaxed"
        >
          From content strategy to AI-powered lead generation — everything your brand needs to dominate TikTok and Instagram, organically.
        </p>
      </div>

      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 1, 
          background: 'rgba(255,255,255,0.06)', 
          borderRadius: 12, 
          overflow: 'hidden' 
        }}
      >
        {services.map(s => (
          <div 
            key={s.num} 
            className="svc-row max-md:flex max-md:flex-col max-md:items-start max-md:gap-3"
            style={{
              display: 'grid',
              gridTemplateColumns: '60px 1fr 1.2fr 40px',
              alignItems: 'center',
              gap: 36,
              padding: '32px 40px',
              background: '#080808',
              transition: 'background 0.2s',
              cursor: 'default'
            }}
          >
            <div 
              style={{ 
                fontFamily: 'var(--font-syne), Syne, sans-serif', 
                fontSize: 13, 
                color: 'rgba(255,255,255,0.2)', 
                fontStyle: 'italic' 
              }}
              className="max-md:mb-1"
            >
              {s.num}
            </div>
            <div 
              style={{ 
                fontFamily: 'var(--font-syne), Syne, sans-serif', 
                fontSize: 28, 
                fontWeight: 700, 
                color: '#fff' 
              }}
              className="max-md:text-xl"
            >
              {s.title}
            </div>
            <div 
              style={{ 
                fontSize: 14, 
                color: 'rgba(255,255,255,0.35)', 
                lineHeight: 1.6 
              }}
            >
              {s.desc}
            </div>
            <div 
              className="svc-arrow max-md:hidden"
              style={{ 
                fontSize: 18, 
                color: 'rgba(255,255,255,0.15)', 
                textAlign: 'right',
                transition: 'color 0.2s'
              }}
            >
              →
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
