# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Giới thiệu
Bài thực hành môn CSE122 xây dựng biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN kết hợp JavaScript thuần xử lý kiểm tra hợp lệ và hiển thị hộp thông báo kết quả. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Thẻ biểu mẫu `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) có header nền xanh lá `.bg-success.fg-contrast-success`.
- Lưới biểu mẫu `form#frmClb.row.g-5` với thuộc tính `data-bs-validate` (`:user-invalid`), chia 2 cột từ `md` (`>= 768px`) bằng `.md:col-6`.
- Đầy đủ trường dữ liệu: Họ và tên, Mã sinh viên, Email (bắt buộc), Lớp (`<select class="form-control">` gồm `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`), 3 radio Kỹ năng yêu thích nằm ngang (`HTML5 / CSS3`, `JavaScript`, `Bootstrap 6`), Mục tiêu tham gia và checkbox cam kết.
- Nút **Nhập lại** (`btn-solid theme-secondary`) và **Đăng ký ngay** (`btn-solid theme-success`) không cần lớp `.btn` của Bootstrap 5.
- Kiểm tra hợp lệ bằng `checkValidity()` (chặn khoảng trắng rỗng), hiển thị kết quả an toàn bằng `textContent` trong `#ketQua` (`.alert.theme-success`) và tự ẩn lại khi bấm **Nhập lại**.
- CSS tùy chỉnh dùng biến `:root`, hỗ trợ responsive, `:focus-visible`, `prefers-reduced-motion` và `@media (prefers-color-scheme: dark)`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `section`, `header`, `form`, `label`, `select`, `textarea`, `button`, `noscript`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (CSS Variables, Grid/Flexbox, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- JavaScript thuần (`defer`, Constraint Validation API, `textContent`)

## Cấu trúc thư mục
    ex26/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex26
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và chạy qua `http.server` hoặc Live Server để `<script type="module">` hoạt động).

## Ảnh demo
![Demo Bài 26](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)