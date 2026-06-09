import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Nguyễn Văn Minh',
    role: 'Giám đốc sản xuất',
    company: 'Chè Tân Cương Xanh',
    avatar: 'NM',
    rating: 5,
    text: 'Hệ thống quản lý sản xuất chè Tiến A xây cho chúng tôi đã thay đổi hoàn toàn cách vận hành nhà máy. Trước đây mất 2 tiếng để lên kế hoạch sản xuất, giờ chỉ cần 10 phút. Đặc biệt tính năng truy xuất nguồn gốc rất hữu ích khi xuất khẩu.',
    tags: ['ERP sản xuất', 'Truy xuất nguồn gốc'],
  },
  {
    name: 'Trần Thị Lan',
    role: 'Chủ chuỗi cửa hàng',
    company: 'Siêu thị mini Lan Hương',
    avatar: 'TL',
    rating: 5,
    text: 'Phần mềm quản lý kho và bán hàng rất dễ dùng, nhân viên học trong nửa ngày là quen ngay. Tôi đặc biệt thích tính năng cảnh báo hàng sắp hết — không còn bị cháy hàng nữa. Tiến A hỗ trợ rất nhiệt tình, gọi là có ngay.',
    tags: ['POS', 'Quản lý kho'],
  },
  {
    name: 'Phạm Đức Hùng',
    role: 'Founder & CEO',
    company: 'Startup F&B HungFood',
    avatar: 'PH',
    rating: 5,
    text: 'Tôi đã thuê nhiều dev trước đây nhưng Tiến A là người đầu tiên thực sự hiểu bài toán kinh doanh của mình, không chỉ viết code theo spec. Landing page anh ấy làm tỷ lệ chuyển đổi đạt 8%, cao gấp đôi so với trang cũ.',
    tags: ['Landing Page', 'Conversion'],
  },
  {
    name: 'Lê Thị Hoa',
    role: 'Kế toán trưởng',
    company: 'Công ty TNHH Hoa Phát',
    avatar: 'LH',
    rating: 5,
    text: 'Hệ thống ERP giúp phòng kế toán giảm 70% thời gian làm báo cáo cuối tháng. Tích hợp với phần mềm kế toán cũ rất mượt mà, không bị mất dữ liệu. Tiến A cũng đào tạo nhóm chúng tôi rất tỉ mỉ và kiên nhẫn.',
    tags: ['ERP', 'Kế toán tích hợp'],
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const intervalRef = useRef(null)

  const goto = (idx) => setActive(idx)

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-header', {
        scrollTrigger: { trigger: '.testimonials-header', start: 'top 85%' },
        opacity: 0, y: 40, duration: 0.7, ease: 'power3.out',
      })

      gsap.from('.testimonial-active', {
        scrollTrigger: { trigger: '.testimonial-active', start: 'top 85%' },
        opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
      })
    }, sectionRef)

    startAuto()

    return () => {
      ctx.revert()
      clearInterval(intervalRef.current)
    }
  }, [])

  // Animate on change
  useEffect(() => {
    const el = document.querySelector('.testimonial-body')
    if (!el) return
    gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
  }, [active])

  const t = testimonials[active]

  return (
    <section ref={sectionRef} id="testimonials" className="testimonials section-gap">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-label">Đánh giá từ khách hàng</div>
          <h2 className="testimonials-title">
            Khách hàng nói gì về{' '}
            <span className="gradient-text">sản phẩm của tôi</span>
          </h2>
        </div>

        <div className="testimonials-main">
          {/* Active card */}
          <div className="testimonial-active glass">
            <div className="testimonial-body">
              <div className="testimonial-rating">
                {'★'.repeat(t.rating)}
              </div>
              <blockquote className="testimonial-quote">
                "{t.text}"
              </blockquote>
              <div className="testimonial-tags">
                {t.tags.map(tag => (
                  <span key={tag} className="t-tag">{tag}</span>
                ))}
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div className="author-info">
                  <span className="author-name">{t.name}</span>
                  <span className="author-meta">{t.role} · {t.company}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dots + nav */}
          <div className="testimonial-nav">
            <div className="t-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === active ? 'active' : ''}`}
                  onClick={() => {
                    clearInterval(intervalRef.current)
                    goto(i)
                    startAuto()
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="t-buttons">
              <button
                className="t-btn"
                onClick={() => {
                  clearInterval(intervalRef.current)
                  goto((active - 1 + testimonials.length) % testimonials.length)
                  startAuto()
                }}
                aria-label="Previous"
              >←</button>
              <button
                className="t-btn"
                onClick={() => {
                  clearInterval(intervalRef.current)
                  goto((active + 1) % testimonials.length)
                  startAuto()
                }}
                aria-label="Next"
              >→</button>
            </div>
          </div>
        </div>

        {/* Mini thumbs */}
        <div className="testimonial-thumbs">
          {testimonials.map((t, i) => (
            <button
              key={i}
              className={`thumb-card ${i === active ? 'active' : ''}`}
              onClick={() => {
                clearInterval(intervalRef.current)
                goto(i)
                startAuto()
              }}
            >
              <div className="thumb-avatar">{t.avatar}</div>
              <div>
                <div className="thumb-name">{t.name}</div>
                <div className="thumb-company">{t.company}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
