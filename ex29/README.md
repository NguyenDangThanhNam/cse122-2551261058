# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng giao diện **Bảng kết quả học tập** kết hợp **Tables**, **Badges** và **Pagination** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Bố cục khung thẻ `.container > .card.shadow-sm > .card-body.p-7` trên nền xám nhạt `.bg-1`, gồm thanh tiêu đề `h4.fw-bold.mb-0` (**Bảng kết quả học tập**) và huy hiệu học kỳ `span.badge.badge-lg.theme-primary` (**Học kỳ 2 - 2026**).
- Bảng dữ liệu đáp ứng `.table-responsive > table.table.table-striped.table-hover.align-middle` tự tạo thanh cuộn ngang ở màn hình hẹp (kiểm tra rõ ở mốc `375px`).
- Phần đầu bảng `<thead data-bs-theme="dark">` (thay cho `.table-dark` đã bỏ ở Bootstrap 6) gồm 6 cột có `scope="col"`: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
- Thân bảng `tbody` hiển thị 5 sinh viên với huy hiệu `.badge.theme-success` (**Đạt**) và `.badge.theme-warning` (**Thi lại**), số liệu căn thẳng bằng `tabular-nums`.
- Thanh phân trang `nav[aria-label] > ul.pagination.justify-content-center.mb-0` gồm **Trước** (`.disabled`), trang **1** (`.active`, `aria-current="page"`), **2**, **3** và **Sau**.
- Tích hợp `<script type="module">` cập nhật lớp `.active`, `aria-current`, trạng thái `disabled` của nút **Trước**/**Sau**, vùng thông báo `aria-live="polite"` và đồng bộ `data-bs-theme` theo chế độ Sáng/Tối của hệ thống (phần dữ liệu mẫu 5 sinh viên giữ nguyên khi chuyển trang).
- Đủ `<meta name="description">`, favicon SVG inline siêu nhẹ, `:root` CSS Variables kèm `color-scheme`, `:focus-visible`, `prefers-reduced-motion`, responsive và Dark Mode không dùng `!important`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `section`, `header`, `table`, `caption`, `thead`, `tbody`, `nav`, `noscript`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (CSS Variables, `color-scheme`, `tabular-nums`, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- JavaScript ES Module (`matchMedia`, `addEventListener`, `Array.from`, `forEach`, `dataset`, `classList`)

## Cấu trúc thư mục
    ex29/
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
cd cse122-2551261058/ex29
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và chạy qua `http.server` hoặc Live Server để `<script type="module">` hoạt động). Thử bấm các trang **1**, **2**, **3**, nút **Trước**/**Sau**, và thu hẹp cửa sổ xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.

## Ảnh demo
![Demo Bài 29](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)