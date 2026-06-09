import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Hero.css'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      // Background grid fade
      tl.from('.hero-grid', { opacity: 0, duration: 2 }, 0)

      // Orbs entrance
      tl.from('.hero-orb', { scale: 0, opacity: 0, duration: 2.5, stagger: 0.4, ease: 'power4.out' }, 0)

      // Badge
      tl.from('.hero-badge', { opacity: 0, y: 24, scale: 0.9, duration: 0.7, ease: 'back.out(2)' }, 0.5)

      // Headline words — perspective flip
      tl.from('.hero-headline .word', {
        opacity: 0,
        y: 80,
        rotateX: -45,
        transformOrigin: 'top center',
        duration: 0.9,
        stagger: 0.055,
        ease: 'power4.out',
      }, 0.9)

      // Sub lines
      tl.from('.hero-sub .sub-line', {
        opacity: 0,
        y: 30,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
      }, 1.6)

      // CTAs
      tl.from('.hero-cta-group .btn', {
        opacity: 0,
        y: 24,
        scale: 0.88,
        duration: 0.6,
        stagger: 0.14,
        ease: 'back.out(1.8)',
      }, 1.95)

      // Stats: cascade from left
      tl.from('.hero-stat', {
        opacity: 0,
        x: -30,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      }, 2.25)

      // Floating animations
      gsap.to('.hero-orb-1', { y: -35, x: 20, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hero-orb-2', { y: 28, x: -25, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 })
      gsap.to('.hero-orb-3', { y: -22, x: 30, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 })

      // ── ScrollTrigger: parallax on scroll ────────────────
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress
          gsap.set('.hero-orb-1', { y: -35 - p * 120 })
          gsap.set('.hero-orb-2', { y: 28 + p * 80 })
          gsap.set('.hero-content', { y: p * 60, opacity: 1 - p * 0.5 })
        }
      })

      // ── Mouse parallax ─────────────────────────────────
      const handleMouse = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30
        const y = (e.clientY / window.innerHeight - 0.5) * 20
        gsap.to('.hero-orb-1', { x: x * 1.5, y: y * 1.5, duration: 2, ease: 'power2.out' })
        gsap.to('.hero-orb-2', { x: -x, y: -y, duration: 2.5, ease: 'power2.out' })
        gsap.to('.hero-grid', { x: x * 0.3, y: y * 0.3, duration: 2, ease: 'power2.out' })
      }
      window.addEventListener('mousemove', handleMouse)

      return () => window.removeEventListener('mousemove', handleMouse)

    }, heroRef)

    return () => ctx.revert()
  }, [])

  const headline = 'Biến ý tưởng kinh doanh thành phần mềm thực tế'
  const words = headline.split(' ')

  return (
    <section ref={heroRef} className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hero-grain" />

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          <span className="badge-text">Freelance Software Developer · Hà Nội</span>
          <span className="badge-sep">|</span>
          <span className="badge-tag">Mở dự án mới</span>
        </div>

        <h1 className="hero-headline" aria-label={headline}>
          {words.map((word, i) => (
            <span key={i} className="word-wrap">
              <span className="word">{word}&nbsp;</span>
            </span>
          ))}
        </h1>

        <p className="hero-sub">
          <span className="sub-line">Tôi giúp doanh nghiệp xây dựng <strong>phần mềm quản lý</strong>, <strong>website</strong> kể chuyện thương hiệu và <strong>hệ thống tự động hóa</strong></span>
          <span className="sub-line">giúp tiết kiệm thời gian, tăng doanh thu và tối ưu vận hành.</span>
        </p>

        <div className="hero-cta-group">
          <a href="#portfolio" className="btn btn-primary">
            <span>Xem dự án</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#contact" className="btn btn-secondary">
            <span>Liên hệ tư vấn</span>
          </a>
        </div>

        <div className="hero-stats">
          {[
            { num: '50+', label: 'Dự án' },
            { num: '20+', label: 'Khách hàng' },
            { num: '3+', label: 'Năm KN' },
            { num: '100%', label: 'Tận tâm' },
          ].map((s, i) => (
            <div key={i} className="hero-stat">
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line" />
        <span className="scroll-text">scroll</span>
      </div>
    </section>
  )
}
