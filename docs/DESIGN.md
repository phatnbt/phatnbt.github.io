# Sitemap và design system

## Luồng nội dung

Trang chủ → giới thiệu → lĩnh vực đang khám phá → dự án → bản thân và học tập → kỹ năng → GitHub → hoạt động học thuật đã xác minh → liên hệ.

`/#/project/<repo>` → bối cảnh → chức năng có trong mã nguồn → kiến trúc → căn cứ / giới hạn → nguồn tham khảo → dự án tiếp theo.

Đường dẫn không hợp lệ → trang 404 → về trang chủ.

## Hướng thiết kế

Một cuốn sổ kỹ thuật cá nhân: nền charcoal, typography rõ, điểm nhấn xanh periwinkle, đường kẻ nhẹ và bản vẽ vi mạch đẳng cự do mã SVG tạo ra. Chủ đề hardware là định hướng học tập được cung cấp, không được dùng để ngụ ý đã có kinh nghiệm thiết kế chip.

Dark: nền `#0b0d11`, surface `#11141a`, chữ `#eeeff4`, chữ phụ `#969ca9`, accent `#b0bfff`.

Light: nền `#f7f8fc`, surface `#ffffff`, chữ `#181e2c`, chữ phụ `#5f687b`, accent `#4a5eaf`.

Space Grotesk cho tiêu đề; Inter cho nội dung; monospace cho metadata và minh họa mã. Font được đóng gói cục bộ, bao gồm tiếng Việt.

Các thẻ dự án dùng tỷ lệ bento 1.18 : 1 trên desktop; chuyển về một cột trên mobile. Visual của P708 và chatbot là minh họa kiến trúc có ghi nhãn, không giả là screenshot. Visual benchmark dùng số liệu thật. Thẻ Django dùng đoạn mô hình sản phẩm thật trong source.

Các thành phần có thể dùng lại: Reveal, ProjectVisual, ProjectCard, ProjectDetails, CommandPalette, Github. Nội dung và dự án được tách vào `profile.ts`; trạng thái API tách vào `lib/github.ts`.

Hiệu ứng cuộn chỉ chạy một lần, hover nhẹ, không có animation nền lặp vô hạn. MotionConfig và media query tôn trọng `prefers-reduced-motion`. Theme, ngôn ngữ, bộ lọc đều sử dụng control HTML thật; dialog dùng `<dialog>` để có focus trap và Escape.
