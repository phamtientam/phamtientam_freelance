import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Projects.css'

const projects = [
  {
    id: '01',
    title: 'Hệ thống quản lý sản xuất chè',
    category: 'Manufacturing ERP',
    desc: 'Quản lý toàn bộ quy trình từ nguyên liệu đầu vào, sản xuất, đóng gói đến xuất kho. Tích hợp theo dõi chất lượng và truy xuất nguồn gốc.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    color: '#00e5ff',
    metrics: { users: '50+', uptime: '99.9%', saved: '40%' },
  },
  {
    id: '02',
    title: 'Hệ thống quản lý kho',
    category: 'Inventory WMS',
    desc: 'Theo dõi tồn kho real-time, cảnh báo hàng sắp hết, quản lý nhà cung cấp và tự động tạo đề xuất nhập hàng.',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'RFID'],
    color: '#6366f1',
    metrics: { items: '10k+', accuracy: '99.5%', time: '-60%' },
  },
  {
    id: '03',
    title: 'Website thương hiệu sản phẩm',
    category: 'Brand Website',
    desc: 'Website thương hiệu cao cấp với thiết kế độc đáo, tích hợp blog, catalogue sản phẩm và form liên hệ.',
    stack: ['Next.js', 'Tailwind', 'Sanity CMS'],
    color: '#a855f7',
    metrics: { speed: '98/100', seo: 'Top 3', traffic: '+200%' },
  },
  {
    id: '04',
    title: 'Landing Page bán hàng',
    category: 'Marketing Page',
    desc: 'Trang đích chuyển đổi cao cho sản phẩm FMCG với hiệu ứng đẹp, video nền và tích hợp Zalo OA.',
    stack: ['HTML', 'GSAP', 'PHP', 'MySQL'],
    color: '#f59e0b',
    metrics: { conversion: '8.5%', leads: '500+/mo', roi: '3.2x' },
  },
  {
    id: '05',
    title: 'Hệ thống ERP doanh nghiệp',
    category: 'Full ERP',
    desc: 'Hệ thống ERP toàn diện: HR, tài chính, mua hàng, bán hàng, kho — tích hợp hoàn toàn trên một nền tảng.',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'Docker'],
    color: '#22c55e',
    metrics: { modules: '12', users: '200+', depts: '8' },
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.projects-header',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: { trigger: '.projects-header', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Cards stagger reveal
      gsap.fromTo('.project-card',
        { opacity: 0, y: 60, scale: 0.93 },
        {
          scrollTrigger: { trigger: '.projects-track', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, scale: 1,
          duration: 0.8, stagger: 0.12, ease: 'power3.out',
          immediateRender: false,
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="projects section-gap">
      <div className="container">
        <div className="projects-header">
          <div className="section-label">Dự án nổi bật</div>
          <h2 className="projects-title">
            Sản phẩm đã{' '}
            <span className="gradient-text">triển khai thực tế</span>
          </h2>
          <p className="projects-sub">
            Sau quãng thời gian nghỉ việc ở NTQ Solution, tôi đã tập trung phát triển các dự án cá nhân và hợp tác với khách hàng để xây dựng phần mềm thực tế. Dưới đây là một số dự án tiêu biểu mà tôi đã tham gia, mỗi dự án đều là một câu chuyện về cách công nghệ được áp dụng để giải quyết các vấn đề kinh doanh cụ thể và tạo ra giá trị thực sự cho khách hàng.
            Mỗi dự án là một bài toán thực tế được giải quyết bằng công nghệ phù hợp.
          </p>
        </div>

        <div ref={trackRef} className="projects-track">
          <div className="project-card glass" style={{ '--accent': '#06b6d4' }}>
            <div className="project-card-top">
              <div className="project-num">01</div>
              <div className="project-category">Phần mềm quản lý sản xuất</div>
            </div>

            <div className="project-accent-line" />

            <h3 className="project-title">Quản lý sản xuất cho công ty Sữa</h3>
            <p className="project-desc">Hệ thống quản lý sản xuất chuyên cho doanh nghiệp sữa, hỗ trợ vận hành toàn diện và đảm bảo truy xuất nguồn gốc.</p>

            <ul className="project-features">
              <li>Quản lý nhân viên, chấm công, tính lương</li>
              <li>Quản lý nhập kho, tồn kho</li>
              <li>Quản lý bán hàng, công nợ</li>
              <li>Quản lý sản xuất (lộ trình, công đoạn, công suất)</li>
              <li>Quản lý khách hàng</li>
              <li>Quản lý quỹ (thu - chi)</li>
              <li>Báo cáo và phân tích dữ liệu</li>
            </ul>

            <a href="#contact" className="project-cta">Xem demo sản phẩm →</a>
          </div>

          <div className="project-card glass" style={{ '--accent': '#f59e0b' }}>
            <div className="project-card-top">
              <div className="project-num">02</div>
              <div className="project-category">Website / Landing Page</div>
            </div>

            <div className="project-accent-line" />

            <h3 className="project-title">Website landing page quảng bá thương hiệu sản phẩm</h3>
            <p className="project-desc">Trang đích tối ưu chuyển đổi, thiết kế chuẩn thương hiệu, giới thiệu sản phẩm và thu lead khách hàng.</p>

            <ul className="project-features">
              <li>Thiết kế nhận diện thương hiệu</li>
              <li>Nội dung tối ưu chuyển đổi</li>
              <li>Banner, video nền, minh họa sản phẩm</li>
              <li>Form liên hệ & tích hợp Zalo/Chat</li>
              <li>Tối ưu SEO cơ bản và tốc độ</li>
            </ul>

            <a href="#contact" className="project-cta">Xem demo landing page →</a>
          </div>
        </div>

        <div className="projects-cta-row">
          <a href="#contact" className="btn btn-secondary">
            Xem thêm dự án — liên hệ trực tiếp
          </a>
        </div>
      </div>
    </section>
  )
}
