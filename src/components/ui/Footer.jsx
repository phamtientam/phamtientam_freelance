import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="glow-line" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">
            <span style={{ color: 'var(--cyan)' }}>[</span>PTT<span style={{ color: 'var(--cyan)' }}>]</span>
          </span>
          <p className="footer-tagline">
            Biến ý tưởng kinh doanh thành phần mềm thực tế.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <span className="footer-col-title">Dịch vụ</span>
            {['ERP Systems', 'Quản lý kho', 'Website', 'Landing Page', 'Tự động hóa'].map(l => (
              <a key={l} href="#services" className="footer-link">{l}</a>
            ))}
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Trang</span>
            {[
              { href: '#about', label: 'Về tôi' },
              { href: '#projects', label: 'Dự án' },
              { href: '#process', label: 'Quy trình' },
              { href: '#contact', label: 'Liên hệ' },
            ].map(l => (
              <a key={l.href} href={l.href} className="footer-link">{l.label}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="footer-copy">© 2026 Phạm Tiến Tâm — Freelance Software Developer</span>
          <span className="footer-mono">Phú Thọ · Hỗ trợ toàn quốc</span>
        </div>
      </div>
    </footer>
  )
}
