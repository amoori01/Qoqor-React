const steps = [
  {
    step: '01',
    title: 'Select the Grains',
    desc: 'Barley, wheat, or chickpeas are carefully chosen and cleaned. Many families blend all three for a richer, more complex flavour.',
  },
  {
    step: '02',
    title: 'Dry Roast',
    desc: 'The grains are spread on a wide clay pan called a "mitad" and dry-roasted over an open flame, stirred constantly until golden brown and fragrant.',
  },
  {
    step: '03',
    title: 'Season & Serve',
    desc: 'Once cooled, the roasted grains may be lightly salted or spiced. They are scooped into small bags or bowls — ready to enjoy.',
  },
]

export default function HowItsMade() {
  return (
    <section id="how-it-s-made" style={{
      padding: '80px 24px',
      maxWidth: '1100px',
      margin: '0 auto',
    }}>
      <style>{`
        @media (min-width: 641px) {
          .him-section  { padding: 100px 60px !important; }
          .him-grid     { grid-template-columns: repeat(3, 1fr) !important; }
          .him-img      { height: 400px !important; }
          .him-heading  { margin-bottom: 64px !important; }
        }
        @media (max-width: 640px) {
          .him-grid    { grid-template-columns: 1fr !important; gap: 20px !important; }
          .him-img     { height: 220px !important; border-radius: 14px !important; }
          .him-heading { margin-bottom: 40px !important; }
          .him-card    { padding: 28px 24px !important; }
        }
      `}</style>

      {/* heading */}
      <div className="him-heading" style={{ textAlign: 'center' }}>
        <p style={{
          fontSize: '11px', letterSpacing: '4px', color: '#c0783a',
          marginBottom: '14px', textTransform: 'uppercase',
        }}>
          The Process
        </p>
        <h2 style={{
          fontSize: 'clamp(26px, 4vw, 44px)',
          fontWeight: 700,
          margin: '0 auto 16px',
          letterSpacing: '-1px',
          lineHeight: 1.15,
          color: '#3d1a08',
          maxWidth: '540px',
        }}>
          How Qoqor is made
        </h2>
        <p style={{
          fontSize: '16px', lineHeight: 1.8, color: '#7a4a2a',
          maxWidth: '480px', margin: '0 auto',
        }}>
          The art of making Qoqor is passed down through families. Simple,
          honest, and deeply satisfying to prepare.
        </p>
      </div>

      {/* step cards */}
      <div className="him-grid" style={{
        display: 'grid',
        gap: '24px',
        marginBottom: '48px',
      }}>
        {steps.map((item, i) => (
          <div key={i} className="him-card" style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '36px 32px',
            border: '1px solid rgba(180, 100, 30, 0.12)',
            boxShadow: '0 4px 24px rgba(100, 50, 10, 0.06)',
            textAlign: 'left',
          }}>
            <div style={{
              fontSize: '11px', letterSpacing: '3px', color: '#c0783a',
              marginBottom: '16px', textTransform: 'uppercase',
            }}>
              Step {item.step}
            </div>
            <h3 style={{
              fontSize: '19px', fontWeight: 700, color: '#3d1a08',
              margin: '0 0 14px', lineHeight: 1.2,
            }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: '#7a4a2a', margin: 0 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* full-width image */}
      <img
        src="/landing/image3.png"
        alt="Roasting Qoqor on a traditional pan"
        className="him-img"
        style={{
          width: '100%',
          objectFit: 'cover',
          borderRadius: '18px',
          boxShadow: '0 20px 60px rgba(100, 50, 10, 0.14)',
          display: 'block',
        }}
      />
    </section>
  )
}
