import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Services.css'

const services = [
  { icon: '⚙️', title: 'Phần mềm quản lý doanh nghiệp', desc: 'Hệ thống quản lý toàn diện được thiết kế theo quy trình thực tế của từng doanh nghiệp.', tags: ['ERP', 'CRM', 'Custom'], accent: 'cyan', num: '01' },
  { icon: '📦', title: 'Quản lý kho & sản xuất', desc: 'Theo dõi nguyên liệu, thành phẩm, định mức sản xuất và lịch sử xuất nhập kho chính xác.', tags: ['WMS', 'BOM', 'MES'], accent: 'indigo', num: '02' },
  { icon: '💰', title: 'Quản lý bán hàng & kế toán', desc: 'Quản lý đơn hàng, khách hàng, doanh thu và tích hợp kế toán tự động giảm sai sót.', tags: ['POS', 'Invoice', 'Finance'], accent: 'purple', num: '03' },
  { icon: '🌐', title: 'Website doanh nghiệp', desc: 'Website chuyên nghiệp, tốc độ cao, tối ưu SEO và trải nghiệm người dùng chuẩn 2024.', tags: ['SEO', 'CMS', 'Responsive'], accent: 'cyan', num: '04' },
  { icon: '📈', title: 'Landing Page Marketing', desc: 'Trang đích chuyển đổi cao, thiết kế đẹp mắt, tích hợp form, tracking và Zalo OA.', tags: ['Conversion', 'Tracking', 'Zalo'], accent: 'indigo', num: '05' },
  { icon: '🤖', title: 'Tự động hóa quy trình', desc: 'Tự động hoá báo cáo, thông báo, xử lý dữ liệu và các tác vụ lặp lại tốn thời gian.', tags: ['Automation', 'API', 'Bot'], accent: 'purple', num: '06' },
  { icon: '📊', title: 'Dashboard & Báo cáo', desc: 'Dashboard trực quan, báo cáo tự động gửi email và phân tích dữ liệu kinh doanh.', tags: ['BI', 'Charts', 'Email'], accent: 'cyan', num: '07' },
  {
  icon: '💡',
  title: 'Giải pháp hỗ trợ đưa ra quyết định',
  desc: 'Xây dựng hệ thống phân tích dữ liệu và báo cáo quản trị, giúp doanh nghiệp theo dõi hiệu suất hoạt động, nhận diện xu hướng và đưa ra các quyết định dựa trên dữ liệu thực tế.',
  tags: ['BI', 'Analytics', 'KPI'],
  accent: 'indigo',
  num: '08'
}
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header: mask reveal
      gsap.fromTo('.services-header > *',
        { opacity: 0, y: 50 },
        {
          scrollTrigger: { trigger: '.services-header', start: 'top 82%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Cards: wave stagger from bottom-left
      gsap.fromTo('.service-card',
        { opacity: 0, y: 70, scale: 0.9, rotateX: 10 },
        {
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%', end: 'bottom 60%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, scale: 1, rotateX: 0,
          duration: 0.65,
          stagger: { each: 0.07, from: 'start', grid: 'auto' },
          ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Number: scrub counter feel
      gsap.fromTo('.card-num',
        { opacity: 0, x: -20 },
        {
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%', toggleActions: 'play reverse none none' },
          opacity: 1, x: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.3,
          immediateRender: false,
        }
      )

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="services section-gap">
      <div className="container">
        <div className="services-header">
          <div className="section-label">Dịch vụ</div>
          <h2 className="services-title">
            Giải pháp phần mềm{' '}
            <span className="gradient-text">toàn diện</span>
          </h2>
          <p className="services-sub">
            Từ ý tưởng đến triển khai — phần mềm phù hợp với nghiệp vụ thực tế của bạn.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className={`service-card service-card--${s.accent}`}>
              <div className="card-num">{s.num}</div>
              <div className="card-icon">{s.icon}</div>
              <h3 className="card-title">{s.title}</h3>
              <p className="card-desc">{s.desc}</p>
              <div className="card-tags">
                {s.tags.map(t => <span key={t} className="card-tag">{t}</span>)}
              </div>
              <div className="card-cta-row">
                <a href="#contact" className="card-cta-link">Tư vấn ngay →</a>
              </div>
              <div className="card-hover-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
