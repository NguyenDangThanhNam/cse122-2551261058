# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang giới thiệu địa danh đồi cát Mũi Né theo bố cục 2 cột ảnh trái – chữ phải bằng CSS Grid, kết hợp tiêu đề đổ bóng kép và khung nội dung viền nét đứt nổi bật.

## Tính năng
- Bố cục 2 cột tỉ lệ `300px 1fr` giữa ảnh đồi cát `images/muine.jpg` (bo góc `8px`, `box-shadow`) và khối nội dung bên phải.
- Tiêu đề **Mũi Né – Huyền bí và quyến rũ** màu vàng đồng `#C9A227`, cỡ `28px`, có hiệu ứng bóng đổ kép (`text-shadow`).
- Khung nội dung viền nét đứt màu cam `2px dashed #E07B00`, bo góc `8px`, gồm 2 đoạn văn giới thiệu địa danh.
- Tô nổi bật 2 từ khóa địa danh **Phan Thiết** và **Hòn Rơm** bằng chữ đậm màu đỏ.
- Responsive tự chuyển bố cục về 1 cột trên màn hình nhỏ (`<= 680px` và `<= 400px`).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `article`, `figure`, `section`, `h1`, `strong`)
- CSS3 (CSS Grid, `text-shadow`, `box-shadow`, `border-style: dashed`, CSS Variables, Media Queries)

## Cấu trúc thư mục
    ex19/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── muine.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Đặt tệp ảnh `muine.jpg` đúng tên vào thư mục `ex19/images/`.
2. Mở tệp `ex19/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
3. Chụp màn hình giao diện lưu thành `ex19/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 19](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`