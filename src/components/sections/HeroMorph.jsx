import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import { AVATAR_SRC } from '../../../imgs/avt.jpg'
import avatarImg from '../../imgs/avt.jpg'
import './HeroMorph.css'

function splitCharsInto(el, text) {
  if (!el) return []
  el.innerHTML = ''
  const chars = []
  text.split('').forEach(ch => {
    const span = document.createElement('span')
    span.className = 'hm-char'
    span.textContent = ch === ' ' ? '\u00a0' : ch
    el.appendChild(span)
    chars.push(span)
  })
  return chars
}

export default function HeroMorph() {
  const wrapRef = useRef(null)
  const sceneRef = useRef(null)

  useEffect(() => {
    const nameEl  = document.getElementById('hm-name')
    const titleEl = document.getElementById('hm-title')
    if (!nameEl || !titleEl) return

    const nameChars  = splitCharsInto(nameEl,  'Phạm Tiến Tâm')
    const titleChars = splitCharsInto(titleEl, 'Biến ý tưởng kinh doanh thành phần mềm')

    // ── Initial hidden state ──────────────────────────
    gsap.set('#hm-frame',          { clipPath: 'circle(0% at 50% 50%)', scale: 1.35 })
    gsap.set(['.hm-ring'],         { scale: 0, opacity: 0 })
    gsap.set('#hm-ring-dot',       { scale: 0, opacity: 0 })
    gsap.set(['#hm-tag-l','#hm-tag-r','#hm-hud'], { opacity: 0, x: (i) => i === 0 ? -30 : 30 })
    document.querySelectorAll('.hm-float-tag').forEach((tag) => {
      const dir = tag.dataset.dir === 'right' ? 30 : -30
      gsap.set(tag, { opacity: 0, x: dir })
    })
    gsap.set(nameChars,            { y: 90, opacity: 0, rotateX: -55, transformOrigin: 'top center' })
    gsap.set(titleChars,           { y: 35, opacity: 0, scale: 0.6 })
    gsap.set('#hm-divider',        { width: 0 })
    gsap.set(['#hm-tagline','#hm-cta','#hm-scroll'], { opacity: 0, y: 22 })
    gsap.set('.hm-particle',       { scale: 0, opacity: 0 })
    gsap.set('#hm-scan',           { opacity: 0 })
    gsap.set('#hm-hex',            { opacity: 0 })
    gsap.set('#hm-hud',            { opacity: 0 })
    gsap.set('#hm-status',         { scaleX: 0 })

    // ── Orbs entrance (no scroll needed) ─────────────
    const introTl = gsap.timeline({ delay: 0.3 })
    introTl.from(['.hm-orb'], { scale: 0, opacity: 0, duration: 2.2, stagger: 0.35, ease: 'power4.out' }, 0)
    introTl.to('#hm-scroll', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.4)

    // Orb float
    gsap.to('.hm-orb-1', { y: -30, x: 14, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.hm-orb-2', { y: 24, x: -18, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 })
    gsap.to('.hm-orb-3', { y: -16, x: 20, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1 })

    // Avatar float (after it appears)
    gsap.to('#hm-avatar-wrap', { y: -10, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 })

    // Ring rotations (CSS handles but we add JS reinforcement)
    // Particle float
    document.querySelectorAll('.hm-particle').forEach((pt, i) => {
      gsap.to(pt, {
        y: -7 - i * 2, x: i % 2 === 0 ? 4 : -4,
        duration: 2.5 + i * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.25,
      })
    })

    // ── Mouse parallax ────────────────────────────────
    const onMouse = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 38
      const y = (e.clientY / window.innerHeight - 0.5) * 22
      gsap.to('.hm-orb-1', { x: x * 1.7, y: y * 1.7, duration: 2, ease: 'power2.out', overwrite: 'auto' })
      gsap.to('.hm-orb-2', { x: -x, y: -y, duration: 2.5, ease: 'power2.out', overwrite: 'auto' })
      gsap.to('#hm-grid',  { x: x * 0.3, y: y * 0.3, duration: 2, ease: 'power2.out', overwrite: 'auto' })
    }
    window.addEventListener('mousemove', onMouse)

    // ── SCROLL-DRIVEN MORPH ───────────────────────────
    const driver = document.getElementById('hm-driver')
    if (!driver) return

    ScrollTrigger.create({
      trigger: driver,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress

        // Status bar
        gsap.set('#hm-status', { scaleX: p })

        // Phase dots
        const phase = Math.floor(p * 4)
        document.querySelectorAll('.hm-ph-dot').forEach((d, i) => {
          d.classList.toggle('active', i === Math.min(phase, 3))
        })

        // ─ P0→0.18: Avatar clip circle expand
        if (p <= 0.2) {
          const t = p / 0.18
          const ease = 1 - Math.pow(1 - Math.min(t, 1), 3)
          gsap.set('#hm-frame', {
            clipPath: `circle(${ease * 55}% at 50% 50%)`,
            scale: 1.35 - ease * 0.35,
          })
          gsap.set('#hm-scroll', { opacity: Math.max(0, 1 - t * 5) })
        }

        // ─ P0.1→0.28: Rings burst
        if (p >= 0.08) {
          const t = Math.min(1, (p - 0.08) / 0.2)
          const e = 1 - Math.pow(1 - t, 2)
          document.querySelectorAll('.hm-ring').forEach((r, i) => {
            gsap.set(r, { scale: e - i * 0.015, opacity: e * (1 - i * 0.2) })
          })
          gsap.set('#hm-ring-dot', { scale: e, opacity: e })
        }

        // ─ P0.18→0.4: Name chars cascade
        if (p >= 0.18) {
          const t = (p - 0.18) / 0.22
          nameChars.forEach((ch, i) => {
            const ct = Math.max(0, Math.min(1, (t * nameChars.length - i * 0.55) / 1.4))
            const ce = 1 - Math.pow(1 - ct, 4)
            gsap.set(ch, { y: (1 - ce) * 90, opacity: ce, rotateX: (1 - ce) * -55 })
          })
        }

        // ─ P0.33→0.52: Title shimmer in
        if (p >= 0.31) {
          const t = (p - 0.31) / 0.21
          titleChars.forEach((ch, i) => {
            const ct = Math.max(0, Math.min(1, (t * titleChars.length - i * 0.38) / 1.1))
            const ce = 1 - Math.pow(1 - ct, 3)
            gsap.set(ch, { y: (1 - ce) * 35, opacity: ce, scale: 0.6 + ce * 0.4 })
          })
        }

        // ─ P0.4: Divider line
        if (p >= 0.4) {
          const t = Math.min(1, (p - 0.4) / 0.15)
          gsap.set('#hm-divider', { width: `${t * 220}px` })
        }

        // ─ P0.48: Tagline
        if (p >= 0.46) {
          const t = Math.min(1, (p - 0.46) / 0.16)
          gsap.set('#hm-tagline', { opacity: t, y: (1 - t) * 20 })
        }

        // ─ P0.56: CTAs
        if (p >= 0.54) {
          const t = Math.min(1, (p - 0.54) / 0.14)
          gsap.set('#hm-cta', { opacity: t, y: (1 - t) * 20 })
        }

        // ─ P0.6: Floating tags
        if (p >= 0.58) {
          const t = Math.min(1, (p - 0.58) / 0.18)
          const e = 1 - Math.pow(1 - t, 3)
          document.querySelectorAll('.hm-float-tag').forEach((tag) => {
            gsap.set(tag, { opacity: e, x: 0 })
          })
        }

        // ─ P0.68: HUD + Tech morph
        if (p >= 0.66) {
          const t = Math.min(1, (p - 0.66) / 0.16)
          gsap.set('#hm-hud',  { opacity: t })
          gsap.set('#hm-scan', { opacity: t * 0.45 })
          gsap.set('#hm-hex',  { opacity: t * 0.55 })
          const sat  = 1.15 - t * 0.32
          const hue  = t * 18
          const bri  = 1.08 + t * 0.07
          const cont = 1.1 + t * 0.14
          gsap.set('#hm-img', {
            filter: `brightness(${bri}) contrast(${cont}) saturate(${sat}) hue-rotate(${hue}deg)`
          })
        }

        // ─ P0.74: Particles burst
        if (p >= 0.72) {
          const t = Math.min(1, (p - 0.72) / 0.16)
          document.querySelectorAll('.hm-particle').forEach((pt, i) => {
            const pt2 = Math.max(0, Math.min(1, t - i * 0.06))
            gsap.set(pt, { scale: pt2 * 1.4, opacity: pt2 * 0.75 })
          })
        }

        // ─ P0.85→1: Avatar subtle scale up
        if (p >= 0.82) {
          const t = Math.min(1, (p - 0.82) / 0.18)
          gsap.set('#hm-avatar-wrap', { scale: 1 + t * 0.06 })
        }
      }
    })

    return () => {
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <>
      {/* Top progress bar */}
      <div id="hm-status" className="hm-status-bar" />

      {/* Phase indicator */}
      <div className="hm-phase-indicator">
        {[0,1,2,3].map(i => <div key={i} className={`hm-ph-dot ${i===0?'active':''}`} />)}
      </div>

      {/* Tall scroll driver */}
      <div id="hm-driver" ref={wrapRef} className="hm-driver">

        {/* STICKY SCENE */}
        <div ref={sceneRef} id="hm-scene" className="hm-scene">
          <div id="hm-grid" className="hm-grid" />
          <div className="hm-orb hm-orb-1" />
          <div className="hm-orb hm-orb-2" />
          <div className="hm-orb hm-orb-3" />

          <div className="hm-center">

            {/* ── AVATAR ── */}
            <div id="hm-avatar-wrap" className="hm-avatar-wrap">
              {/* Rings */}
              <div className="hm-ring hm-ring-3" />
              <div className="hm-ring hm-ring-2" />
              <div className="hm-ring hm-ring-1">
                <div id="hm-ring-dot" className="hm-ring-dot" />
              </div>

              {/* Particles */}
              {[
                { s:'top:12%;left:14%' }, { s:'top:18%;right:11%' },
                { s:'bottom:14%;left:18%' }, { s:'bottom:10%;right:16%' },
                { s:'top:48%;left:4%' }, { s:'top:48%;right:4%' },
              ].map((pt, i) => (
                <div key={i} className="hm-particle" style={Object.fromEntries(pt.s.split(';').filter(Boolean).map(p => p.split(':')))} />
              ))}

              {/* Photo frame */}
              <div id="hm-frame" className="hm-frame">
                <img id="hm-img" className="hm-img" src={avatarImg} alt="Phạm Tiến Tâm" />
                <div id="hm-scan" className="hm-scan" />
                <div id="hm-hex"  className="hm-hex" />
              </div>

              {/* HUD corners */}
              <div id="hm-hud" className="hm-hud">
                <div className="hm-hud-corner hm-tl" />
                <div className="hm-hud-corner hm-tr" />
                <div className="hm-hud-corner hm-bl" />
                <div className="hm-hud-corner hm-br" />
              </div>

              {/* Floating tags */}
              <div id="hm-tag-l" className="hm-float-tag hm-tag-l" data-dir="left">
                <span className="hm-tdot hm-tdot-c" />
                <span>HaUI · CNTT</span>
              </div>
              <div id="hm-tag-r" className="hm-float-tag hm-tag-r" data-dir="right">
                <span className="hm-tdot hm-tdot-i" />
                <span>3+ năm kinh nghiệm</span>
              </div>
            </div>
            {/* ── END AVATAR ── */}

            {/* ── NAME BLOCK ── */}
            <div className="hm-name-block">
              <span id="hm-name"  className="hm-name-main"  aria-label="Phạm Tiến Tâm" />
              <div  id="hm-divider" className="hm-divider" />
              <span id="hm-title" className="hm-name-title" aria-label="Biến ý tưởng kinh doanh thành phần mềm" />

              <p id="hm-tagline" className="hm-tagline">
                Tôi giúp doanh nghiệp xây dựng <strong>phần mềm quản lý</strong>,{' '}
                <strong>website</strong> kể chuyện thương hiệu và <strong>hệ thống tự động hoá</strong>{' '}
                tạo ra giá trị thực tế.
              </p>

              <div id="hm-cta" className="hm-cta">
                <a href="#portfolio" className="btn btn-primary">Xem dự án →</a>
                <a href="#contact"   className="btn btn-secondary">Liên hệ tư vấn</a>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div id="hm-scroll" className="hm-scroll-hint">
            <div className="hm-scroll-line" />
            <span className="hm-scroll-txt">scroll</span>
          </div>
        </div>

      </div>
    </>
  )
}
