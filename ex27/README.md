# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới thẻ Card, hộp thoại `<dialog>` gốc của trình duyệt và Accordion dựng trên `<details>` / `<summary>`. Đề bài áp dụng bản cập nhật ngày 10/12/2026 (Bootstrap 5.3 → Bootstrap 6).

## Tính năng
- Lưới responsive `.row.g-7` với `.sm:col-6.lg:col-4` (1 cột trên điện thoại, 2 cột từ `576px`, 3 cột từ `1024px`) hiển thị 3 địa danh: **Hang Sơn Đoòng**, **Đồng bằng sông Cửu Long**, **Động Phong Nha**.
- Ảnh thẻ `.card-img-top` đồng nhất chiều cao `175px` (`object-fit: cover`); nút **Chi tiết** (`.btn-solid.theme-danger.mt-auto.w-100`) luôn căn đều đáy thẻ.
- Khối FAQ `.accordion.theme-primary.mt-7.shadow-sm#ac` gồm 2 mục `<details class="accordion-item" name="ac">` (mục **Kinh nghiệm du lịch** mặc định mở, **Chi phí dự kiến** mặc định đóng) tự đóng/mở lẫn nhau không cần JavaScript.
- Hộp thoại `<dialog class="dialog" id="md">` mở qua `data-bs-toggle="dialog"` và đóng bằng nút `.btn-close` / **Đóng** (`data-bs-dismiss="dialog"`) hoặc phím `Esc`.
- Lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">`, tách hàm `updateDialogContent` để đọc `data-title` / `data-info` từ `event.relatedTarget` và gán an toàn bằng `textContent`.
- Đủ `<meta name="description">`, favicon, biến `:root` kèm `color-scheme`, `:focus-visible`, `prefers-reduced-motion`, responsive và `@media (prefers-color-scheme: dark)`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `section`, `article`, `details`, `summary`, `dialog`, `svg`, `noscript`)
- Bootstrap 6 (`6.0.0-alpha.2`) qua CDN (CSS + JS bundle `type="module"`)
- CSS3 (CSS Variables, `color-scheme`, `object-fit`, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- JavaScript ES Module (`show.bs.dialog`, `event.relatedTarget`, `textContent`)

## Cấu trúc thư mục
    ex27/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 2-son-doong.jpg
    │   ├── 5-mekong.jpg
    │   ├── 6-phong-nha.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex27
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (cần kết nối mạng để tải CDN Bootstrap 6, và phải chạy qua `http.server` hoặc Live Server để `<script type="module">` không bị chặn). Thử bấm nút **Chi tiết** trên từng thẻ, nhấn `Esc` để đóng hộp thoại, và bấm qua lại 2 mục câu hỏi thường gặp.

## Ảnh demo
![Demo Bài 27](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)