# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng bảng giá 3 gói khoá học (Starter, Pro, Team) bằng HTML5 và CSS3 thuần (không nạp Bootstrap), sử dụng CSS Grid 3 cột kết hợp Flexbox dọc để căn đều chiều cao thẻ và làm nổi bật gói Pro ở giữa. Nội dung gói Pro đã áp dụng bản cập nhật ngày 10/12/2026 (`Bootstrap 6`).

## Tính năng
- Lưới 3 cột `repeat(3, 1fr)` hiển thị 3 gói: **Starter** (`0 đ`), **Pro** (`499 k/tháng` — gồm `Bootstrap 6`) và **Team** (`1.2 tr/tháng`).
- Thẻ nổi bật `.plan.hot` có viền tím chàm `2px solid #4f46e5`, nhấc cao bằng `transform: translateY(-10px)`, đổ bóng màu `rgba(79, 70, 229, 0.22)` và nút **Đăng ký ngay** nền `#4f46e5` chữ trắng.
- Cả ba thẻ cao bằng nhau và ba nút hành động nằm thẳng hàng ở đáy nhờ Flexbox dọc với `flex: 1` trên danh sách quyền lợi.
- Hiệu ứng chuyển động mượt khi rê chuột/focus và tôn trọng `prefers-reduced-motion`.
- Màn hình hẹp (`<= 768px`) tự chuyển về 1 cột và bỏ `translateY` của gói Pro.
- Hỗ trợ tự động Dark Mode qua `@media (prefers-color-scheme: dark)` thông qua biến `:root`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `article`, `ul`, `li`, `button`)
- CSS3 thuần (CSS Grid, Flexbox, `transform`, `box-shadow`, `transition`, CSS Variables, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)

## Cấu trúc thư mục
    ex24/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex24
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc mở trực tiếp `ex24/index.html` / chạy Live Server trong VS Code). Thu nhỏ cửa sổ xuống dưới `768px` để kiểm tra lưới chuyển về 1 cột và bỏ nâng thẻ Pro.

## Ảnh demo
![Demo Bài 24](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)