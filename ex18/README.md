# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang bài viết ẩm thực “Bông điên điển – Món ngon mùa nước nổi” sử dụng CSS Grid 2 cột tỉ lệ `2fr 1fr`, kỹ thuật chữ cái đầu rơi (Drop Cap) cho đoạn văn đầu tiên và danh sách đặc sản miền Nam chia 2 cột.

## Tính năng
- Tiêu đề chính 2 dòng trong thẻ `h1` kết hợp `span` (`30px` đậm và `0.6em` nét thường) tông cam `#E65100`.
- Bố cục bài viết 2 cột `.cot-bai` tỉ lệ `2fr 1fr` (`gap: 24px`) giữa nội dung văn bản và ảnh `images/Diendien.jpg` bo góc `8px`.
- Chữ cái đầu rơi (Drop Cap) chữ **M** cỡ `3rem` màu cam `#E65100` chỉ áp dụng cho đoạn văn đầu tiên nhờ `.cot-bai p:first-of-type::first-letter`.
- Hộp phụ `<aside>` “Hương vị miền Nam” viền xanh `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề in nghiêng và danh sách 7 đặc sản chia 2 cột bằng `columns: 2`.
- Responsive tự chuyển bố cục bài viết và danh sách về 1 cột trên màn hình nhỏ.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `article`, `header`, `figure`, `aside`, `ul`, `li`)
- CSS3 (CSS Grid, Multi-column Layout, Pseudo-element `::first-letter`, `:first-of-type`, CSS Variables, Media Queries)

## Cấu trúc thư mục
    ex18/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── Diendien.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Đặt tệp ảnh `Diendien.jpg` đúng tên (viết hoa chữ `D`) vào thư mục `ex18/images/`.
2. Mở tệp `ex18/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
3. Chụp màn hình giao diện lưu thành `ex18/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 18](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`