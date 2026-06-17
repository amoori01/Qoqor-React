import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const ids = ['hero', 'about', 'how-it-s-made']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const links = [
    { label: 'Home',          href: '#hero' },
    { label: 'About',         href: '#about' },
    { label: "How It's Made", href: '#how-it-s-made' },
  ]

  return (
    <>
      <style>{`
        .nav-links-desktop { display: flex; gap: 36px; }
        .nav-hamburger     { display: none; }
        .nav-mobile-menu   { display: none; }

        @media (max-width: 640px) {
          .nav-links-desktop { display: none; }
          .nav-hamburger     { display: flex; }
          .nav-mobile-menu.open {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 57px;
            left: 0; right: 0;
            background: rgba(253, 246, 238, 0.97);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(180, 120, 60, 0.15);
            padding: 16px 24px 24px;
            gap: 4px;
            z-index: 99;
          }
        }
      `}</style>

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 24px',
        background: 'rgba(253, 246, 238, 0.88)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(180, 120, 60, 0.15)',
      }}>
        <span style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: '#8b3a0f' }}>
          QOQOR
        </span>

        {/* desktop links */}
        <div className="nav-links-desktop">
          {links.map((link, i) => (
            <a key={i} href={link.href} style={{
              textDecoration: 'none', fontSize: '13px',
              letterSpacing: '1px', color: '#6b3a1f',
              opacity: activeSection === link.href.slice(1) ? 1 : 0.8,
              borderBottom: activeSection === link.href.slice(1) ? '2px solid #8b3a0f' : '2px solid transparent',
              paddingBottom: '2px',
              transition: 'opacity 0.25s, border-color 0.25s',
            }}>
              {link.label.toUpperCase()}
            </a>
          ))}
        </div>

        {/* hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '4px', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b3a0f" strokeWidth="2" strokeLinecap="round">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </nav>

      {/* mobile dropdown */}
      <div className={`nav-mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map((link, i) => (
          <a key={i} href={link.href} onClick={() => setMenuOpen(false)} style={{
            textDecoration: 'none', fontSize: '15px',
            color: '#6b3a1f', padding: '12px 0',
            borderBottom: i < links.length - 1 ? '1px solid rgba(180,120,60,0.1)' : 'none',
            letterSpacing: '0.5px',
          }}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}
