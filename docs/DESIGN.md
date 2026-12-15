# PHAT Engineering Lab

Trang chủ mở bằng cánh tay robot trên PCB. Phần nội dung theo bố cục editorial, với các khu vực giới thiệu, định hướng nghiên cứu, công trình, mô phỏng, kỹ năng, học vấn và liên hệ.

Nền tối dùng `#05070D`, surface `#0D111B`, cyan `#00E5FF` và tím `#8B5CF6`. Space Grotesk dùng cho tiêu đề, Inter cho nội dung, JetBrains Mono cho sơ đồ và nhãn kỹ thuật. Font được phục vụ cùng website.

## Cảnh 3D và mô phỏng

Cánh tay, linh kiện và đường mạch dựng từ hình học Three.js. Cảnh phản ứng với chuột, đổi góc camera theo cuộn, chạy các xung tín hiệu và hỗ trợ tách lớp. SVG hiển thị trước WebGL. Phiên bản di động, chế độ tiết kiệm dữ liệu và chế độ giảm chuyển động cần bật 3D chủ động. Cảnh dừng render khi rời khung nhìn hoặc tab bị ẩn.

VoxBridge minh họa kiến trúc và trạng thái bàn giao bằng dạng sóng tổng hợp, không phát hành tài liệu nội bộ. Mô phỏng SPI sử dụng mode 0 và đọc MOSI ở cạnh lên, từ bit có trọng số cao. Mạch cộng toàn phần dùng bảng chân trị 8 tổ hợp.

## Nghiên cứu thiết kế và giấy phép

Đã đối chiếu cấu trúc trang, component và hình thức tương tác từ Jonathan Jesni, Bruno Simon, Bhavesh6, Adrian Hajdin, Kaden, Aryan Chandra và Naresh Khatri. Thiết kế chọn chuyển động camera ngắn, mô hình phần cứng và mục dự án theo hướng case study. Cảnh robot, hình minh họa, SVG mô phỏng và bố cục được dựng riêng cho portfolio này.

Three.js dùng giấy phép MIT. React Three Fiber và Drei cũng dùng MIT. Motion Primitives và Magic UI dùng MIT. GSAP có giấy phép riêng. Các repo cá nhân chưa ghi rõ giấy phép được xem để nghiên cứu bố cục, không đưa mã hoặc tài sản vào sản phẩm. [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) · [GSAP](https://gsap.com/standard-license/)
