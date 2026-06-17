import { useState, useEffect } from 'react'

const animStats = [
  { target: 3,   suffix: '+',  label: 'Grain varieties' },
  { target: 100, suffix: 's', label: 'Years of tradition' },
  { target: null, suffix: null, label: 'Flavour memories' },
]

export default function About() {
  const [counts, setCounts] = useState([0, 0])
  const [hasAnimated, setHasAnimated] = useState(false)
  const [infinityVisible, setInfinityVisible] = useState(false)

  useEffect(() => {
    const section = document.getElementById('about')
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!hasAnimated) return

    setTimeout(() => setInfinityVisible(true), 600)

    const animate = (index: number, target: number, duration: number) => {
      const startTime = performance.now()
      const tick = () => {
        const elapsed = performance.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        const current = Math.floor(progress * target)
        setCounts(prev => {
          const next = [...prev]
          next[index] = current
          return next
        })
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    animate(0, 3, 800)
    animate(1, 100, 1200)
  }, [hasAnimated])

  return (
    <section id="about" style={{
      padding: '80px 24px',
      maxWidth: '1100px',
      margin: '0 auto',
    }}>
      <style>{`
        @media (min-width: 641px) {
          .about-inner {
            flex-direction: row !important;
            gap: 72px !important;
            padding: 100px 60px !important;
          }
          .about-img { height: 480px !important; }
          .about-text { text-align: left !important; }
          .about-stats { justify-content: flex-start !important; }
        }
        @media (max-width: 640px) {
          .about-inner  { flex-direction: column !important; gap: 36px !important; }
          .about-img    { height: 260px !important; }
          .about-text   { text-align: center !important; }
          .about-stats  { justify-content: center !important; gap: 28px !important; }
        }
      `}</style>

      <div className="about-inner" style={{
        display: 'flex',
        alignItems: 'center',
      }}>
        
        <div style={{ flex: '1 1 46%' }}>
          <img
            src="/landing/image2.png"
            alt="Close-up of Qoqor"
            className="about-img"
            style={{
              width: '100%',
              objectFit: 'cover',
              borderRadius: '16px',
              boxShadow: '0 20px 60px rgba(100, 50, 10, 0.14)',
              display: 'block',
            }}
          />
        </div>

        
        <div className="about-text" style={{ flex: '1 1 54%' }}>
          <p style={{
            fontSize: '11px', letterSpacing: '4px', color: '#c0783a',
            marginBottom: '14px', textTransform: 'uppercase',
          }}>
            About
          </p>
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 44px)',
            fontWeight: 700,
            margin: '0 0 24px',
            lineHeight: 1.15,
            letterSpacing: '-1px',
            color: '#3d1a08',
          }}>
            More than a snack — it's a memory
          </h2>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#7a4a2a', marginBottom: '18px' }}>
            Qoqor is a traditional Ethiopian roasted grain snack enjoyed across
            generations. Made from barley, wheat, or chickpeas — sometimes a mix
            of all three — it is a staple of everyday life and festive gatherings
            alike.
          </p>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#7a4a2a' }}>
            Whether sold by street vendors in Addis Ababa or prepared at home
            before a long journey, Qoqor carries the warmth of Ethiopian
            hospitality in every handful.
          </p>

          <div className="about-stats" style={{ display: 'flex', gap: '36px', marginTop: '40px' }}>
            {animStats.map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: '30px', fontWeight: 700, color: '#8b3a0f', lineHeight: 1 }}>
                  {stat.target !== null
                    ? (hasAnimated ? `${counts[i]}${stat.suffix}` : '0')
                    : <span style={{ opacity: infinityVisible ? 1 : 0, transition: 'opacity 0.6s' }}>∞</span>
                  }
                </div>
                <div style={{ fontSize: '12px', color: '#a07050', marginTop: '6px', letterSpacing: '0.5px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
