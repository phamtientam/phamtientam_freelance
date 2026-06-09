import './Skills.css'

const coreSkills = [
  'Xây dựng phần mềm quản lý theo yêu cầu',
  'Tự động hóa các công việc thủ công',
  'Quản lý dữ liệu tập trung và an toàn',
  'Tối ưu vận hành và giảm chi phí nhân sự',
  'Xây dựng hệ thống quản lý bán hàng',
  'Xây dựng phần mềm quản lý sản xuất',
  'Xây dựng phần mềm quản lý kho',
  'Đưa quy trình vận hành lên phần mềm',
  'Xây dựng landing page cho cửa hàng - sản phẩm kể chuyện thương hiệu',
  'Phân tích dữ liệu hỗ trợ ra quyết định'
]

const techStack = [
  'React JS', 'Vue JS', 'TypeScript', 'JavaScript', 'Python',
  'PostgreSQL', 'MySQL', 'Docker', 'HTML&CSS', 'Data analytics',
]

const methodologies = [
  'REST API', 'UI/UX', 'Agile / Scrum', 'Business Analysis', 'Database Design',
]

export default function Skills() {
  return (
    <section id="skills" className="skills section-gap">
      <div className="container skills-inner">
        <div className="section-head">
          <div className="section-label">Kỹ năng</div>
          <h2>Hành trang công nghệ của tôi</h2>
          <p>
            Tôi giúp doanh nghiệp hiện thực hóa giải pháp với công nghệ hiện đại,
            quy trình phù hợp vận hành theo từng doanh nghiệp và giúp doanh nghiệp tự sở hữu phần mềm riêng của chính mình. Dữ liệu và quy trình vận hành bảo mật tuyệt đối không thông qua bên thứ ba, giúp doanh nghiệp tối ưu chi phí và vận hành linh hoạt. Tôi xây dựng phần mềm với giao diện thân thiện, dễ sử dụng, giúp nhân viên dễ dàng tiếp cận và sử dụng hiệu quả.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skills-panel">
            <p className="skills-panel-title">Chuyên môn</p>
            <div className="skills-pill-row">
              {coreSkills.map(skill => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>

          <div className="skills-panel">
            <p className="skills-panel-title">Kỹ thuật</p>
            <div className="skills-pill-row">
              {techStack.map(skill => (
                <span key={skill} className="skill-pill skill-pill-accent">{skill}</span>
              ))}
            </div>
          </div>

          <div className="skills-panel">
            <p className="skills-panel-title">Phương pháp</p>
            <div className="skills-pill-row">
              {methodologies.map(skill => (
                <span key={skill} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
