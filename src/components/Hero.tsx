export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '100px 24px 60px',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(160deg, #fdf6ee 0%, #f5e6d0 100%)',
    }}>
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .hero-text {
          animation: slideInLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-image {
          animation: slideInRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }

        @media (min-width: 641px) {
          .hero-section { padding: 120px 60px 80px !important; }
          .hero-row     { flex-direction: row !important; gap: 64px !important; }
          .hero-text    { text-align: left !important; align-items: flex-start !important; }
          .hero-img     { height: 480px !important; }
        }

        @media (max-width: 640px) {
          .hero-row   { flex-direction: column !important; gap: 36px !important; }
          .hero-text  { text-align: center !important; align-items: center !important; }
          .hero-image { animation-name: slideInLeft !important; }
          .hero-img   { height: 260px !important; border-radius: 16px !important; }
        }
      `}</style>

      
      <div style={{
        position: 'absolute', top: '8%', right: '4%',
        width: '280px', height: '280px', borderRadius: '50%',
        background: 'rgba(180, 100, 30, 0.07)', pointerEvents: 'none',
      }} />

      <div className="hero-row" style={{
        display: 'flex',
        alignItems: 'center',
        maxWidth: '1100px',
        width: '100%',
      }}>

        
        <div className="hero-text" style={{
          flex: '1 1 48%',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <p style={{
            fontSize: '11px', letterSpacing: '4px', color: '#c0783a',
            marginBottom: '20px', textTransform: 'uppercase',
          }}>
            A Taste of Ethiopia
          </p>
          <h1 style={{
            fontSize: 'clamp(42px, 8vw, 88px)',
            fontWeight: 700,
            margin: '0 0 20px',
            letterSpacing: '-2px',
            lineHeight: 1.05,
            color: '#3d1a08',
          }}>
            Qoqor
          </h1>
          <p style={{
            fontSize: 'clamp(15px, 1.6vw, 18px)',
            lineHeight: 1.8,
            color: '#7a4a2a',
            marginBottom: '36px',
            maxWidth: '420px',
          }}>
            A beloved traditional Ethiopian snack — roasted, aromatic, and
            deeply rooted in culture. Simple ingredients, unforgettable flavour.
          </p>
          <a href="#about" style={{
            display: 'inline-block',
            alignSelf: 'inherit',
            padding: '13px 36px',
            borderRadius: '40px',
            background: '#8b3a0f',
            color: '#fff',
            textDecoration: 'none',
            fontSize: '13px',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
          }}>
            Discover More
          </a>
        </div>

        
        <div className="hero-image" style={{ flex: '1 1 52%' }}>
          <img
            src="/landing/image1.png"
            alt="Qoqor served on a plate"
            className="hero-img"
            style={{
              width: '100%',
              objectFit: 'cover',
              borderRadius: '20px',
              boxShadow: '0 24px 64px rgba(100, 50, 10, 0.2)',
              display: 'block',
            }}
          />
        </div>

      </div>
    </section>
  )
}
