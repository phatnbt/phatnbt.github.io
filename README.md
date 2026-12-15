# Nguyễn Bảo Tiến Phát — Portfolio

[![Deploy portfolio to GitHub Pages](https://github.com/phatnbt/phatnbt.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/phatnbt/phatnbt.github.io/actions/workflows/deploy.yml)

**[GitHub Pages](https://phatnbt.github.io/)** · **[Vercel](https://phatnbt-portfolio.vercel.app/)** · **[GitHub profile](https://github.com/phatnbt)**

![Portfolio cover: Nguyễn Bảo Tiến Phát — Computer Engineering](public/og.png)

Portfolio tĩnh dùng React, TypeScript, Vite, Tailwind CSS, Motion và Lucide. Thiết kế riêng lấy cảm hứng từ vi mạch, có English / Tiếng Việt và giao diện sáng / tối.

**The Engineering Universe** bổ sung CPU 3D với chế độ tách lớp, thẻ dự án tương tác, lịch đóng góp GitHub có điều khiển bàn phím và bốn demo Engineering Lab. Xem [thiết kế, nguồn tham khảo và giấy phép](docs/ENGINEERING-UNIVERSE.md).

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
  components/                Thẻ và chi tiết dự án, minh họa, bảng lệnh
  data/profile.ts            Thông tin cá nhân, dự án, nội dung EN/VI
  data/github-snapshot.json  Dữ liệu GitHub công khai dự phòng
  lib/github.ts              API công khai, phân trang, cache, thống kê
  lib/ui.ts                  Chuẩn hóa tìm kiếm, tùy chọn, liên kết dùng chung
  styles.css                 Design tokens và responsive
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

- `email`: chỉ thêm địa chỉ bạn muốn công khai; nút email và sao chép sẽ tự xuất hiện.
- `linkedin`: thêm URL hồ sơ đã xác minh để bật liên kết.
- `cv`: đặt CV thật trong `public/`, ví dụ `public/cv.pdf`, rồi đặt giá trị `./cv.pdf`.
- `interests`: các lĩnh vực định hướng, không phải khẳng định năng lực.
- `projects`: danh mục dự án chọn lọc theo định hướng Kỹ thuật máy tính, có chức năng và vai trò được xác minh.

Để thêm dự án, thêm một đối tượng `Project` vào `projects`: `id` đúng tên repo, tên hiển thị, mô tả EN/VI, `category`, `tags`, `features`, `architecture`, `limitation`, `sources`. Đặt `featured: true` nếu muốn xuất hiện mặc định. Mỗi dự án có URL dạng `/#/project/<repo-name>`, hoạt động trực tiếp trên GitHub Pages và có thể chia sẻ / tải lại.

Không đưa token vào biến môi trường bắt đầu bằng `VITE_`. Website không cần API key hay backend.

## Dữ liệu GitHub và cache

```sh
npm run refresh:github
```

Script lấy metadata và số byte ngôn ngữ từ các repository công khai trong danh mục `projects` của `phatnbt`. Lịch hoạt động dùng dữ liệu công khai toàn tài khoản trên GitHub. Nếu API lỗi, bản snapshot đã xác minh được giữ lại. Nếu GitHub đổi HTML calendar, lịch cũ được giữ và ngày cập nhật của nó không bị thay đổi.

Trình duyệt cập nhật danh sách repository, stars, forks, ngôn ngữ chính và ngày push qua REST API không xác thực. Kết quả được cache một giờ trong localStorage. Khi bị giới hạn, mất mạng hoặc storage không khả dụng, trang vẫn dùng snapshot đi kèm. Lịch đóng góp và tỷ lệ ngôn ngữ được cập nhật lúc build; số byte của bản fork không được tính vào thống kê kỹ năng. Lịch thể hiện mức hoạt động 0–4 từ GitHub, không tự suy ra số commit hoặc contribution.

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

Snapshot của Vercel được cập nhật mỗi lần build; thống kê repository trong trình duyệt vẫn được làm mới qua API và cache một giờ. Lịch build hằng ngày trong GitHub Actions áp dụng cho GitHub Pages. Canonical và Open Graph tiếp tục dùng domain GitHub Pages để hai bản hosting có cùng URL chuẩn.

Để deploy bằng CLI khi đã đăng nhập đúng tài khoản:

```sh
npx vercel link --project phatnbt-portfolio
npx vercel deploy --prod
```

Các đường dẫn dự án sử dụng hash nên không cần rewrite SPA. Vercel phục vụ `dist/404.html` cho đường dẫn không tồn tại.

## Tính năng

- Trang chi tiết benchmark C++ và portfolio 3D. Thống kê repository trên website dùng cùng danh mục chọn lọc.
- Mục Nghiên cứu gồm bài trình bày tại HEALTHINFO IV và trích đoạn công khai của chứng nhận. Tệp gốc được lưu cục bộ dưới `private/`.
- Tìm kiếm không phân biệt dấu, lọc lĩnh vực và công nghệ, trạng thái không có kết quả.
- Ctrl+K / Cmd+K, điều hướng bảng lệnh bằng phím mũi tên và Enter; Escape để đóng.
- Phím `/` để tập trung ô tìm dự án.
- English / Tiếng Việt, theme lưu lựa chọn, menu di động, tiến trình cuộn.
- Skip link, focus rõ ràng, dialog có focus trap, hỗ trợ reduced motion.
- Font tự host, minh họa SVG/CSS, SEO, Open Graph và trang 404.

Các thông tin chưa được cung cấp: email công khai, LinkedIn, CV, mốc nhập học / tốt nghiệp, kinh nghiệm làm việc, giải thưởng và chứng nhận. Website không tự tạo những thông tin này. Chi tiết: `docs/VERIFICATION.md`.
