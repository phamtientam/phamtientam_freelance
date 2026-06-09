import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
// import { AVATAR_SRC } from '../../../imgs/avt.jpg'
import avatarImg from '../../imgs/avt.jpg'
import './HeroMorph.css'

function splitCharsInto(el, text) {
  if (!el) return []
  el.innerHTML = ''
  const chars = []

  text.split(' ').forEach((word, wi, words) => {
    const wordWrap = document.createElement('span')
    wordWrap.className = 'hm-word'

    word.split('').forEach(ch => {
      const span = document.createElement('span')
      span.className = 'hm-char'
      span.textContent = ch
      wordWrap.appendChild(span)
      chars.push(span)
    })

    el.appendChild(wordWrap)
    if (wi < words.length - 1) {
      el.appendChild(document.createTextNode(' '))
    }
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
      gsap.set(tag, { opacity: 1, x: dir })
    })
    gsap.set(nameChars,            { y: 90, opacity: 0, rotateX: -55, transformOrigin: 'top center' })
    gsap.set(titleChars,           { y: 35, opacity: 0, scale: 0.6 })
    gsap.set('#hm-divider',        { width: 0 })
    gsap.set(['#hm-tagline','#hm-cta','#hm-scroll'], { opacity: 0, y: 22 })
    gsap.set('.hm-particle',       { scale: 0, opacity: 0 })
    gsap.set('#hm-scan',           { opacity: 0 })
    gsap.set('#hm-hex',            { opacity: 0 })
    gsap.set('#hm-hud',            { opacity: 0 })

    // ── Orbs entrance and hero intro ─────────────────
    const introTl = gsap.timeline({ delay: 0.3 })
    introTl.from(['.hm-orb'], { scale: 0, opacity: 0, duration: 2.2, stagger: 0.35, ease: 'power4.out' }, 0)
    introTl.to('#hm-frame', { clipPath: 'circle(55% at 50% 50%)', scale: 1, duration: 1.1, ease: 'power4.out' }, 0.35)
    introTl.to(['.hm-ring'], { scale: 1, opacity: 1, duration: 0.9, ease: 'power4.out' }, 0.5)
    introTl.to('#hm-ring-dot', { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2)' }, 0.75)
    introTl.to(nameChars, { y: 0, opacity: 1, rotateX: 0, duration: 0.9, ease: 'power4.out', stagger: 0.02 }, 0.9)
    introTl.to(titleChars, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power4.out', stagger: 0.02 }, 1.15)
    introTl.to('#hm-divider', { width: '220px', duration: 0.7, ease: 'power3.out' }, 1.35)
    introTl.to('#hm-tagline', { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 1.55)
    introTl.to('#hm-cta', { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 1.75)
    introTl.to('.hm-float-tag', 
      { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out', stagger: 0.06 }, 1.75
    )
    introTl.to('#hm-scroll', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 2.1)

    // Orb float
    gsap.to('.hm-orb-1', { y: -30, x: 14, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.hm-orb-2', { y: 24, x: -18, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 })
    gsap.to('.hm-orb-3', { y: -16, x: 20, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1 })

    // Avatar float (after it appears)
    gsap.to('#hm-avatar-wrap', { y: -10, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 5 })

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

    return () => {
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return (
    <>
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
