import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './Navbar.css'

const navLinks = [
  { href: '#about', label: 'Về tôi' },
  { href: '#credentials', label: 'Bằng cấp' },
  { href: '#services', label: 'Dịch vụ' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#process', label: 'Quy trình' },
  { href: '#contact', label: 'Liên hệ' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-logo', { opacity: 0, x: -20, duration: 0.8, ease: 'power3.out', delay: 0.2 })
      gsap.from('.nav-link', { opacity: 0, y: -10, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.4 })
      gsap.from('.nav-cta', { opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(1.7)', delay: 0.9 })
    }, navRef)

    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-logo">
          <span className="logo-bracket">[</span>
          <span className="logo-name">PTT</span>
          <span className="logo-bracket">]</span>
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Liên hệ ngay
          </a>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
