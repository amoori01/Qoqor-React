import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import HowItsMade from './components/HowItsMade'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ fontFamily: 'Georgia, "Times New Roman", serif', color: '#2c1a0e', background: '#fdf6ee' }}>
      <Navbar />
      <Hero />
      <About />
      {/* divider */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 60px' }}>
        <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(180,100,30,0.25), transparent)' }} />
      </div>
      <HowItsMade />
      <Footer />
    </div>
  )
}
