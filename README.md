# Tools

Doodle QR và Img2Ascii dùng chung trang chủ, thanh điều hướng và bộ chọn VI/EN. Ngôn ngữ được lưu trên trình duyệt. Dùng `?lang=en` hoặc `?lang=vi` để mở trực tiếp một ngôn ngữ.

Mở [trang công cụ](docs/index.html) bằng trình duyệt hoặc chạy `python -m http.server 8080 --directory docs` rồi truy cập `http://localhost:8080/`. Trang hoạt động bằng HTML, CSS và JavaScript, không cần cài gói npm. Để dùng GitHub Pages, chọn nhánh chứa bản web và thư mục `/docs`.

- **Img2Ascii** nhận ảnh qua chọn tệp, kéo thả hoặc dán từ clipboard. Có thể chỉnh số cột, độ tương phản, bộ ký tự và màu, sau đó sao chép hoặc tải TXT và PNG. GIF dùng một khung hình.
- **Doodle QR** tạo mã QR từ URL, hỗ trợ 24 họa tiết, phát lại nét vẽ và tải PNG. Các thư viện QR và thông báo giấy phép được nhúng trong trang.

Ảnh và nội dung QR được xử lý tại trình duyệt. Phiên bản Java ban đầu được giữ nguyên.
