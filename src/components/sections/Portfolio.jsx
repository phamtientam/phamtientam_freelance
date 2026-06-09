import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Portfolio.css'

const categories = ['Tất cả', 'Phần mềm', 'Website', 'Landing Page', 'ERP']

const works = [
  {
    id: 1,
    title: 'Hệ thống ERP — Công ty Chè Tân Cương',
    category: 'ERP',
    type: 'Phần mềm',
    year: '2024',
    client: 'Chè Tân Cương Xanh',
    status: 'Live',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    desc: 'Hệ thống quản lý toàn diện: sản xuất, kho, bán hàng, kế toán — tích hợp truy xuất nguồn gốc sản phẩm chè.',
    features: ['Quản lý 15+ kho', 'Báo cáo real-time', 'API kế toán', 'App mobile'],
    color: '#00e5ff',
    mockColor: 'linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 100%)',
    icon: '🏭',
    url: '#',
    metrics: { users: '80+', modules: '12', uptime: '99.9%' },
  },
  {
    id: 2,
    title: 'Website Thương Hiệu — Trà Thái Nguyên Premium',
    category: 'Website',
    type: 'Website',
    year: '2024',
    client: 'Trà Thái Nguyên Premium',
    status: 'Live',
    tech: ['Next.js', 'Tailwind', 'Sanity CMS', 'Vercel'],
    desc: 'Website thương hiệu cao cấp với thiết kế tối giản sang trọng, tích hợp blog, catalogue sản phẩm và đặt hàng online.',
    features: ['SEO tối ưu', 'CMS tự quản lý', 'Đặt hàng online', 'Đa ngôn ngữ'],
    color: '#22c55e',
    mockColor: 'linear-gradient(135deg, #0a2010 0%, #1a4020 100%)',
    icon: '🌿',
    url: '#',
    metrics: { traffic: '+180%', seo: 'Top 3', speed: '98/100' },
  },
  {
    id: 3,
    title: 'Phần mềm Quản lý Kho — Siêu thị Lan Hương',
    category: 'Phần mềm',
    type: 'Phần mềm',
    year: '2023',
    client: 'Chuỗi siêu thị Lan Hương',
    status: 'Live',
    tech: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
    desc: 'Hệ thống WMS quản lý 3 kho với tổng hàng hoá 10.000+ SKU, tích hợp máy quét mã vạch và cảnh báo hàng sắp hết.',
    features: ['10k+ SKU', 'Barcode scanner', 'Cảnh báo tồn kho', 'Báo cáo tự động'],
    color: '#6366f1',
    mockColor: 'linear-gradient(135deg, #12103a 0%, #1e1b6b 100%)',
    icon: '📦',
    url: '#',
    metrics: { sku: '10k+', accuracy: '99.5%', saved: '60%' },
  },
  {
    id: 4,
    title: 'Landing Page — Khoá học Online DevMaster',
    category: 'Landing Page',
    type: 'Landing Page',
    year: '2024',
    client: 'DevMaster Academy',
    status: 'Live',
    tech: ['HTML', 'GSAP', 'PHP', 'MySQL'],
    desc: 'Landing page chuyển đổi cao với video nền, testimonials, countdown timer và tích hợp Zalo OA để chăm sóc học viên.',
    features: ['Video hero', 'Countdown timer', 'Zalo OA', 'A/B testing'],
    color: '#f59e0b',
    mockColor: 'linear-gradient(135deg, #2a1500 0%, #4a2a00 100%)',
    icon: '📈',
    url: '#',
    metrics: { conversion: '9.2%', leads: '600+/mo', roi: '4.1x' },
  },
  {
    id: 5,
    title: 'Phần mềm Quản lý Sản xuất — Nhà máy ABC',
    category: 'Phần mềm',
    type: 'Phần mềm',
    year: '2023',
    client: 'Nhà máy Sản xuất ABC',
    status: 'Live',
    tech: ['React', 'Spring Boot', 'PostgreSQL', 'Kafka'],
    desc: 'MES (Manufacturing Execution System) theo dõi lệnh sản xuất, năng suất máy móc, OEE và chất lượng sản phẩm.',
    features: ['Lệnh sản xuất', 'OEE tracking', 'Quality control', 'IoT sensors'],
    color: '#a855f7',
    mockColor: 'linear-gradient(135deg, #1a0a2e 0%, #2d1a50 100%)',
    icon: '⚙️',
    url: '#',
    metrics: { oee: '+25%', defect: '-40%', throughput: '+30%' },
  },
  {
    id: 6,
    title: 'Website — Công ty Tư vấn TechSolution',
    category: 'Website',
    type: 'Website',
    year: '2023',
    client: 'TechSolution Consulting',
    status: 'Live',
    tech: ['Nuxt.js', 'Tailwind', 'Strapi', 'AWS'],
    desc: 'Website corporate cho công ty tư vấn CNTT với blog, portfolio dự án, booking cuộc hẹn và tích hợp CRM.',
    features: ['Blog & SEO', 'Booking system', 'CRM tích hợp', 'Live chat'],
    color: '#00e5ff',
    mockColor: 'linear-gradient(135deg, #050f20 0%, #0d2040 100%)',
    icon: '💼',
    url: '#',
    metrics: { leads: '+220%', bounce: '-35%', sessions: '5k+/mo' },
  },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Tất cả')
  const [active, setActive] = useState(null)
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const filtered = activeFilter === 'Tất cả' ? works : works.filter(w => w.category === activeFilter || w.type === activeFilter)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo('.portfolio-header > *',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: { trigger: '.portfolio-header', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
          immediateRender: false,
        }
      )
      // Filter bar
      gsap.fromTo('.filter-btn',
        { opacity: 0, y: 20, scale: 0.9 },
        {
          scrollTrigger: { trigger: '.filter-bar', start: 'top 90%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.5, ease: 'back.out(2)',
          immediateRender: false,
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Animate grid items on filter change
  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.work-card')
    gsap.from(cards, {
      opacity: 0, y: 30, scale: 0.95, duration: 0.5,
      stagger: 0.07, ease: 'power3.out',
    })
  }, [activeFilter])

  return (
    <section ref={sectionRef} id="portfolio" className="portfolio section-gap">
      <div className="container">
        <div className="portfolio-header">
          <div className="section-label">Portfolio</div>
          <h2 className="portfolio-title">
            <span className="gradient-text">Câu chuyện về phần mềm</span>
          </h2>
          <p className="portfolio-sub">
            Mỗi sản phẩm là bằng chứng thực tế, không chỉ là code, mà là giải pháp tạo ra giá trị cho doanh nghiệp.
          </p>
        </div>

        {/* Storytelling content (replaces project grid) */}
        <div className="story-sections">
          <div className="story-part glass">
            <div className="story-head">
              <div className="section-label">Sở hữu phần mềm</div>
              <h3>1 — Sở hữu phần mềm nội bộ để làm chủ dữ liệu và quy trình vận hành</h3>
            </div>
            <div className="story-body">
              <p>Trong quá trình làm việc tôi thấy hầu hết đơn vị gặp hai vấn đề chính:</p>
              <ul className="story-problems">
                <li>
                  <strong>Quản lý bằng Excel:</strong> dữ liệu rời rạc trên nhiều file, khó truy xuất, dễ sai sót và khiến
                  quy trình vận hành thiếu nhất quán giữa các bộ phận.
                </li>
                <li>
                  <strong>Thuê phần mềm bên thứ ba:</strong> đồng nghĩa dữ liệu kinh doanh, khách hàng và quy trình
                  sản xuất đang nằm trong tay nhà cung cấp — giảm khả năng kiểm soát và phụ thuộc dài hạn.
                </li>
                <li>
                  <strong>Giải pháp:</strong> sở hữu phần mềm nội bộ (ERP/CRM) giúp bạn bảo vệ dữ liệu và quy trình của mình
                  mua một lần, sử dụng dài hạn, và được thiết kế triển khai sát với thực tế vận hành của từng cơ sở.
                  Giúp doanh nghiệp kiểm soát tốt hơn, tự động hoá các bước thủ công và ra quyết định dựa trên dữ liệu tin cậy.
                </li>
              </ul>
            </div>
          </div>

          <div className="story-part glass">
            <div className="story-head">
              <div className="section-label">Chuyển hoá thành Landing Page</div>
              <h3>2 — Biến câu chuyện thành landing page quảng bá sản phẩm</h3>
            </div>
            <div className="story-body">
              <p>
                Sau khi có hệ thống nội bộ, bước tiếp theo là truyền tải giá trị đó tới khách hàng. Một landing page
                được thiết kế tốt không chỉ đẹp mà kể được câu chuyện: mục đích sản phẩm, lợi ích cho người dùng,
                bằng chứng thực tế và một lời kêu gọi hành động rõ ràng.
              </p>
              <p>
                Tôi xây dựng landing page giúp khách hàng hiểu tại sao họ cần sản phẩm, cách sản phẩm giải quyết
                vấn đề và bước tiếp theo để bắt đầu dẫn tới tăng tỷ lệ chuyển đổi và yêu cầu tư vấn.
              </p>
            </div>
          </div>
        </div>

        <div className="portfolio-cta-row">
          <a href="#contact" className="btn btn-primary">Thảo luận về dự án của bạn →</a>
        </div>
      </div>
    </section>
  )
}
