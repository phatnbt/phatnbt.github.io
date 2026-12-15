# The Engineering Universe

Tài liệu này ghi lại phiên bản 3D trước đây. Portfolio hiện tại có [mô phỏng mạch số 2D](https://phatnbt-portfolio.vercel.app/#logic).

Bản nâng cấp portfolio của Nguyễn Bảo Tiến Phát, sinh viên Kỹ thuật máy tính tại UIT · VNU-HCM. Nội dung dự án tiếp tục lấy từ những repository công khai đã xác minh. Các mô hình CPU và thí nghiệm trong Lab minh họa kiến thức kỹ thuật.

## Giao diện và tương tác

| Khu vực             | Triển khai                                                                                                                                                                                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mở đầu              | Dòng chữ mô phỏng khởi động và logo PHAT.DEV hiện trong khoảng 1,4 giây. Nội dung trang dùng được ngay. Có nút bỏ qua, giới hạn một lần mỗi phiên, tắt theo cài đặt giảm chuyển động.                                                                                       |
| Hero                | CPU 3D gồm nắp tản nhiệt, die silicon, đế đóng gói, chân kết nối, PCB, đường mạch và xung tín hiệu. Mô hình phản ứng theo con trỏ. ScrollTrigger điều chỉnh khoảng cách giữa các lớp và góc camera khi cuộn. Nút tách lớp dùng được trên màn hình cảm ứng và bằng bàn phím. |
| Giới thiệu và dự án | Thẻ giới thiệu holographic, đổ sáng theo con trỏ, bento grid, tilt và biến đổi riêng trên từng nhóm dự án. Danh mục gồm benchmark C++ và portfolio 3D. Các thẻ có liên kết nguồn, trạng thái, số liệu GitHub và liên kết demo khi có dữ liệu.                               |
| Technology Universe | Bảy nhóm công nghệ quanh CPU, quỹ đạo phát sáng và bảng thông tin. Chọn công nghệ để xem repository có bằng chứng sử dụng. Nhóm phần cứng có trạng thái đang tìm hiểu. Nhóm AI liên kết đến chứng nhận trình bày tại HEALTHINFO IV.                                         |
| Engineering Lab     | CPU tách lớp, Bubble Sort từng bước, bảng băm chaining với khóa nhập được và mô phỏng tần số sóng sin. Lab dùng HTML/CSS để các demo không phụ thuộc GPU.                                                                                                                   |
| GitHub              | Dashboard dùng API và snapshot công khai đã có. Lịch hoạt động cho phép chọn ngày bằng chuột, cảm ứng hoặc phím mũi tên. Cột ngày thể hiện mức cường độ từ GitHub.                                                                                                          |
| Điều hướng          | Dock, nút phản hồi con trỏ, Ctrl+K, thanh tiến độ, hiệu ứng chuyển trang và cuộn mượt gốc của trình duyệt.                                                                                                                                                                  |

## Tham khảo và giấy phép

Đã đối chiếu README, cấu trúc nguồn, dependencies, giấy phép và tài liệu hoặc demo công khai của các nguồn sau. Mô hình dùng geometry tạo trong mã. Wireframe, đường mạch, chiếu sáng, CSS, các demo Lab và mockup đều do dự án viết. Không tải GLB, texture, chân dung hay ảnh từ các thư viện giao diện.

| Nguồn                                                                                                                                                                                    | Cách dùng                                                                                        | Giấy phép hoặc kết quả kiểm tra                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [React Bits](https://github.com/DavidHDev/react-bits) · [thư viện](https://reactbits.dev/)                                                                                               | Tham khảo các dạng mở đầu, spotlight và chuyển động lớp nội dung.                                | MIT + Commons Clause v1.0 tại thời điểm kiểm tra.                                              |
| [Magic UI](https://github.com/magicuidesign/magicui) · [Dock](https://magicui.design/docs/components/dock) · [Orbiting Circles](https://magicui.design/docs/components/orbiting-circles) | Tham khảo tương tác dock, quỹ đạo và Animated Beam.                                              | MIT.                                                                                           |
| [JavaScript Mastery 3D Portfolio](https://github.com/adrianhajdin/3d-portfolio)                                                                                                          | Tham khảo cấu trúc một portfolio dùng R3F, GSAP và các lớp giao diện.                            | Không xác định được giấy phép của repo và asset từ nguồn đã kiểm tra. Chỉ tham khảo kiến trúc. |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) · [Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)                                          | Dependency cung cấp Canvas, useFrame và chế độ dừng render.                                      | MIT.                                                                                           |
| [Drei](https://github.com/pmndrs/drei) · [tài liệu](https://pmndrs.github.io/drei/)                                                                                                      | Tham khảo cách tổ chức camera, môi trường và helpers. Scene dùng Three.js addons cho môi trường. | MIT.                                                                                           |
| [React Postprocessing](https://github.com/pmndrs/react-postprocessing) · [postprocessing](https://github.com/pmndrs/postprocessing)                                                      | EffectComposer, Bloom và DepthOfField được lazy load khi bật mức đồ họa cao.                     | MIT và Zlib.                                                                                   |
| [Vanta](https://github.com/tengbao/vanta) · [demo](https://www.vantajs.com/)                                                                                                             | Tham khảo cách dùng hạt và phối màu nền.                                                         | MIT.                                                                                           |
| [Three.js](https://github.com/mrdoob/three.js) · [examples](https://threejs.org/examples/)                                                                                               | BufferGeometry, instancing, vật liệu, ánh sáng và môi trường tạo bằng RoomEnvironment.           | MIT.                                                                                           |
| [Aceternity UI](https://ui.aceternity.com/components) · [3D Card Effect](https://ui.aceternity.com/components/3d-card-effect)                                                            | Tham khảo hành vi tilt, spotlight và chuyển động giữa các lớp.                                   | Điều khoản tùy loại tài nguyên. Không nhập mã thành phần.                                      |
| [LYGIA](https://github.com/patriciogonzalezvivo/lygia)                                                                                                                                   | Nguồn bổ sung về shader và cách tổ chức toán học hình ảnh.                                       | Prosperity Public License 3.0 theo LICENSE của repo. Chỉ đọc tham khảo.                        |
| [GSAP](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Lenis](https://github.com/darkroomengineering/lenis)                                                                          | GSAP ScrollTrigger cung cấp tiến độ cuộn cho scene. Cuộn và điều hướng anchor dùng trình duyệt.  | GSAP Standard License, Lenis MIT.                                                              |

Xem thông báo giấy phép của thư viện tích hợp trong [third-party-notices.txt](../public/third-party-notices.txt). Biểu đồ benchmark hiện có được lấy từ [repository gốc](https://github.com/phatnbt/sorting-algorithm-benchmark), với liên kết nguồn trong trang dự án. Mục Nghiên cứu ghi nhận chứng nhận trình bày nhóm tại HEALTHINFO IV và liên kết đến bản trích công khai.

## Hiệu năng và khả năng truy cập

- Một Canvas tại hero. Scene và hậu kỳ được tải theo nhu cầu. PCB, chân chip và die dùng instanced meshes. Không tải texture hoặc model ngoài.
- DPR tối đa 1,35. Thiết bị cấu hình thấp chạy chế độ nhẹ với ít xung tín hiệu hơn. Scene tự giảm chất lượng khi thời gian trung bình của khung hình vượt ngưỡng. Render dừng khi khu vực ra khỏi viewport hoặc tab bị ẩn.
- Khi WebGL 2 khởi tạo lỗi, khi mất context, khi tiết kiệm dữ liệu hoặc bật giảm chuyển động, giao diện còn hình tĩnh và nút xem lớp bằng CSS. Trang dự án, Lab và GitHub không phụ thuộc Canvas.
- Màn hình cảm ứng và trình dựng hình bằng phần mềm hiển thị minh họa trước, có nút bật 3D khi thiết bị hỗ trợ. Hiệu ứng hậu kỳ chỉ tải sau khi scene chạy đủ ổn định trên GPU.
- Lịch đóng góp dùng một điểm tab, người dùng di chuyển ngày bằng phím mũi tên. Các demo dùng nút, slider và trường nhập HTML.

## Build và triển khai

Chạy `npm test` và `npm run build` bằng Node.js 24. GitHub Pages và Vercel nhận bản mới khi push lên `main`. Bản Vite gồm `dist/index.html` và `dist/404.html`. URL triển khai dùng chung repository portfolio.

- GitHub Pages: https://phatnbt.github.io/
- Vercel: https://phatnbt-portfolio.vercel.app/

## Kiểm tra

- TypeScript, build production và 11 kiểm thử hiện có đều qua. Bộ kiểm thử API bao gồm rate limit 403/429, mất mạng, bộ nhớ đệm và loại repository riêng tư.
- Chrome desktop 1440 × 900 chạy WebGL qua SwiftShader, nút tách/lắp lớp, bằng chứng công nghệ, bốn bài Lab, di chuyển lịch bằng phím mũi tên, Ctrl+K, đổi ngôn ngữ và đổi nền sáng.
- Chrome mobile 390 × 844 đã kiểm tra không tràn ngang, bố cục khi giảm chuyển động và tách lớp CSS bằng cảm ứng. Khi tắt WebGL 2, trang vẫn hiển thị CPU minh họa. Axe không báo vi phạm WCAG A/AA trong lượt kiểm tra mobile.
- Vite giữ WebGL trong một chunk tải riêng khoảng 246 kB gzip, cộng khoảng 43 kB gzip cho hậu kỳ tùy chọn. Chưa có đo FPS trên GPU vật lý hoặc dữ liệu Core Web Vitals từ người truy cập thật.
