# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu
Bài thực hành môn CSE122 minh họa kỹ thuật chuyển đổi Dark / Light Theme bằng CSS Custom Properties (`:root` và `body.toi`), nút gạt hình viên thuốc điều khiển qua JavaScript và hiệu ứng chuyển màu mượt bằng `transition`.

## Tính năng
- Hệ thống biến màu chuẩn theo đặc tả: `:root` cho chế độ Sáng (`--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`) và `body.toi` cho chế độ Tối (`--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`).
- Thanh đầu trang `.thanh-dau` gồm tiêu đề **Chế độ Tối / Sáng** và nút gạt `.cong-gat` (`64px × 32px`) có chấm tròn trượt mượt.
- Nút gạt bật/tắt class `.toi` trên `<body>`, đồng bộ trạng thái `aria-checked`, dòng thông báo chế độ hiện hành và lưu lựa chọn vào `localStorage`.
- Tự động nhận diện giao diện hệ thống qua `@media (prefers-color-scheme: dark)` khi người dùng chưa tự chọn.
- Chuyển màu mượt bằng `transition` kèm tôn trọng thiết lập `prefers-reduced-motion`.
- Giao diện responsive trên máy tính và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `article`, `button[role="switch"]`, `noscript`)
- CSS3 (CSS Custom Properties, Flexbox, `transition`, Media Queries, `prefers-color-scheme`, `prefers-reduced-motion`)
- JavaScript thuần (DOM class toggle, `matchMedia`, `localStorage`, ARIA state sync)

## Cấu trúc thư mục
    ex22/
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
cd cse122-2551261058/ex22
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc mở trực tiếp `ex22/index.html` / chạy Live Server trong VS Code). Bấm nút gạt ở góc phải để kiểm tra chuyển đổi giữa chế độ Sáng và Tối.

## Ảnh demo
![Demo Bài 22](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)