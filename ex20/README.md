# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu
Bài thực hành môn CSE122 nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn CSS3 Filter, Transform và SVG Filter hiện đại, hỗ trợ chuyển đổi trực tiếp giữa 13 hiệu ứng khác nhau không cần JavaScript.

## Tính năng
- Khung trưng bày ảnh `.khung-anh` nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *Special For You* ánh kim bằng `background-clip: text`.
- Thanh điều khiển `.thanh-nut` gồm đủ 13 nút hiệu ứng (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`).
- Mặc định chọn `Gray` (`grayscale(1)`); nút đang chọn sáng màu xanh `#0d6efd`.
- Hiệu ứng `Wave` sử dụng bộ lọc `<svg><filter id="song">` (`feTurbulence` + `feDisplacementMap`).
- Chuyển đổi trạng thái hoàn toàn bằng radio ẩn + selector `:checked ~`, hỗ trợ điều hướng bằng bàn phím (`Tab` / phím mũi tên).
- Responsive trên máy tính, máy tính bảng và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `figure`, `figcaption`, `input[type="radio"]`, `label`)
- Inline SVG (`<filter id="song">`, `feTurbulence`, `feDisplacementMap`)
- CSS3 (`filter`, `transform`, `mask-image`, `background-clip: text`, Flexbox, CSS Variables, Media Queries)

## Cấu trúc thư mục
    ex20/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── hoahong.gif
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Đặt tệp ảnh `hoahong.gif` đúng tên vào thư mục `ex20/images/`.
2. Mở tệp `ex20/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
3. Bấm lần lượt 13 nút trong thanh điều khiển (hoặc dùng phím mũi tên) để kiểm tra từng hiệu ứng.
4. Chụp màn hình giao diện lưu thành `ex20/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 20](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`