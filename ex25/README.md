# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang chủ du lịch **CSE.TLU Travel** bằng thư viện **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN, kết hợp thanh điều hướng Drawer co giãn, khối Hero Banner, lưới 12 cột gồm 3 thẻ địa danh đồng chiều cao và chân trang. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Thanh điều hướng `.navbar.lg:navbar-expand.bg-primary` với `data-bs-theme="dark"`; dưới `1024px` thu gọn thành nút hamburger mở `<dialog class="drawer drawer-end">`.
- Khối Hero Banner đặt trong `.container.py-7` với tiêu đề `h1.fs-3xl.fw-bold` **Khám phá Việt Nam** và mô tả phụ `p.fg-3.mb-0`.
- Lưới 3 cột `.row.g-7` + `.md:col-4` hiển thị **Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan** bằng `.card.h-100.shadow-sm`.
- Đồng bộ chiều cao ảnh thẻ bằng `.card-img-top` (`height: 180px; object-fit: cover`).
- Chân trang `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị thông tin bản quyền.
- CSS bổ sung dùng biến `:root`, hỗ trợ responsive, `:focus-visible`, `prefers-reduced-motion` và `@media (prefers-color-scheme: dark)`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `nav`, `dialog`, `main`, `section`, `article`, `footer`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (CSS Variables, Flexbox, Media Queries, `object-fit`, `prefers-color-scheme`)

## Cấu trúc thư mục
    ex25/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   ├── 4-fansipan.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex25
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và nên chạy qua `http.server` hoặc Live Server để `<script type="module">` không bị chặn CORS). Thu hẹp cửa sổ xuống dưới `1024px` để kiểm tra nút hamburger mở Drawer menu.

## Ảnh demo
![Demo Bài 25](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)