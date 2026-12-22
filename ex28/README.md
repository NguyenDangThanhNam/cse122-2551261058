# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang **Khám phá điểm đến** kết hợp **Carousel** (dựng trên CSS `scroll-snap`) và **Nav Pills / Tab Content** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Nội dung đặt trong `.container` (`max-width: 900px`), nền trang `.bg-1`, tiêu đề `h1.text-center.fg-primary.fw-bold` **Khám phá điểm đến**.
- Trình chiếu ảnh `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` gồm 3 slide (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`), ảnh cao `360px` (`object-fit: cover`).
- Hộp chú thích tự dựng bằng lớp tiện ích (`position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3`) thay thế `.carousel-caption` đã bỏ ở Bootstrap 6.
- Hàng điều khiển phủ `.carousel-overlay-controls` gồm nút Trước (`btn-icon btn-subtle theme-secondary`), 3 nút chỉ mục `.carousel-indicators` và nút Tiếp.
- Thanh 3 tab `ul.nav.nav-pills` căn giữa bằng `div.d-flex.justify-content-center.mt-9` (`Giới thiệu`, `Lịch trình`, `Chi phí`) dùng `data-bs-toggle="tab"` chuyển đổi mượt mà 3 khung `.tab-pane` trong `.tab-content` (không cần `.fade`).
- Đủ `<meta name="description">`, favicon, biến `:root` kèm `color-scheme`, `:focus-visible`, `prefers-reduced-motion`, responsive và `@media (prefers-color-scheme: dark)`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `section`, `ul`, `li`, `button`, `noscript`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (CSS Variables, `color-scheme`, `object-fit`, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)

## Cấu trúc thư mục
    ex28/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 2-son-doong.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex28
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và chạy qua `http.server` hoặc Live Server để `<script type="module">` không bị chặn). Bấm nút lùi/tiến, các chấm chỉ mục trên Carousel và chuyển qua lại 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí** để kiểm tra.

## Ảnh demo
![Demo Bài 28](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)