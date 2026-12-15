import type { Localized } from './profile'

export const focusAreas = [
  {
    label: { en: 'Robotics & autonomy', vi: 'Robotics và hệ tự hành' },
    layer: 'hardware',
    detail: {
      en: 'How sensors, actuators and feedback turn software decisions into motion.',
      vi: 'Cách cảm biến, cơ cấu chấp hành và vòng phản hồi chuyển quyết định của phần mềm thành chuyển động.',
    },
  },
  {
    label: { en: 'Edge AI & TinyML', vi: 'Edge AI và TinyML' },
    layer: 'intelligence',
    detail: {
      en: 'How model size, latency and memory shape inference on small devices.',
      vi: 'Ảnh hưởng của kích thước mô hình, độ trễ và bộ nhớ đến suy luận trên thiết bị nhỏ.',
    },
  },
  {
    label: { en: 'Embedded systems', vi: 'Hệ thống nhúng' },
    layer: 'firmware',
    detail: {
      en: 'How firmware coordinates peripherals and translates timing into predictable behavior.',
      vi: 'Cách firmware điều phối ngoại vi và kiểm soát thời gian hoạt động.',
    },
  },
  {
    label: { en: 'Computer architecture', vi: 'Kiến trúc máy tính' },
    layer: 'hardware',
    detail: {
      en: 'How digital logic, memory and instruction execution determine system behavior.',
      vi: 'Cách logic số, bộ nhớ và quá trình thực thi lệnh quyết định hoạt động của hệ thống.',
    },
  },
  {
    label: { en: 'Internet of Things', vi: 'Internet vạn vật' },
    layer: 'firmware',
    detail: {
      en: 'How connected devices move data reliably from sensors to applications.',
      vi: 'Cách thiết bị kết nối truyền dữ liệu tin cậy từ cảm biến đến ứng dụng.',
    },
  },
  {
    label: { en: 'Machine learning', vi: 'Học máy' },
    layer: 'intelligence',
    detail: {
      en: 'How to evaluate tabular models and explain which inputs drive a prediction.',
      vi: 'Cách đánh giá mô hình dữ liệu bảng và giải thích các yếu tố ảnh hưởng đến dự đoán.',
    },
  },
] as const satisfies ReadonlyArray<{
  label: Localized
  layer: 'hardware' | 'firmware' | 'intelligence'
  detail: Localized
}>

export const voiceStages = [
  {
    label: { en: 'Audio input', vi: 'Âm thanh vào' },
    key: 'IN',
    detail: {
      en: 'Capture speech and divide the waveform into chunks for processing.',
      vi: 'Thu tiếng nói và chia dạng sóng thành các đoạn để xử lý.',
    },
  },
  {
    label: { en: 'Speech recognition', vi: 'Nhận dạng giọng nói' },
    key: 'ASR',
    detail: {
      en: 'Turn speech into a text transcript before translating it.',
      vi: 'Chuyển tiếng nói thành văn bản trước khi dịch.',
    },
  },
  {
    label: { en: 'Translation', vi: 'Dịch văn bản' },
    key: 'NMT',
    detail: {
      en: 'Translate the transcript into the selected target language.',
      vi: 'Dịch bản ghi sang ngôn ngữ đích.',
    },
  },
  {
    label: { en: 'Text-to-speech', vi: 'Tổng hợp giọng nói' },
    key: 'TTS',
    detail: {
      en: 'Synthesize a new spoken waveform from the translated text.',
      vi: 'Tổng hợp dạng sóng giọng nói từ văn bản đã dịch.',
    },
  },
  {
    label: { en: 'Audio output', vi: 'Âm thanh ra' },
    key: 'OUT',
    detail: {
      en: 'Buffer and play the translated audio to the listener.',
      vi: 'Đệm và phát âm thanh đã dịch cho người nghe.',
    },
  },
]

export const skills = [
  {
    title: { en: 'Programming', vi: 'Lập trình' },
    evidence: { en: 'Project work', vi: 'Đã dùng trong dự án' },
    values: 'C++ · Python · JavaScript',
  },
  {
    title: { en: 'Hardware', vi: 'Phần cứng' },
    evidence: { en: 'Currently studying', vi: 'Đang học' },
    values: 'Digital logic · Computer architecture',
  },
  {
    title: { en: 'Embedded systems', vi: 'Hệ thống nhúng' },
    evidence: { en: 'Currently studying', vi: 'Đang học' },
    values: 'Peripheral interfaces · SPI · IoT',
  },
  {
    title: { en: 'Artificial intelligence', vi: 'Trí tuệ nhân tạo' },
    evidence: { en: 'Research work', vi: 'Đã dùng trong nghiên cứu' },
    values: 'Tabular ML · Model evaluation · Explainable AI',
  },
  {
    title: { en: 'Research tools', vi: 'Công cụ nghiên cứu' },
    evidence: { en: 'Research work', vi: 'Đã dùng trong nghiên cứu' },
    values: 'Python · SHAP · Reproducibility',
  },
  {
    title: { en: 'Development tools', vi: 'Công cụ phát triển' },
    evidence: { en: 'Project work', vi: 'Đã dùng trong dự án' },
    values: 'Git · GitHub Actions · Vite',
  },
]
