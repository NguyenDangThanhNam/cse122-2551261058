# Bài 13: Đồng hồ số điện tử thời gian thực

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang đồng hồ số điện tử hiển thị giờ hệ thống theo định dạng `hh:mm:ss` bằng bộ ảnh số GIF và lời chào thay đổi theo buổi trong ngày.

## Tính năng
- Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`) để ánh xạ sang ảnh `00.gif`–`09.gif`.
- Cập nhật đồng hồ mỗi giây bằng `setInterval(capNhat, 1000)` và chạy ngay lần đầu khi tải trang.
- Nhấp nháy hai dấu hai chấm `haicham.gif` đồng bộ theo giây bằng `opacity` (không gây nhảy bố cục).
- Hiển thị lời chào thay đổi theo giờ hệ thống (buổi sáng, buổi chiều, buổi tối).
- Responsive trên màn hình máy tính, máy tính bảng và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `footer`, `role="timer"`)
- CSS3 (Flexbox, CSS Variables, Media Queries)
- JavaScript thuần (`Date`, DOM, `setInterval`)

## Cấu trúc thư mục
```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif ... 09.gif
│   ├── haicham.gif
│   └── preview.jpg
└── README.md