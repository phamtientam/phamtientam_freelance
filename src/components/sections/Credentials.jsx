import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Credentials.css'

const credentials = [
  {
    type: 'degree',
    icon: '🎓',
    title: 'Cử nhân Công nghệ Thông tin',
    issuer: 'Đại học Công nghiệp Hà Nội (HaUI)',
    year: '2020 – 2024',
    gpa: 'GPA: 3.4 / 4.0',
    desc: 'Chuyên ngành Công nghệ Thông tin. Trong quá trình học tập tập trung vào phát triển phần mềm, cơ sở dữ liệu, phân tích hệ thống và xây dựng các ứng dụng phục vụ doanh nghiệp.',
    badge: 'Tốt nghiệp',
    color: '#6366f1',
    accentBg: 'rgba(99,102,241,0.08)',
  },
  {
    type: 'experience',
    icon: '💼',
    title: 'Software Developer',
    issuer: 'NTQ Solution',
    year: '2022 – 2025',
    gpa: '3+ năm kinh nghiệm',
    desc: 'Tham gia phát triển các dự án Product và Outsource cho khách hàng trong nhiều lĩnh vực. Thực hiện phân tích yêu cầu, phát triển tính năng, tối ưu hệ thống và triển khai giải pháp phần mềm doanh nghiệp.',
    badge: 'Professional Experience',
    color: '#22c55e',
    accentBg: 'rgba(34,197,94,0.06)',
  },
  {
    type: 'specialization',
    icon: '⚙️',
    title: 'Chuyên môn phát triển hệ thống doanh nghiệp',
    issuer: 'ERP • CRM • HRM • Manufacturing',
    year: '2022 – Hiện tại',
    gpa: 'Business Software',
    desc: 'Kinh nghiệm xây dựng phần mềm quản lý bán hàng, kho vận, sản xuất, nhân sự, chấm công và các quy trình vận hành doanh nghiệp trên nền tảng web.',
    badge: 'Enterprise Solutions',
    color: '#f59e0b',
    accentBg: 'rgba(245,158,11,0.06)',
  },
  {
    type: 'technology',
    icon: '🚀',
    title: 'Công nghệ và nền tảng',
    issuer: 'Python • ReactJS • PostgreSQL',
    year: '2022 – Hiện tại',
    gpa: 'Fullstack Development',
    desc: 'Phát triển ứng dụng web với Python, ReactJS, PostgreSQL, Docker và các công nghệ hiện đại nhằm xây dựng hệ thống ổn định, dễ mở rộng và đáp ứng nhu cầu thực tế của doanh nghiệp.',
    badge: 'Fullstack Developer',
    color: '#00e5ff',
    accentBg: 'rgba(0,229,255,0.06)',
  },
]

export default function Credentials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Header slide up
      gsap.fromTo('.cred-header > *',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: { trigger: '.cred-header', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Cards: alternating left/right reveal
      const cards = document.querySelectorAll('.cred-card')
      cards.forEach((card, i) => {
        const fromX = i % 2 === 0 ? -60 : 60
        gsap.fromTo(card,
          { opacity: 0, x: fromX, y: 30, scale: 0.96 },
          {
            scrollTrigger: { trigger: card, start: 'top 87%', toggleActions: 'play reverse none none' },
            opacity: 1, x: 0, y: 0, scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            immediateRender: false,
          }
        )
      })

      // Diploma card: 3D flip on scroll enter
      const diploma = document.querySelector('.cred-card--degree')
      if (diploma) {
        gsap.fromTo(diploma, {
          opacity: 0,
          rotateY: -25,
          rotateX: 8,
          z: -80,
        }, {
          scrollTrigger: {
            trigger: diploma,
            start: 'top 83%',
            toggleActions: 'play reverse none none',
          },
          opacity: 1,
          rotateY: 0,
          rotateX: 0,
          z: 0,
          duration: 1.2,
          ease: 'power4.out',
          immediateRender: false,
        })
      }

      // Badge pop-in
      gsap.fromTo('.cred-badge',
        { scale: 0, opacity: 0 },
        {
          scrollTrigger: { trigger: '.cred-grid', start: 'top 80%', toggleActions: 'play reverse none none' },
          scale: 1, opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'back.out(2)',
          delay: 0.3,
          immediateRender: false,
        }
      )

      // Timeline line draw
      gsap.fromTo('.cred-timeline-line',
        { scaleY: 0 },
        {
          scrollTrigger: { trigger: '.cred-grid', start: 'top 70%', end: 'bottom 80%', scrub: 1, toggleActions: 'play reverse none none' },
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          immediateRender: false,
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="credentials" className="credentials section-gap">
      <div className="container">
        <div className="cred-header">
          <div className="section-label">Bằng cấp & Chứng chỉ</div>
          <h2 className="cred-title">
            Nền tảng học thuật{' '}
            <span className="gradient-text">& Thành tích</span>
          </h2>
          <p className="cred-sub">
            Hành trình học tập và những chứng nhận năng lực chuyên môn.
          </p>
        </div>

        <div className="cred-layout">
          <div className="cred-timeline-line" />
          <div className="cred-grid">
            {credentials.map((c, i) => (
              <div
                key={i}
                className={`cred-card glass cred-card--${c.type}`}
                style={{ '--accent-color': c.color, '--accent-bg': c.accentBg }}
              >
                {/* Top row */}
                <div className="cred-card-top">
                  <div className="cred-icon-wrap" style={{ background: c.accentBg, borderColor: c.color + '33' }}>
                    <span className="cred-icon">{c.icon}</span>
                  </div>
                  <div className="cred-meta-right">
                    <span className="cred-year">{c.year}</span>
                    <span className="cred-badge" style={{ background: c.accentBg, color: c.color, borderColor: c.color + '40' }}>
                      {c.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="cred-content">
                  <h3 className="cred-card-title">{c.title}</h3>
                  <p className="cred-issuer">
                    <span className="issuer-dot" style={{ background: c.color }} />
                    {c.issuer}
                  </p>
                  <p className="cred-gpa">{c.gpa}</p>
                  <p className="cred-desc">{c.desc}</p>
                </div>

                {/* Accent bar bottom */}
                <div className="cred-bottom-bar" style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
