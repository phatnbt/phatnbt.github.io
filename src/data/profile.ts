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
    en: 'A Computer Engineering student at UIT, exploring how thoughtful software and intelligent hardware can work together.',
    vi: 'Sinh viên Kỹ thuật máy tính tại UIT, khám phá cách phần mềm và phần cứng thông minh kết nối để giải quyết những vấn đề thực tế.',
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
    title: 'Sorting, measured.',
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
  {
    id: 'phatnbt.github.io',
    title: 'The Engineering Universe',
    subtitle: {
      en: 'Computer engineering concepts in an interactive 3D portfolio.',
      vi: 'Minh họa kiến thức kỹ thuật máy tính qua portfolio 3D tương tác.',
    },
    category: 'graphics',
    tags: ['TypeScript', 'React', 'Three.js', 'WebGL', 'GitHub Actions'],
    featured: true,
    kind: { en: 'Personal engineering project', vi: 'Dự án kỹ thuật cá nhân' },
    status: { en: 'Live', vi: 'Đang hoạt động' },
    description: {
      en: 'An interactive CPU model and small simulations for exploring hardware, data structures and signals.',
      vi: 'Mô hình CPU tương tác và các mô phỏng nhỏ về phần cứng, cấu trúc dữ liệu và tín hiệu.',
    },
    problem: {
      en: 'Processor packaging and data operations are easier to explore when you can separate layers and step through each operation.',
      vi: 'Cấu tạo bộ xử lý và thao tác dữ liệu dễ hiểu hơn khi có thể tách từng lớp và xem từng bước.',
    },
    features: [
      {
        en: 'Procedural CPU geometry with an interactive exploded view.',
        vi: 'Mô hình CPU dựng bằng mã với chế độ tách lớp tương tác.',
      },
      {
        en: 'Four browser demos for CPU layers, sorting, hashing and signals.',
        vi: 'Bốn demo về lớp CPU, sắp xếp, bảng băm và tín hiệu.',
      },
      {
        en: 'Adaptive rendering, reduced-motion support and a static fallback.',
        vi: 'Điều chỉnh chất lượng render, hỗ trợ giảm chuyển động và hiển thị minh họa khi cần.',
      },
    ],
    architecture: [
      'React · TypeScript',
      'React Three Fiber',
      'Three.js · WebGL',
      'GitHub Pages · Vercel',
    ],
    limitation: {
      en: 'The CPU is a conceptual model of its main layers. The lab uses simplified models and sample data.',
      vi: 'Mô hình CPU minh họa các lớp chính. Các demo dùng mô hình đơn giản hóa và dữ liệu mẫu.',
    },
    sources: [
      { label: 'Technical report', path: 'docs/ENGINEERING-UNIVERSE.md' },
      { label: 'CPU scene', path: 'src/components/ChipScene.tsx' },
      { label: 'Lab simulations', path: 'src/components/EngineeringLab.tsx' },
    ],
    demo: 'https://phatnbt-portfolio.vercel.app/#lab',
    visual: 'code',
  },
]

export const portfolioRepoNames = new Set(projects.map((project) => project.id))

export const healthinfoPresentation = {
  conference: 'HEALTHINFO IV',
  title:
    'Survey-Aware Explainable Machine Learning for Cost-Related Unmet Medical Care Among U.S. Adults',
  certificate: './certificates/healthinfo-iv-presentation.pdf',
}
