import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from '@emailjs/browser'
import './Contact.css'

// Initialize EmailJS (replace with your actual Public Key from emailjs.com)
emailjs.init('YOUR_PUBLIC_KEY_HERE')

const contactInfo = [
  { icon: '📱', label: 'Zalo / Phone', value: '+84 397127215', href: 'tel:+84 397127215' },
  { icon: '✉️', label: 'Email', value: 'tamkem5112002@gmail.com', href: 'mailto:tamkem5112002@gmail.com' },
  { icon: '📍', label: 'Địa điểm', value: 'Minh Đài - Phú Thọ — Hỗ trợ toàn quốc', href: null },
  { icon: '⏰', label: 'Giờ làm việc', value: '24/7', href: null },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-left',
        { opacity: 0, x: -40 },
        {
          scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play reverse none none' },
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          immediateRender: false,
        }
      )
      gsap.fromTo('.contact-right',
        { opacity: 0, x: 40 },
        {
          scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', toggleActions: 'play reverse none none' },
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: 0.1,
          immediateRender: false,
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Send email via EmailJS
      await emailjs.send(
        'YOUR_SERVICE_ID_HERE',      // Replace with your Service ID
        'YOUR_TEMPLATE_ID_HERE',      // Replace with your Template ID
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          message: form.message,
          to_email: 'tamkem5112002@gmail.com', // Your email
        }
      )

      // Success animation
      gsap.to('.contact-form', { opacity: 0, y: -20, duration: 0.4, onComplete: () => setSent(true) })
      setLoading(false)
    } catch (err) {
      setError('Có lỗi khi gửi. Vui lòng thử lại hoặc liên hệ qua điện thoại.')
      setLoading(false)
      console.error('EmailJS error:', err)
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="contact section-gap">
      <div className="container">
        {/* Hero headline */}
        <div className="contact-hero">
          <div className="section-label">Liên hệ</div>
          <h2 className="contact-headline">
            Bạn đang cần phần mềm cho{' '}
            <span className="gradient-text">doanh nghiệp của mình?</span>
          </h2>
          <p className="contact-sub">
            Đừng để những quy trình thủ công kìm hãm sự phát triển.
            Hãy cùng nhau xây dựng giải pháp phù hợp nhất.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Info */}
          <div className="contact-left">
            <div className="contact-info-list">
              {contactInfo.map((c, i) => (
                <div key={i} className="contact-info-item glass">
                  <span className="contact-icon">{c.icon}</span>
                  <div>
                    <span className="contact-label">{c.label}</span>
                    {c.href
                      ? <a href={c.href} className="contact-value contact-link">{c.value}</a>
                      : <span className="contact-value">{c.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right: Form */}
          <div className="contact-right">
            <div className="form-card glass">
              {sent ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Đã nhận thông tin!</h3>
                  <p>Tôi sẽ liên hệ lại trong vòng 2–4 giờ. Cảm ơn bạn đã tin tưởng!</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <h3 className="form-title">Gửi yêu cầu tư vấn</h3>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Họ tên *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Nguyễn Văn A"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Số điện thoại *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="0912 345 678"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="email@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Nội dung *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Mô tả ngắn về nhu cầu phần mềm của doanh nghiệp bạn..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary form-submit" disabled={loading}>
                      {loading ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn →'}
                    </button>
                    <a href="tel:+84397127215" className="btn btn-secondary">
                      Nhận báo giá ngay
                    </a>
                  </div>

                  {error && <p className="form-error">{error}</p>}

                  <p className="form-note">
                    * Tôi phản hồi trong vòng 2–4 giờ trong giờ làm việc
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
