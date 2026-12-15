export type Locale = 'en' | 'vi'
export type Localized = { en: string; vi: string }
export const localize = (text: Localized, locale: Locale) => text[locale]

export const profile = {
  name: 'Nguyễn Bảo Tiến Phát',
  firstName: 'Phát',
  username: 'phatnbt',
  github: 'https://github.com/phatnbt',
  university: 'University of Information Technology',
  universityShort: 'UIT · VNU-HCM',
  major: { en: 'Computer Engineering', vi: 'Kỹ thuật máy tính' },
  // Add verified values to enable these actions in the UI.
  email: '',
  linkedin: '',
  cv: '',
  interests: ['Embedded Systems', 'Internet of Things', 'Edge AI', 'Semiconductor Design'],
  introduction: {
    en: 'I’m interested in digital circuits and IC design, embedded robotics, and running AI on small devices.',
    vi: 'Mình quan tâm đến thiết kế mạch số và IC, robot nhúng và cách đưa AI lên các thiết bị nhỏ.',
  },
}

export interface Project {
  id: string
  title: string
  subtitle: Localized
  category: 'algorithms' | 'graphics'
  tags: string[]
  featured?: boolean
  kind: Localized
  status: Localized
  description: Localized
  problem: Localized
  features: Localized[]
  architecture: string[]
  limitation: Localized
  sources: { label: string; path: string }[]
  demo?: string
  resultImage?: { src: string; alt: Localized; source: string }
  visual: 'sorting' | 'code'
}

export const projects: Project[] = [
  {
    id: 'sorting-algorithm-benchmark',
    title: 'C++ Sorting Benchmark',
    subtitle: {
      en: 'Four algorithms. One million numbers.',
      vi: 'Bốn thuật toán. Một triệu số thực.',
    },
    category: 'algorithms',
    tags: ['C++', 'Algorithms', 'Benchmarking'],
    featured: true,
    kind: { en: 'Individual coursework', vi: 'Bài tập cá nhân' },
    status: { en: 'Report available', vi: 'Có báo cáo' },
    description: {
      en: 'An empirical comparison of QuickSort, HeapSort, MergeSort and std::sort across ten datasets of one million numbers.',
      vi: 'So sánh thực nghiệm QuickSort, HeapSort, MergeSort và std::sort trên 10 bộ dữ liệu, mỗi bộ một triệu số thực.',
    },
    problem: {
      en: 'How does input order affect sorting performance? This IT003.R17 coursework compares ascending, descending and randomized datasets using a shared seed strategy.',
      vi: 'Thứ tự dữ liệu ảnh hưởng thế nào đến hiệu năng sắp xếp? Bài tập IT003.R17 so sánh dữ liệu tăng, giảm và ngẫu nhiên với cách tạo seed thống nhất.',
    },
    features: [
      {
        en: 'Four standalone C++ sorting implementations.',
        vi: 'Bốn chương trình C++ sắp xếp độc lập.',
      },
      {
        en: 'Ten datasets, each containing 1,000,000 floating-point values.',
        vi: 'Mười bộ dữ liệu, mỗi bộ gồm 1.000.000 số thực.',
      },
      {
        en: 'CPU timing with clock(); data generation excluded.',
        vi: 'Đo thời gian CPU bằng clock(), không tính thời gian tạo dữ liệu.',
      },
      {
        en: 'Recorded CSV results, comparison chart and submitted PDF report.',
        vi: 'Có kết quả CSV, biểu đồ so sánh và báo cáo PDF.',
      },
    ],
    architecture: [
      'Seeded data generator',
      'Sorting implementations',
      'clock() measurement',
      'CSV + chart + report',
    ],
    limitation: {
      en: 'The chart uses dataset 3 from the published results.csv, in milliseconds. These are the repository’s recorded measurements, not a universal performance claim. The README mentions a build_and_run.cmd helper that is absent from the inspected tree; direct C++ compilation is required.',
      vi: 'Biểu đồ dùng bộ dữ liệu số 3 trong results.csv, đơn vị mili giây. Đây là số đo đã lưu trong repository, không phải kết luận hiệu năng phổ quát. README nhắc đến build_and_run.cmd nhưng tệp này không có trong cây mã nguồn đã kiểm tra; cần biên dịch C++ trực tiếp.',
    },
    sources: [
      { label: 'README', path: 'README.md' },
      { label: 'Recorded measurements', path: 'results.csv' },
      { label: 'QuickSort implementation', path: 'quick_sort.cpp' },
      { label: 'PDF report', path: 'report/Sorting_Report_25521363_Final.pdf' },
    ],
    resultImage: {
      src: './images/sorting-times.png',
      alt: {
        en: 'Original chart comparing mean sorting time for four algorithms across ten datasets.',
        vi: 'Biểu đồ gốc so sánh thời gian sắp xếp trung bình của bốn thuật toán trên mười bộ dữ liệu.',
      },
      source:
        'https://github.com/phatnbt/sorting-algorithm-benchmark/blob/main/charts/sorting_times.png',
    },
    visual: 'sorting',
  },
]

export const portfolioRepoNames = new Set(projects.map((project) => project.id))

export const references = [
  {
    name: 'Tiny Tapeout · SKY130',
    area: { en: 'Digital IC', vi: 'Vi mạch số' },
    url: 'https://github.com/TinyTapeout/ttsky-verilog-template',
    description: {
      en: 'A Verilog starter with tests and an ASIC build flow for a first digital design.',
      vi: 'Mẫu Verilog có kiểm thử và quy trình build ASIC để bắt đầu một thiết kế mạch số.',
    },
    first: true,
  },
  {
    name: 'Ibex',
    area: { en: 'Digital design', vi: 'Thiết kế số' },
    url: 'https://github.com/lowRISC/ibex',
    description: {
      en: 'A 32-bit RISC-V core in SystemVerilog with RTL, simulation examples and verification.',
      vi: 'Lõi RISC-V 32 bit viết bằng SystemVerilog, có RTL, ví dụ mô phỏng và tài liệu kiểm chứng.',
    },
    first: false,
  },
  {
    name: 'micro-ROS Demos',
    area: { en: 'Embedded robotics', vi: 'Robot nhúng' },
    url: 'https://github.com/micro-ROS/micro-ROS-demos',
    description: {
      en: 'Examples of ROS 2 messaging and services for microcontrollers.',
      vi: 'Ví dụ truyền thông điệp và gọi dịch vụ ROS 2 trên vi điều khiển.',
    },
    first: false,
  },
  {
    name: 'TensorFlow Lite Micro',
    area: { en: 'Edge AI', vi: 'Edge AI' },
    url: 'https://github.com/tensorflow/tflite-micro',
    description: {
      en: 'Run machine-learning inference on microcontrollers with limited memory and power.',
      vi: 'Chạy suy luận học máy trên vi điều khiển có bộ nhớ và công suất giới hạn.',
    },
    first: false,
  },
]

export const healthinfoPresentation = {
  conference: 'HEALTHINFO IV',
  title:
    'Survey-Aware Explainable Machine Learning for Cost-Related Unmet Medical Care Among U.S. Adults',
  certificate: './certificates/healthinfo-iv-presentation.pdf',
}
