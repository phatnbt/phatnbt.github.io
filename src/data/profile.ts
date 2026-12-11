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
  category: 'web' | 'algorithms' | 'ai' | 'practice'
  tags: string[]
  featured?: boolean
  fork?: boolean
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
  visual: 'room' | 'sorting' | 'flowers' | 'chat' | 'code'
}

export const projects: Project[] = [
  {
    id: 'truc_nhat',
    title: 'P708 Room Manager',
    subtitle: {
      en: 'Making shared living a little simpler.',
      vi: 'Giúp cuộc sống chung trở nên gọn gàng hơn.',
    },
    category: 'web',
    tags: ['JavaScript', 'Firebase', 'PWA'],
    featured: true,
    kind: { en: 'Owned repository', vi: 'Repository sở hữu' },
    status: { en: 'Active development', vi: 'Đang phát triển' },
    description: {
      en: 'A shared-room management app for cleaning schedules, attendance, utility bills and real-time collaboration.',
      vi: 'Ứng dụng quản lý phòng ở: lịch trực nhật, ngày ở, điện nước, thanh toán và đồng bộ theo thời gian thực.',
    },
    problem: {
      en: 'Shared rooms need a consistent way to distribute chores and calculate shared expenses. P708 brings these workflows into one application.',
      vi: 'Phòng ở chung cần phân công việc và tính chi phí nhất quán. P708 kết nối những quy trình này trong một ứng dụng.',
    },
    features: [
      {
        en: 'Cleaning assignments, submission review and transactional task swaps.',
        vi: 'Phân công trực nhật, duyệt báo cáo và đổi lịch bằng giao dịch.',
      },
      {
        en: 'Attendance-based utility billing and shared expense tracking.',
        vi: 'Tính điện nước theo ngày ở và theo dõi chi tiêu chung.',
      },
      {
        en: 'Role-based Firebase Authentication and Firestore synchronization.',
        vi: 'Xác thực Firebase, phân quyền và đồng bộ Firestore.',
      },
      {
        en: 'PWA manifest, service worker and offline state handling.',
        vi: 'PWA, service worker và xử lý trạng thái mất mạng.',
      },
    ],
    architecture: [
      'PWA interface',
      'Boot loader + features',
      'State & sync engine',
      'Firebase Auth / Firestore',
    ],
    limitation: {
      en: 'Features are verified from source and architecture documentation. The public Vercel URL responds, but authenticated room workflows have not been tested for this portfolio. Individual and team responsibilities are not documented.',
      vi: 'Tính năng được xác minh từ mã nguồn và tài liệu kiến trúc. URL Vercel có phản hồi nhưng các quy trình cần đăng nhập chưa được kiểm thử cho portfolio. Chưa có tài liệu phân định vai trò cá nhân và nhóm.',
    },
    sources: [
      { label: 'README', path: 'README.md' },
      { label: 'System architecture', path: 'docs/ARCHITECTURE.md' },
      { label: 'Sync engine', path: 'src/core/p708-secure-sync-engine.js' },
    ],
    demo: 'https://truc-nhat.vercel.app',
    visual: 'room',
  },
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
    id: 'web-ck',
    title: 'Flower Shop',
    subtitle: {
      en: 'From data models to a storefront.',
      vi: 'Từ mô hình dữ liệu đến giao diện cửa hàng.',
    },
    category: 'web',
    tags: ['Python', 'Django', 'HTML'],
    featured: true,
    kind: {
      en: 'Owned repository · role unspecified',
      vi: 'Repository sở hữu · chưa rõ vai trò nhóm',
    },
    status: { en: 'Source available', vi: 'Có mã nguồn' },
    description: {
      en: 'A Django flower catalog with product views, registration, product management and cart-related models and templates.',
      vi: 'Danh mục hoa bằng Django, có trang sản phẩm, đăng ký, quản lý sản phẩm cùng mô hình và giao diện giỏ hàng.',
    },
    problem: {
      en: 'An exploration of a database-backed storefront: representing products, rendering a catalog and handling user input with Django.',
      vi: 'Thực hành cửa hàng có cơ sở dữ liệu: mô hình hóa sản phẩm, hiển thị danh mục và xử lý biểu mẫu bằng Django.',
    },
    features: [
      {
        en: 'Product catalog and product-detail views backed by Django models.',
        vi: 'Danh mục và trang chi tiết sản phẩm dựa trên Django models.',
      },
      {
        en: 'User registration and custom user model.',
        vi: 'Đăng ký người dùng và mô hình người dùng tùy chỉnh.',
      },
      { en: 'Product creation and deletion views.', vi: 'Các view thêm và xóa sản phẩm.' },
      {
        en: 'Cart model and cart template present in the source.',
        vi: 'Có mô hình giỏ hàng và template giỏ hàng trong mã nguồn.',
      },
    ],
    architecture: ['HTML templates', 'Django views + forms', 'Django ORM', 'SQLite database'],
    limitation: {
      en: 'Source inspection only. Checkout, online payments and production security have not been verified. No working public deployment or precise personal contribution was found.',
      vi: 'Chỉ kiểm tra mã nguồn. Chưa xác minh thanh toán, xử lý đơn hàng hoặc bảo mật production. Chưa tìm thấy bản triển khai công khai hay thông tin phân định đóng góp cá nhân.',
    },
    sources: [
      { label: 'Views', path: 'myhome/views.py' },
      { label: 'Data models', path: 'myhome/models.py' },
      { label: 'Routes', path: 'myhome/urls.py' },
    ],
    visual: 'flowers',
  },
  {
    id: 'son-tien-bao-chatbot',
    title: 'Sơn Tiến Bảo Chatbot',
    subtitle: {
      en: 'Exploring retrieval-augmented assistance.',
      vi: 'Khám phá trợ lý sử dụng truy xuất tri thức.',
    },
    category: 'ai',
    tags: ['TypeScript', 'Express', 'Supabase', 'Gemini'],
    featured: true,
    fork: true,
    kind: { en: 'Fork · contribution not established', vi: 'Bản fork · chưa xác định đóng góp' },
    status: { en: 'Public fork', vi: 'Bản fork công khai' },
    description: {
      en: 'A fork of a paint-advisory chatbot with a web widget, Zalo integration and hybrid retrieval over product knowledge.',
      vi: 'Bản fork chatbot tư vấn sơn, có widget web, tích hợp Zalo và truy xuất kết hợp trên tri thức sản phẩm.',
    },
    problem: {
      en: 'The upstream system connects paint-related questions with product documents through vector and keyword retrieval. This card describes the inspected fork, without attributing upstream work to me.',
      vi: 'Hệ thống gốc kết nối câu hỏi tư vấn sơn với tài liệu sản phẩm bằng tìm kiếm vector và từ khóa. Nội dung mô tả bản fork đã kiểm tra, không quy công việc upstream thành đóng góp cá nhân.',
    },
    features: [
      {
        en: 'Hybrid retrieval using pgvector and keyword search.',
        vi: 'Truy xuất kết hợp pgvector và tìm kiếm từ khóa.',
      },
      {
        en: 'Gemini-backed responses and source links.',
        vi: 'Câu trả lời sử dụng Gemini kèm liên kết nguồn.',
      },
      {
        en: 'Web chat widget, Zalo routes and lead workflows in source.',
        vi: 'Có widget chat web, route Zalo và quy trình lead trong mã nguồn.',
      },
      {
        en: 'RAG evaluation cases and automated tests included.',
        vi: 'Có bộ tình huống đánh giá RAG và kiểm thử tự động.',
      },
    ],
    architecture: ['Web / Zalo', 'Express + TypeScript', 'Hybrid RAG service', 'Gemini + Supabase'],
    limitation: {
      en: 'GitHub identifies this repository as a fork. Ownership of the original design, individual changes, deployment and production results have not been established. No live demo is presented.',
      vi: 'GitHub xác định đây là repository fork. Chưa xác minh tác giả thiết kế gốc, thay đổi cá nhân, bản triển khai và kết quả vận hành. Không hiển thị live demo.',
    },
    sources: [
      { label: 'README', path: 'README.md' },
      { label: 'Dependencies', path: 'package.json' },
      { label: 'RAG service', path: 'src/services/rag.service.ts' },
    ],
    visual: 'chat',
  },
  ...[
    [
      'project_30-7',
      'Sport Shop',
      'HTML',
      'CSS',
      'A static sports storefront with product grids and responsive navigation.',
      'Giao diện cửa hàng thể thao tĩnh với lưới sản phẩm và điều hướng responsive.',
    ],
    [
      'on_tap_t7',
      'Flower Catalog UI',
      'HTML',
      'CSS',
      'A static flower-themed layout exercise.',
      'Bài thực hành giao diện danh mục hoa tĩnh.',
    ],
    [
      'hoc-grib',
      'CSS Grid Studies',
      'CSS',
      'HTML',
      'Two layout exercises exploring CSS Grid.',
      'Hai bài thực hành bố cục CSS Grid.',
    ],
    [
      'v-d-flex_box',
      'Flexbox Studies',
      'CSS',
      'HTML',
      'Small interface exercises exploring Flexbox.',
      'Các bài thực hành giao diện sử dụng Flexbox.',
    ],
    [
      'valentine',
      'Valentine',
      'HTML',
      'CSS',
      'A single-page personal web experiment with an audio asset.',
      'Thử nghiệm trang web cá nhân có tài nguyên âm thanh.',
    ],
  ].map(([id, title, tech1, tech2, en, vi]): Project => ({
    id,
    title,
    subtitle: { en: 'Learning through building.', vi: 'Học thông qua thực hành.' },
    category: 'practice',
    tags: [tech1, tech2],
    kind: { en: 'Practice repository', vi: 'Repository thực hành' },
    status: { en: 'Source available', vi: 'Có mã nguồn' },
    description: { en, vi },
    problem: { en, vi },
    features: [
      {
        en: 'Static HTML and CSS source is available for inspection.',
        vi: 'Có mã nguồn HTML và CSS tĩnh để tham khảo.',
      },
    ],
    architecture: ['HTML document', 'CSS layout', 'Static assets'],
    limitation: {
      en: 'A source-level learning exercise. No live deployment, production use or team roles are claimed.',
      vi: 'Bài thực hành được kiểm tra từ mã nguồn. Không khẳng định đã triển khai, sử dụng production hay vai trò nhóm.',
    },
    sources: [{ label: 'Repository files', path: '' }],
    visual: 'code',
  })),
]

export const skillGroups = [
  {
    icon: 'code',
    title: { en: 'Programming', vi: 'Lập trình' },
    skills: ['C++', 'JavaScript', 'Python', 'TypeScript*'],
  },
  {
    icon: 'web',
    title: { en: 'Web development', vi: 'Phát triển web' },
    skills: ['HTML & CSS', 'Django', 'Firebase', 'Express*'],
  },
  {
    icon: 'terminal',
    title: { en: 'Tools & workflow', vi: 'Công cụ & quy trình' },
    skills: ['Git & GitHub', 'GitHub Actions', 'PWA', 'SQLite'],
  },
]
