import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Process.css'

const steps = [
  {
    num: '01',
    title: 'Khảo sát nhu cầu',
    desc: 'Gặp gỡ, lắng nghe và hiểu rõ bài toán kinh doanh, quy trình hiện tại và kỳ vọng của doanh nghiệp.',
    icon: '🔍',
    duration: '1–2 ngày',
  },
  {
    num: '02',
    title: 'Phân tích nghiệp vụ',
    desc: 'Xây dựng tài liệu nghiệp vụ chi tiết, flow diagram, use-case và xác nhận với khách hàng.',
    icon: '📋',
    duration: '2–5 ngày',
  },
  {
    num: '03',
    title: 'Thiết kế hệ thống',
    desc: 'Thiết kế kiến trúc phần mềm, database schema, wireframe giao diện và prototype ban đầu.',
    icon: '🎨',
    duration: '3–7 ngày',
  },
  {
    num: '04',
    title: 'Phát triển phần mềm',
    desc: 'Lập trình theo sprint, demo tiến độ hàng tuần, khách hàng có thể theo dõi và phản hồi liên tục.',
    icon: '💻',
    duration: '2–8 tuần',
  },
  {
    num: '05',
    title: 'Kiểm thử',
    desc: 'Unit test, integration test và UAT cùng khách hàng để đảm bảo phần mềm hoạt động đúng 100%.',
    icon: '✅',
    duration: '3–7 ngày',
  },
  {
    num: '06',
    title: 'Bàn giao & hỗ trợ',
    desc: 'Deploy lên server, đào tạo người dùng, bàn giao tài liệu và hỗ trợ kỹ thuật sau khi ra mắt.',
    icon: '🚀',
    duration: 'Liên tục',
  },
]

export default function Process() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo('.process-header',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: { trigger: '.process-header', start: 'top 85%', toggleActions: 'play reverse none none' },
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          immediateRender: false,
        }
      )

      // Line progress
      gsap.fromTo('.process-line-fill',
        { scaleY: 0 },
        {
          scrollTrigger: { trigger: '.process-timeline', start: 'top 75%', end: 'bottom 80%', scrub: 1.5, toggleActions: 'play reverse none none' },
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          immediateRender: false,
        }
      )

      // Steps
      gsap.fromTo('.process-step',
        {
          opacity: 0,
          x: (i) => i % 2 === 0 ? -50 : 50,
        },
        {
          scrollTrigger: { trigger: '.process-timeline', start: 'top 80%', toggleActions: 'play reverse none none' },
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          immediateRender: false,
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="process" className="process section-gap">
      <div className="container">
        <div className="process-header">
          <div className="section-label">Quy trình</div>
          <h2 className="process-title">
            Từ ý tưởng đến{' '}
            <span className="gradient-text">sản phẩm thực tế</span>
          </h2>
          <p className="process-sub">
            Quy trình làm việc rõ ràng, minh bạch — khách hàng biết chính xác
            điều gì đang xảy ra ở mỗi giai đoạn.
          </p>
        </div>

        <div className="process-timeline">
          <div className="timeline-track">
            <div className="process-line-fill" />
          </div>

          {steps.map((step, i) => (
            <div
              key={i}
              className={`process-step ${i % 2 === 0 ? 'step-left' : 'step-right'}`}
            >
              <div className="step-node">
                <span className="step-icon">{step.icon}</span>
              </div>

              <div className="step-card glass">
                <div className="step-meta">
                  <span className="step-num">{step.num}</span>
                  <span className="step-duration">{step.duration}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
