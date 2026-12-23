# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu
Bài thực hành tổng hợp khép lại 30 bài giao diện Web môn CSE122, xây dựng giao diện **Bảng điều khiển quản trị — CSE.TLU Admin** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Bố cục toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100` gồm thanh bên cố định `.sidebar` (`230px`, nền tối `.bg-inverse.fg-white.p-5`) và vùng nội dung chính co giãn `main.col.p-7`.
- Menu dọc `ul.nav.flex-column.gap-1.mt-5` gồm 4 mục (`Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`), mục đang chọn mang `.active.bg-primary.fg-white.rounded` và `aria-current="page"`.
- Hàng 4 thẻ KPI `.row.g-5.mb-7` chia 4 cột từ `md` (`>= 768px`) bằng `.md:col-3`: **Sinh viên** (`128` — `80%`), **Đã nộp** (`96` — `75%`), **Chưa nộp** (`32` — `25%`), **Điểm TB** (`7.8` — `78%`), thanh tiến độ cao `6px` qua `--bs-progress-height: 6px`.
- Khối **Tiến độ theo chương** dùng `.card.shadow-sm.border-0` kết hợp `ul.list-group.list-group-flush` gồm 4 chương kèm huy hiệu trạng thái `.badge.theme-*`.
- Tích hợp `<script type="module">` chuyển đổi trạng thái `.active` trên thanh menu dọc, thông báo `aria-live="polite"` và đồng bộ `data-bs-theme` theo hệ thống.
- CSS khai thác cơ chế `@layer` của Bootstrap 6 (0 khai báo `!important`), đủ `<meta name="description">`, favicon SVG inline siêu nhẹ, `:root` kèm `color-scheme`, `:focus-visible`, `prefers-reduced-motion`, responsive và Dark Mode.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`aside`, `nav`, `main`, `header`, `section`, `article`, `noscript`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (`@layer` override, CSS Variables, `color-scheme`, `tabular-nums`, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- JavaScript ES Module (`matchMedia`, `addEventListener`, `Array.from`, `forEach`, `classList`)

## Cấu trúc thư mục
    ex30/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone https://github.com/NguyenDangThanhNam/cse122-2551261058.git
cd cse122-2551261058/ex30
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và chạy qua `http.server` hoặc Live Server để `<script type="module">` hoạt động). Thử bấm qua lại 4 mục trên sidebar và thu hẹp cửa sổ xuống dưới `768px` để kiểm tra bố cục xếp dọc.

## Ảnh demo
![Demo Bài 30](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)