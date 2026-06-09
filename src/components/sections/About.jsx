import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

const stats = [
  { num: 50, suffix: 2, label: 'Dự án hoàn thành' },
  { num: 20, suffix: 2, label: 'Khách hàng' },
  { num: 1, suffix: 3, label: 'Năm kinh nghiệm' },
  { num: 100, suffix: 100, label: 'Hỗ trợ toàn quốc' },
]

const skills = [
  { name: 'ERP & Quản lý doanh nghiệp', level: 80 },
  { name: 'Web Development (React/Vue/Python)', level: 88 },
  { name: 'Phân tích nghiệp vụ', level: 85 },
  { name: 'Thuật toán và cấu trúc dữ liệu', level: 80 },
  { name: 'Database Design', level: 87 },
  { name: 'UI/UX Design', level: 82 },
]

const techStack = ['React JS', 'Python', 'Vue JS', 'Data Analysis', 'PostgreSQL', 'MySQL', 'Docker', 'Git', 'Docker', 'Algorithms']

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── AVATAR: Cinematic scroll reveal ──────────────────
      // Phase 1: Avatar appears clipped from centre expanding outward
      const avatarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-avatar-scene',
          start: 'top 75%',
          end: 'top 30%',
          scrub: 1.2,
        }
      })
      avatarTl
        .fromTo('.avatar-photo-mask', {
          clipPath: 'circle(0% at 50% 50%)',
          scale: 1.4,
          rotation: -8,
        }, {
          clipPath: 'circle(52% at 50% 50%)',
          scale: 1,
          rotation: 0,
          ease: 'power2.out',
          duration: 1,
        })
        .fromTo('.avatar-ring-1', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: 'back.out(2)', duration: 0.5 }, 0.4)
        .fromTo('.avatar-ring-2', { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.5, ease: 'back.out(2)', duration: 0.5 }, 0.55)
        .fromTo('.avatar-ring-3', { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.25, ease: 'back.out(2)', duration: 0.5 }, 0.7)
        .fromTo('.avatar-status-badge', { y: 30, opacity: 0, scale: 0.7 }, { y: 0, opacity: 1, scale: 1, ease: 'back.out(2)', duration: 0.5 }, 0.85)
        // .fromTo('.avatar-floating-tag', { opacity: 0, x: (i) => i === 0 ? -40 : 40, scale: 0.8 }, { opacity: 1, x: 0, scale: 1, stagger: 0.1, ease: 'power3.out', duration: 0.4 }, 0.9)
       gsap.fromTo('.avatar-floating-tag',
  { x: (i) => i === 0 ? -40 : 40, scale: 0.8, opacity: 1 },  // thêm opacity: 1
  { x: 0, scale: 1, opacity: 1, stagger: 0.1, ease: 'power3.out', duration: 0.6, delay: 0.3 }
)
      // ── Left content: staggered reveal ───────────────────
      gsap.fromTo('.reveal-item',
        { opacity: 0, y: 50 },
        {
          scrollTrigger: { trigger: '.about-left', start: 'top 78%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          immediateRender: false,
        }
      )

      // ── Skill bars: scrub animation ───────────────────────
      gsap.fromTo('.skill-fill',
        { scaleX: 0 },
        {
          scrollTrigger: { trigger: '.about-skills', start: 'top 82%', end: 'bottom 60%', scrub: 0.8, toggleActions: 'play reverse none none' },
          scaleX: 1,
          transformOrigin: 'left center',
          stagger: 0.08,
          ease: 'power2.out',
          immediateRender: false,
        }
      )

      // ── Tech tags: burst in ───────────────────────────────
      gsap.fromTo('.tech-tag', {
        opacity: 0,
        scale: 0,
        y: 20,
      }, {
        scrollTrigger: {
          trigger: '.tech-stack-row',
          start: 'top 88%',
          toggleActions: 'play reverse none none',
        },
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'back.out(2)',
        immediateRender: false,
      })

      // ── Stats: counter + fade up ──────────────────────────
      stats.forEach((stat, i) => {
        const el = document.querySelector(`.stat-count-${i}`)
        if (!el) return
        gsap.from({ val: 0 }, {
          scrollTrigger: { trigger: '.about-stats-grid', start: 'top 85%', toggleActions: 'play reverse none none' },
          val: stat.num,
          duration: 1.8,
          delay: i * 0.15,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = Math.round(this.targets()[0].val) + stat.suffix
          },
        })
      })

      // ── Avatar: continuous floating ────────────────────────
      gsap.to('.avatar-photo-mask', {
        y: -10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.avatar-ring-1', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      })
      gsap.to('.avatar-ring-2', {
        rotation: -360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      })

      // ── Floating tags: bob ────────────────────────────────
      gsap.to('.avatar-floating-tag:nth-child(1)', {
        y: -8, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
      })
      gsap.to('.avatar-floating-tag:nth-child(2)', {
        y: 8, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.8,
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="about section-gap">
      <div className="container about-grid">

        {/* ── LEFT ── */}
        <div className="about-left">
          <div className="section-label reveal-item">Về tôi</div>

          <h2 className="about-title reveal-item">
            Freelance Software Developer
          </h2>

          <p className="about-desc reveal-item">
            Xin chào! Tôi là <strong>Phạm Tiến Tâm</strong>, 24 tuổi — tốt nghiệp
            <strong> Đại học Công Nghiệp Hà Nội</strong>, Khoa Công Nghệ Thông Tin.
          </p>
          <p className="about-desc reveal-item">
            Tôi có hơn <strong>3 năm kinh nghiệm</strong> làm việc tại <strong>NTQ Solution</strong>, một trong những công ty công nghệ hàng đầu trong lĩnh vực phát triển phần mềm. Trong quá trình đó, tôi đã tham gia xây dựng và phát triển nhiều dự án <strong>Product</strong> và <strong>Outsource</strong> cho khách hàng trong và ngoài nước, từ các hệ thống quản lý doanh nghiệp, nền tảng thương mại điện tử đến các giải pháp chuyển đổi số quy mô lớn.

            Những trải nghiệm thực tế này giúp tôi không chỉ thành thạo về mặt kỹ thuật mà còn hiểu rõ cách phân tích nghiệp vụ, tối ưu quy trình vận hành và chuyển hóa yêu cầu kinh doanh thành các giải pháp phần mềm hiệu quả. Tôi luôn hướng đến việc xây dựng những sản phẩm có giá trị thực tiễn, giúp doanh nghiệp nâng cao hiệu suất làm việc, giảm chi phí vận hành và tạo nền tảng cho sự phát triển bền vững.
          </p>
          <div className="about-desc reveal-item">
          <p>
            Hiện tại, tôi nhận tư vấn và phát triển các giải pháp phần mềm cho doanh nghiệp, cơ sở sản xuất vừa và nhỏ:
          </p>

          <ul className="about-services">
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm quản lý bán hàng và chăm sóc khách hàng (CRM)</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm quản lý kho và tồn kho</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm quản lý sản xuất</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm chấm công và tính lương</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm quản lý quỹ và công nợ</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Phần mềm quản lý nhân sự (HRM)</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Hệ thống ERP theo quy trình riêng của doanh nghiệp</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Website doanh nghiệp</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Website quảng bá thương hiệu</span></li>
            <li className="highlight-item"> <span className="highlight-check">✓</span> <span>Dashboard báo cáo và phân tích dữ liệu</span></li>
          </ul>

          <p>
            Mục tiêu của tôi là xây dựng những giải pháp <em>đơn giản, hiệu quả và phù hợp với thực tế vận hành</em>, giúp doanh nghiệp tiết kiệm thời gian, giảm chi phí và nâng cao hiệu suất làm việc.
          </p>
        </div>

          {/* Skills */}
          <div className="about-skills reveal-item">
            <p className="skills-label">Chuyên môn</p>
            {skills.map(s => (
              <div key={s.name} className="skill-item">
                <div className="skill-meta">
                  <span className="skill-name">{s.name}</span>
                  <span className="skill-pct">{s.level}%</span>
                </div>
                <div className="skill-track">
                  <div className="skill-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div className="tech-stack-row reveal-item">
            <p className="skills-label">Tech stack</p>
            <div className="tech-tags">
              {techStack.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="about-right">

          {/* Avatar scene */}
          <div className="about-avatar-scene">
            {/* Rings */}
            <div className="avatar-ring avatar-ring-1" />
            <div className="avatar-ring avatar-ring-2" />
            <div className="avatar-ring avatar-ring-3" />

            {/* Photo mask */}
            <div className="avatar-photo-mask">
              <div className="avatar-photo-inner">
                <div className="avatar-photo-bg" />
                <div className="avatar-initials-big">PTT</div>
                <div className="avatar-photo-shine" />
              </div>
            </div>

            {/* Floating tags */}
            <div className="avatar-floating-tag tag-left">
              <span className="tag-icon">🎓</span>
              <span>HaUI · CNTT</span>
            </div>
            <div className="avatar-floating-tag tag-right">
              <span className="tag-icon">⚡</span>
              <span>3+ năm kinh nghiệm</span>
            </div>

            {/* Status */}
            <div className="avatar-status-badge">
              <span className="avatar-badge-dot" />
              <span>Sẵn sàng nhận dự án</span>
            </div>
          </div>

          {/* Stats grid */}
          <div className="about-stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-card glass">
                <span className={`stat-num stat-count-${i}`}>0{s.suffix}</span>
                <span className="stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
