import { useState } from 'react'
import { ArrowRight, ArrowUpRight, AudioLines, Binary, Cable, Cpu, FileText } from 'lucide-react'
import { focusAreas, skills, voiceStages } from '../data/engineering'
import { healthinfoPresentation, localize, type Locale } from '../data/profile'
import { externalProps } from '../lib/ui'

const layers = [
  { id: 'hardware', en: 'Hardware', vi: 'Phần cứng', Icon: Cpu },
  { id: 'firmware', en: 'Firmware', vi: 'Firmware', Icon: Cable },
  { id: 'intelligence', en: 'Intelligence', vi: 'Trí tuệ', Icon: Binary },
]

export function ResearchMap({ locale }: { locale: Locale }) {
  const [choice, setChoice] = useState(0)
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const current = focusAreas[choice]
  return (
    <section id="research-interests" className="lab-width editorial-section research-interests">
      <header className="section-lead">
        <p className="eyebrow">{t('Areas of interest', 'Định hướng nghiên cứu')}</p>
        <h2>{t('From circuits to intelligent systems', 'Từ mạch số đến hệ thống thông minh')}</h2>
      </header>
      <div className="research-map">
        <div className="system-chain" aria-hidden="true">
          {layers.map(({ id, en, vi, Icon }) => (
            <div className="system-node" key={id} data-current={id === current.layer}>
              <Icon size={24} strokeWidth={1.5} />
              <span>{t(en, vi)}</span>
            </div>
          ))}
        </div>
        <fieldset
          className="research-choices"
          aria-label={t('Research interests', 'Chủ đề quan tâm')}
        >
          {focusAreas.map(({ label }, index) => (
            <button
              type="button"
              key={label.en}
              aria-pressed={choice === index}
              onClick={() => setChoice(index)}
            >
              {localize(label, locale)}
            </button>
          ))}
        </fieldset>
        <p className="research-explanation" role="status">
          {localize(current.detail, locale)}
        </p>
      </div>
    </section>
  )
}

const waveform = Array.from({ length: 112 }, (_, index) => {
  const envelope = Math.sin((Math.PI * index) / 111) ** 1.2
  const amplitude = Math.abs(Math.sin(index * 0.47) + 0.5 * Math.sin(index * 0.18)) * 20 * envelope
  return { x: index * 6 + 3, amplitude: Math.max(1, amplitude) }
})

function VoicePipeline({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0)
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  return (
    <div className="voice-pipeline">
      <svg viewBox="0 0 672 92" className="voice-wave" aria-hidden="true">
        <path d="M0 46h672" className="voice-axis" />
        {waveform.map(({ x, amplitude }) => (
          <path key={x} d={`M${x} ${46 - amplitude}v${amplitude * 2}`} />
        ))}
        <path d={`M${step * 151 + 34} 5v82`} className="playhead" />
      </svg>
      <fieldset
        className="voice-steps"
        aria-label={t('VoxBridge pipeline stages', 'Các bước trong pipeline VoxBridge')}
      >
        {voiceStages.map(({ label, key }, index) => (
          <button
            type="button"
            key={key}
            aria-pressed={step === index}
            onClick={() => setStep(index)}
          >
            <span>{key}</span> {localize(label, locale)}
          </button>
        ))}
      </fieldset>
      <p role="status" className="voice-description">
        {localize(voiceStages[step].detail, locale)}
      </p>
    </div>
  )
}

export function FeaturedWork({ locale }: { locale: Locale }) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  return (
    <section id="work" className="lab-width editorial-section selected-work">
      <header className="section-lead">
        <p className="eyebrow">{t('Selected work', 'Dự án chọn lọc')}</p>
        <h2>{t('Research & projects', 'Nghiên cứu và dự án')}</h2>
      </header>
      <article id="voxbridge" className="voxbridge-case">
        <div className="voxbridge-overview">
          <p className="eyebrow">
            <AudioLines size={15} /> {t('Architecture study', 'Khảo sát kiến trúc')}
          </p>
          <h3>VoxBridge</h3>
          <p>
            {t(
              'A speech translation pipeline that illustrates how recognition, translation and synthesis can be composed for an edge device.',
              'Pipeline dịch giọng nói minh họa cách kết hợp nhận dạng tiếng nói, dịch văn bản và tổng hợp giọng nói trên thiết bị biên.',
            )}
          </p>
          <dl className="case-facts">
            <div>
              <dt>{t('Scope', 'Phạm vi')}</dt>
              <dd>
                {t(
                  'Technical handover review and browser visualization.',
                  'Tìm hiểu tài liệu bàn giao và minh họa pipeline trên trình duyệt.',
                )}
              </dd>
            </div>
            <div>
              <dt>{t('Status', 'Trạng thái')}</dt>
              <dd>
                {t(
                  'Architecture walkthrough. Embedded deployment pending verification.',
                  'Minh họa kiến trúc. Triển khai trên thiết bị nhúng đang chờ xác minh.',
                )}
              </dd>
            </div>
          </dl>
        </div>
        <VoicePipeline locale={locale} />
      </article>
      <div className="case-list">
        <article id="research" className="case-row">
          <p className="eyebrow">HEALTHINFO IV · 2026</p>
          <div>
            <h3>
              {t('Explainable AI in health informatics', 'AI giải thích được trong tin học y tế')}
            </h3>
            <p className="paper-title" lang="en">
              {healthinfoPresentation.title}
            </p>
            <p>
              {t(
                'Research on cost-related barriers to medical care using survey-aware machine learning. My work included robustness checks and SHAP explanation workflows alongside the team’s conference presentation.',
                'Nghiên cứu rào cản chi phí trong tiếp cận chăm sóc y tế bằng học máy có xét thiết kế khảo sát. Phần đóng góp của mình gồm kiểm tra độ vững, quy trình giải thích bằng SHAP và tham gia báo cáo nhóm tại hội nghị.',
              )}
            </p>
            <details>
              <summary>{t('Technical approach', 'Phương pháp kỹ thuật')}</summary>
              <p>
                {t(
                  'The workflow moves from tabular data preparation to model evaluation and feature attribution. Survey design and reproducibility matter when interpreting the results.',
                  'Quy trình đi từ chuẩn bị dữ liệu bảng đến đánh giá mô hình và phân tích đóng góp của đặc trưng. Thiết kế khảo sát và khả năng tái lập có vai trò quan trọng khi diễn giải kết quả.',
                )}
              </p>
            </details>
            <a className="text-action" href={healthinfoPresentation.certificate} {...externalProps}>
              <FileText size={16} aria-hidden="true" />{' '}
              {t('Presentation certificate (PDF)', 'Chứng nhận trình bày (PDF)')}{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </article>
        <article id="son-tien-bao" className="case-row">
          <p className="eyebrow">{t('Applied software', 'Phần mềm ứng dụng')}</p>
          <div>
            <h3>Sơn Tiến Bảo</h3>
            <p>
              {t(
                'A paint catalog and customer-support workflow. My contributions included the comparison flow and updates to the chatbot’s hybrid reply logic.',
                'Website tra cứu sản phẩm sơn và quy trình hỗ trợ khách hàng. Mình đã đóng góp tính năng so sánh và cập nhật logic phản hồi kết hợp của chatbot.',
              )}
            </p>
            <details>
              <summary>{t('Technical approach', 'Phương pháp kỹ thuật')}</summary>
              <p>
                {t(
                  'The JavaScript storefront presents a searchable catalog and a quantity calculator. The support bot is a separate Node.js codebase.',
                  'Giao diện JavaScript hiển thị danh mục có tìm kiếm và công cụ tính lượng sơn. Bot hỗ trợ dùng mã nguồn Node.js riêng.',
                )}
              </p>
            </details>
            <a className="text-action" href="https://sontienbao-v7.vercel.app/" {...externalProps}>
              {t('View the live storefront', 'Xem website đang hoạt động')}{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export function SkillMap({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section id="skills" className="lab-width editorial-section skill-section">
      <header className="section-lead">
        <p className="eyebrow">{en ? 'Tools & foundations' : 'Công cụ và nền tảng'}</p>
        <h2>{en ? 'Engineering skill map' : 'Bản đồ kỹ năng kỹ thuật'}</h2>
      </header>
      <div className="skill-map">
        {skills.map(({ title, evidence, values }) => (
          <div className="skill-cell" key={title.en}>
            <p className="eyebrow">{localize(evidence, locale)}</p>
            <h3>{localize(title, locale)}</h3>
            <p>{values}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Education({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section id="education" className="lab-width editorial-section education-section">
      <header className="section-lead">
        <p className="eyebrow">{en ? 'Background' : 'Nền tảng'}</p>
        <h2>{en ? 'Education & experience' : 'Học vấn và hoạt động'}</h2>
      </header>
      <ol className="education-list">
        <li>
          <span>{en ? 'Present' : 'Hiện tại'}</span>
          <div>
            <h3>UIT · VNU-HCM</h3>
            <p>{en ? 'Computer Engineering undergraduate' : 'Sinh viên ngành Kỹ thuật máy tính'}</p>
          </div>
        </li>
        <li>
          <time dateTime="2026-10">{en ? 'October 2026' : '10 / 2026'}</time>
          <div>
            <h3>HEALTHINFO IV</h3>
            <a className="text-action" href="#research">
              {en ? 'Group research presentation' : 'Báo cáo nghiên cứu nhóm'}{' '}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </li>
      </ol>
    </section>
  )
}
