# Báo cáo xác minh nội dung

Ngày kiểm tra: **11/12/2026**, múi giờ Asia/Saigon.

## Thông tin cá nhân

Họ tên, trường UIT – VNU-HCM, ngành Computer Engineering và định hướng Embedded Systems / IoT / Edge AI / AI / Semiconductor Design do người dùng cung cấp. Tên cũng xuất hiện trong README của bài benchmark. Không tự thêm năm học, GPA, niên khóa, công việc, vai trò nhóm hay thành tích.

GitHub công khai: [phatnbt](https://github.com/phatnbt). Hồ sơ API không có email công khai, bio hoặc liên kết cá nhân đã xác minh. Email, LinkedIn và CV để trống trong cấu hình, nên các nút tương ứng được ẩn. Chức năng copy email sẽ bật khi thêm địa chỉ thật.

## Kiểm tra toàn bộ repository công khai

Đã đọc metadata REST API, cây tệp, ngôn ngữ, README nếu có và ba commit gần nhất của cả 12 repository. Với dự án nổi bật, đã đọc thêm mã nguồn hoặc tài liệu kiến trúc. Không clone / sửa / xóa repository gốc.

| Repository                                                                            | Phân loại                         | Nội dung được xác minh                                                                                                                    | Cách trình bày                                                      |
| ------------------------------------------------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [truc_nhat](https://github.com/phatnbt/truc_nhat)                                     | Web / PWA, không phải fork        | P708 Room Manager; lịch trực nhật, ngày ở, điện nước, phân quyền, Firebase realtime; có cấu trúc boot/core/features và tài liệu kiến trúc | Nổi bật, đang phát triển; chưa phân định vai trò cá nhân / nhóm     |
| [sorting-algorithm-benchmark](https://github.com/phatnbt/sorting-algorithm-benchmark) | C++ / thuật toán; bài tập cá nhân | README ghi Nguyễn Bảo Tiến Phát, IT003.R17; 4 chương trình sắp xếp; 10 dãy × 1.000.000 số; results.csv, biểu đồ và báo cáo                | Nổi bật, có số liệu và tài liệu                                     |
| [web-ck](https://github.com/phatnbt/web-ck)                                           | Web / Django, không phải fork     | models.py có flower và custom user; views.py có danh mục, chi tiết, đăng ký, thêm/xóa sản phẩm và trang giỏ hàng; có SQLite               | Nổi bật; chưa xác minh checkout, thanh toán hoặc an toàn production |
| [son-tien-bao-chatbot](https://github.com/phatnbt/son-tien-bao-chatbot)               | AI / RAG; **fork**                | TypeScript, Express, Supabase, Gemini; README và cấu trúc service có hybrid RAG, widget, Zalo và tests                                    | Ghi rõ fork và chưa xác minh đóng góp cá nhân                       |
| [project_30-7](https://github.com/phatnbt/project_30-7)                               | HTML / CSS                        | Trang Sport Shop tĩnh, lưới sản phẩm và asset; nội dung placeholder                                                                       | Dự án thực hành, không tuyên bố e-commerce hoàn chỉnh               |
| [on_tap_t7](https://github.com/phatnbt/on_tap_t7)                                     | HTML / CSS                        | home.html, style.css, ảnh hoa                                                                                                             | Bài thực hành UI                                                    |
| [hoc-grib](https://github.com/phatnbt/hoc-grib)                                       | CSS / HTML                        | example.html, example2.html và CSS                                                                                                        | Bài thực hành Grid                                                  |
| [v-d-flex_box](https://github.com/phatnbt/v-d-flex_box)                               | CSS / HTML                        | flexbox.html, flexbox.css và trang phụ                                                                                                    | Bài thực hành Flexbox                                               |
| [valentine](https://github.com/phatnbt/valentine)                                     | HTML                              | docs/index.html và audio asset                                                                                                            | Thử nghiệm cá nhân; không phát lại audio trong portfolio            |
| [20-5-23](https://github.com/phatnbt/20-5-23)                                         | Placeholder                       | README xác nhận chỉ có test.txt với nội dung hello                                                                                        | Không đưa vào danh sách dự án                                       |
| [phat](https://github.com/phatnbt/phat)                                               | Repository trống                  | size 0, không có cây mã nguồn                                                                                                             | Không đưa vào danh sách dự án                                       |
| [Sport_web_6_8_2022](https://github.com/phatnbt/Sport_web_6_8_2022)                   | Repository trống                  | size 0, không có cây mã nguồn                                                                                                             | Không đưa vào danh sách dự án                                       |

HealthInfo_UIT không có trong danh sách công khai; metadata từ kết nối xác định repository riêng tư. Không đưa mã hay nội dung riêng tư vào website. Không tìm thấy VoxBridge trong các repository công khai thuộc phatnbt. Không suy diễn rằng những dự án đó không tồn tại ở nơi khác.

## Nguồn chính

- [P708 README](https://github.com/phatnbt/truc_nhat/blob/main/README.md), [kiến trúc](https://github.com/phatnbt/truc_nhat/blob/main/docs/ARCHITECTURE.md).
- [Benchmark README](https://github.com/phatnbt/sorting-algorithm-benchmark/blob/main/README.md), [QuickSort](https://github.com/phatnbt/sorting-algorithm-benchmark/blob/main/quick_sort.cpp), [results.csv](https://github.com/phatnbt/sorting-algorithm-benchmark/blob/main/results.csv).
- [Django views](https://github.com/phatnbt/web-ck/blob/main/myhome/views.py), [models](https://github.com/phatnbt/web-ck/blob/main/myhome/models.py).
- [Chatbot README](https://github.com/phatnbt/son-tien-bao-chatbot/blob/main/README.md), [dependencies](https://github.com/phatnbt/son-tien-bao-chatbot/blob/main/package.json).

## Giới hạn và quyết định

- HTTP GET https://truc-nhat.vercel.app/ trả 200. Chưa đăng nhập hoặc thao tác lên dữ liệu phòng. Link được gọi là website, không gắn nhãn demo đã kiểm thử toàn bộ.
- Không tìm thấy URL triển khai đủ căn cứ cho các dự án còn lại; không tự tạo nút demo.
- README benchmark nhắc `build_and_run.cmd`, nhưng helper không xuất hiện trong cây đã kiểm tra. Portfolio không lặp lại hướng dẫn đó như thể tệp có tồn tại.
- Biểu đồ benchmark dùng dataset 3: QuickSort 109.333, std::sort 117.667, HeapSort 312.333, MergeSort 432.333 ms. Không tự chạy lại benchmark hay suy ra hiệu năng trên mọi máy.
- Trang chi tiết benchmark còn hiển thị bản sao nguyên gốc của `charts/sorting_times.png` từ repository, có liên kết nguồn; đã xem và xác nhận biểu đồ so sánh 4 thuật toán trên 10 bộ dữ liệu. Hình gốc có nhãn tiếng Việt và được giữ nguyên.
- Ngôn ngữ API của valentine là rỗng dù có index.html; thống kê giữ nguyên số liệu API, mô tả dự án dựa trên cây mã nguồn.
- Tỷ lệ ngôn ngữ tính theo byte và loại fork. Tỷ lệ này mô tả mã trong repository, không phải phần trăm kỹ năng.
- Không có ảnh chân dung được cung cấp. Hình hero và hình kiến trúc là minh họa SVG/CSS; không dùng ảnh sinh để giả làm ảnh dự án.
- Không có hoạt động lab, giải thưởng, chứng nhận hoặc kinh nghiệm việc làm được xác minh. Phần học thuật chỉ đề cập bài tập IT003.R17.
- Đã tạo repository công khai `phatnbt/phatnbt.github.io` và triển khai tại https://phatnbt.github.io/ bằng GitHub Actions theo yêu cầu của chủ tài khoản. README hồ sơ ở `phatnbt/phatnbt` có banner riêng và liên kết portfolio.

## Kiểm tra kỹ thuật

- `npm test`: **11/11 kiểm thử vượt qua** — 7 kiểm thử dữ liệu và 4 kiểm thử tích hợp giao diện bằng jsdom / Testing Library.
- Đã kiểm tra phân trang API; loại dữ liệu riêng tư; lỗi 403, 429, 500 và mất mạng; cache hết hạn / hỏng; localStorage bị chặn; thống kê loại fork; fallback khi cấu trúc HTML calendar thay đổi.
- Đã kiểm tra kết hợp bộ lọc, trạng thái không có kết quả, reset, tìm tên không dấu, lưu theme / ngôn ngữ qua lần mount mới, Ctrl+K → tìm → chọn dự án bằng bàn phím → quay lại, phím `/` và trạng thái 404.
- `npm run build`: TypeScript và Vite build thành công; tạo được `dist/index.html` và `dist/404.html`. JavaScript entry khoảng 400 kB, khoảng 130 kB gzip (chưa tính các chunk được tải khi cần).
- Bản dev trả HTTP 200. Đã xem trực tiếp bố cục desktop trên Chrome và xác minh chuyển nội dung sang tiếng Việt.
- Bản production được phục vụ bằng `vite preview`: `index.html` và `404.html` đều trả HTTP 200; cả 4 tài nguyên cục bộ được tham chiếu trong mỗi trang tải đúng kiểu nội dung. Đã kiểm tra `og.png`, favicon, robots và sitemap; đường dẫn asset trong 404 dùng gốc domain.
- `npm audit --omit=dev`: không phát hiện lỗ hổng trong dependency chạy production tại thời điểm kiểm tra.
- GitHub Actions đã hoàn tất kiểm thử, build và deploy thành công trên Linux. Sau triển khai, trang chủ, 404, tài nguyên JS/CSS/font, biểu đồ gốc, Open Graph, robots và sitemap đều được kiểm tra qua HTTP. README hồ sơ và banner công khai cũng trả HTTP 200.
- Chưa hoàn tất kiểm tra trực quan light mode, tablet / mobile và focus trap của dialog trên trình duyệt thật. Các breakpoint và hành vi theme có trong mã; jsdom không thay thế kiểm tra layout thật.
- Không coi HTTP 200 của dự án bên ngoài là xác nhận mọi tính năng của nó hoạt động.
