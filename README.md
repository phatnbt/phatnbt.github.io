# Nguyễn Bảo Tiến Phát · Portfolio

[![Deploy portfolio to GitHub Pages](https://github.com/phatnbt/phatnbt.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/phatnbt/phatnbt.github.io/actions/workflows/deploy.yml)

**[GitHub Pages](https://phatnbt.github.io/)** · **[Vercel](https://phatnbt-portfolio.vercel.app/)** · **[GitHub profile](https://github.com/phatnbt)**

![Portfolio cover: Nguyễn Bảo Tiến Phát — Computer Engineering](public/og.png)

Portfolio một trang của Nguyễn Bảo Tiến Phát dùng React, TypeScript và Vite. Nội dung chính gồm giới thiệu, ba dự án chọn lọc và liên hệ. Hình rover 2D dùng SVG và CSS.

Các [mô phỏng SPI và mạch cộng](https://phatnbt-portfolio.vercel.app/#lab) nằm ở đường dẫn riêng để trang chủ gọn hơn.

## Chạy tại máy

Yêu cầu Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Mở http://127.0.0.1:5173. Kiểm tra bản production:

```sh
npm test
npm run build
npm run preview
```

## Cấu trúc

```text
src/
  App.tsx                    Trang chủ, tùy chọn, điều hướng
  components/                Chi tiết benchmark và các mô phỏng kỹ thuật
  data/profile.ts            Thông tin cá nhân, dự án, nội dung EN/VI
  data/github-snapshot.json  Dữ liệu GitHub công khai dự phòng
  lib/github.ts              API công khai, phân trang, cache, thống kê
  lib/ui.ts                  Chuẩn hóa tìm kiếm, tùy chọn, liên kết dùng chung
  portfolio.css              Bố cục chính, màu sắc và responsive
scripts/
  refresh-github.mjs          Cập nhật metadata, ngôn ngữ, lịch đóng góp
  postbuild.mjs               Tạo trang 404 cho GitHub Pages
docs/
  VERIFICATION.md             Căn cứ nội dung, kết quả kiểm tra, giới hạn
  DESIGN.md                  Sitemap và design system
.github/workflows/deploy.yml Build và deploy GitHub Pages
```

## Chỉnh sửa thông tin

Sửa `profile` trong `src/data/profile.ts`. Nội dung có hai trường `en` và `vi`.

Điều chỉnh nội dung dự án chọn lọc trong `src/App.tsx`. Benchmark C++ có đường dẫn chi tiết riêng tại `/#/project/sorting-algorithm-benchmark`.

Không đưa token vào biến môi trường bắt đầu bằng `VITE_`. Website không cần API key hay backend.

## Dữ liệu GitHub và cache

```sh
npm run refresh:github
```

Script lấy metadata và số byte ngôn ngữ từ các repository công khai trong danh mục `projects` của `phatnbt`. Lịch hoạt động dùng dữ liệu công khai toàn tài khoản trên GitHub. Nếu API lỗi, bản snapshot đã xác minh được giữ lại. Nếu GitHub đổi HTML calendar, lịch cũ được giữ và ngày cập nhật của nó không bị thay đổi.

Workflow build lại hằng ngày lúc **08:00 giờ Việt Nam**, khi push lên `main`, hoặc khi chạy thủ công. Dữ liệu mới được đưa vào artifact triển khai, không tự commit thay đổi vào repo. GitHub có thể tạm dừng workflow theo lịch sau thời gian repo không có hoạt động; khi đó chạy workflow thủ công để bật lại. Nội dung phân tích dự án vẫn do bạn cập nhật sau khi kiểm tra mã nguồn.

## Triển khai GitHub Pages

Website đang hoạt động tại **https://phatnbt.github.io/**. Mã nguồn được quản lý trong [phatnbt/phatnbt.github.io](https://github.com/phatnbt/phatnbt.github.io). Các bước dưới đây mô tả cấu hình triển khai và cách thiết lập lại nếu cần.

1. Tạo **repository công khai riêng** tên `phatnbt.github.io` thuộc tài khoản `phatnbt`.
2. Push mã nguồn lên nhánh `main` của repository đó.
3. Vào **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Chạy workflow **Deploy portfolio to GitHub Pages** hoặc push commit mới.
5. Sau khi job `deploy` thành công, mở **https://phatnbt.github.io/**.

Workflow có sẵn quyền tối thiểu `contents: read`, `pages: write`, `id-token: write`. `GH_TOKEN` chỉ dùng trong tiến trình build để đọc API; không được đóng gói vào client. Không cần tự tạo hoặc dán token cá nhân.

Vite dùng đường dẫn tương đối cho tài nguyên ở trang chính. Trang 404 sử dụng `/assets/…` để tải đúng khi truy cập đường dẫn lồng nhau trên domain gốc. Canonical, sitemap, robots và Open Graph được đặt cho `https://phatnbt.github.io/`. Nếu đổi sang domain hoặc repository con, cần sửa các URL SEO, logic nhận diện pathname và `postbuild.mjs` cho base path mới.

Tham khảo [Vite: GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) và [GitHub: custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Triển khai Vercel

Website: **https://phatnbt-portfolio.vercel.app/**. Project `phatnbt-portfolio` được kết nối với repository GitHub này; push lên `main` tự tạo bản production mới.

`vercel.json` sử dụng preset Vite, Node.js 24 (trong `package.json`), cài dependency bằng `npm ci`, cập nhật snapshot GitHub rồi chạy `npm run build`. Output là `dist`. `.vercelignore` loại các thư mục nghiên cứu, cấu hình cục bộ và biến môi trường khỏi bản upload.

Snapshot của Vercel được cập nhật mỗi lần build. Lịch build hằng ngày trong GitHub Actions áp dụng cho GitHub Pages. Canonical và Open Graph tiếp tục dùng domain GitHub Pages để hai bản hosting có cùng URL chuẩn.

Để deploy bằng CLI khi đã đăng nhập đúng tài khoản:

```sh
npx vercel link --project phatnbt-portfolio
npx vercel deploy --prod
```

Các đường dẫn dự án sử dụng hash nên không cần rewrite SPA. Vercel phục vụ `dist/404.html` cho đường dẫn không tồn tại.

## Tính năng

- Dự án chọn lọc gồm HEALTHINFO IV, benchmark C++ và Sơn Tiến Bảo.
- CV PDF, chứng nhận HEALTHINFO IV và báo cáo benchmark.
- English / Tiếng Việt và bố cục phù hợp màn hình nhỏ.
- Điều hướng bằng bàn phím và hỗ trợ chế độ giảm chuyển động.
- Font tự host, minh họa SVG/CSS, SEO, Open Graph và trang 404.

Trang Liên hệ có GitHub và CV PDF. Xem [ghi chú thiết kế](docs/DESIGN.md) và [căn cứ nội dung](docs/VERIFICATION.md).
