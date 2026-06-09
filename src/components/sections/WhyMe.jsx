import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './WhyMe.css'

const advantages = [
  {
    icon: '🧠',
    title: 'Hiểu nghiệp vụ sâu',
    desc: 'Không chỉ viết code — tôi tư vấn giải pháp phù hợp với quy trình thực tế của doanh nghiệp bạn.',
  },
  {
    icon: '🎯',
    title: 'Phát triển theo yêu cầu',
    desc: 'Phần mềm được xây dựng 100% theo đặc thù nghiệp vụ của bạn, không phải theo khuôn mẫu cứng nhắc.',
  },
  {
    icon: '💡',
    title: 'Chi phí tối ưu',
    desc: 'Không qua trung gian, không overhead dự án lớn — bạn nhận được giá trị thực tế với chi phí hợp lý.',
  },
  {
    icon: '🔧',
    title: 'Hỗ trợ lâu dài',
    desc: 'Sau bàn giao, tôi vẫn đồng hành: vá lỗi, nâng cấp tính năng và hỗ trợ kỹ thuật khi cần.',
  },
  {
    icon: '⚡',
    title: 'Công nghệ hiện đại',
    desc: 'Stack công nghệ mới nhất đảm bảo hiệu năng cao, dễ bảo trì và mở rộng theo sự phát triển của bạn.',
  },
  {
    icon: '🔒',
    title: 'Bảo mật dữ liệu',
    desc: 'Dữ liệu kinh doanh của bạn được bảo mật đúng chuẩn: mã hóa, phân quyền và backup tự động.',
  },
]

export default function WhyMe() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.whyme-header > *',
        { opacity: 0, y: 50 },
        {
          scrollTrigger: { trigger: '.whyme-header', start: 'top 82%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Cards: checkerboard reveal
      document.querySelectorAll('.why-card').forEach((card, i) => {
        const row = Math.floor(i / 3)
        const col = i % 3
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 40,
            x: col % 2 === 0 ? -20 : 20,
            scale: 0.94,
          },
          {
            scrollTrigger: { trigger: card, start: 'top 88%' },
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.65,
            delay: (row * 0.1) + (col * 0.05),
            ease: 'power3.out',
            immediateRender: false,
          }
        )
      })

      // Icon bounce on reveal
      gsap.fromTo('.why-icon',
        { scale: 0, rotation: -20 },
        {
          scrollTrigger: { trigger: '.why-grid', start: 'top 80%', toggleActions: 'play reverse none none' },
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'back.out(2)',
          delay: 0.2,
          immediateRender: false,
        }
      )

      gsap.fromTo('.why-cta-box',
        { opacity: 0, y: 40, scale: 0.97 },
        {
          scrollTrigger: { trigger: '.why-cta-box', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out',
          immediateRender: false,
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why" className="whyme section-gap">
      <div className="container">
        <div className="whyme-header">
          <div className="section-label">Vì sao chọn tôi</div>
          <h2 className="whyme-title">
            Bạn nhận được gì khi{' '}
            <span className="gradient-text">làm việc cùng tôi</span>
          </h2>
        </div>

        <div className="why-grid">
          {advantages.map((a, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{a.icon}</div>
              <div className="why-body">
                <h3 className="why-title">{a.title}</h3>
                <p className="why-desc">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA box */}
        <div className="why-cta-box glass">
          <div className="cta-box-left">
            <h3 className="cta-box-title">
              Sẵn sàng bắt đầu dự án của bạn?
            </h3>
            <p className="cta-box-sub">
              Tư vấn miễn phí 30 phút — không cam kết, không áp lực.
              Cùng nhau tìm ra giải pháp phù hợp nhất.
            </p>
          </div>
          <div className="cta-box-actions">
            <a href="#contact" className="btn btn-primary">Liên hệ ngay</a>
            <a href="#contact" className="btn btn-secondary">Nhận báo giá</a>
          </div>
        </div>
      </div>
    </section>
  )
}
