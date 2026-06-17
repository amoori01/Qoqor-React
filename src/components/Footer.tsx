const navLinks = [
  { label: 'Home',          href: '#hero' },
  { label: 'About',         href: '#about' },
  { label: "How It's Made", href: '#how-it-s-made' },
]

const socialIconStyle: React.CSSProperties = {
  width: '38px', height: '38px', borderRadius: '50%',
  border: '1px solid rgba(255,255,255,0.12)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  textDecoration: 'none', color: '#c9a882', flexShrink: 0,
}

export default function Footer() {
  return (
    <footer style={{ background: '#2c1a0e', color: '#c9a882', marginTop: '40px' }}>
      <style>{`
        @media (min-width: 641px) {
          .footer-grid    { grid-template-columns: 1.6fr 1fr 1fr !important; padding: 80px 60px 60px !important; }
          .footer-bottom  { padding: 24px 60px !important; flex-direction: row !important; }
          .footer-copy    { text-align: left !important; }
        }
        @media (max-width: 640px) {
          .footer-grid    { grid-template-columns: 1fr !important; gap: 40px !important; padding: 48px 24px 40px !important; }
          .footer-bottom  { flex-direction: column !important; gap: 8px !important; padding: 20px 24px !important; text-align: center !important; }
          .footer-tagline { display: none !important; }
        }
      `}</style>

      
      <div className="footer-grid" style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gap: '60px',
        alignItems: 'start',
      }}>

        
        <div>
          <div style={{
            fontSize: '24px', fontWeight: 700, letterSpacing: '3px',
            color: '#f5e6d0', marginBottom: '18px',
          }}>
            QOQOR
          </div>
          <p style={{
            fontSize: '15px', lineHeight: 1.8, color: '#a07850',
            maxWidth: '280px', margin: '0 0 28px',
          }}>
            A roasted grain snack born in Ethiopia — carried by memory,
            shared by hand, and loved across generations.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#" aria-label="Instagram" style={socialIconStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook" style={socialIconStyle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" aria-label="X" style={socialIconStyle}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>

        
        <div>
          <div style={{
            fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
            color: '#f5e6d0', marginBottom: '24px',
          }}>
            Navigation
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {navLinks.map((link, i) => (
              <li key={i}>
                <a href={link.href} style={{ textDecoration: 'none', fontSize: '15px', color: '#a07850' }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* origin */}
        <div>
          <div style={{
            fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
            color: '#f5e6d0', marginBottom: '24px',
          }}>
            Origin
          </div>
          {['Ethiopia', 'East Africa', 'Made with barley, wheat & chickpeas'].map((text, i, arr) => (
            <p key={i} style={{
              fontSize: '15px', lineHeight: 1.8, color: '#a07850',
              margin: i < arr.length - 1 ? '0 0 10px' : '0',
            }}>
              {text}
            </p>
          ))}
        </div>
      </div>

      
      <div className="footer-bottom" style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.07)',
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '13px',
        color: '#6b4f38',
      }}>
        <span className="footer-copy">© {new Date().getFullYear()} Qoqor. All rights reserved.</span>
        <span className="footer-tagline" style={{ letterSpacing: '0.5px' }}>Ethiopian Traditional Snack</span>
      </div>
    </footer>
  )
}
