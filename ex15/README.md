# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng ứng dụng máy tính bỏ túi hoạt động thực tế với bàn phím lưới 4 cột × 5 hàng, màn hình LED xanh lá 2 dòng và bộ tính biểu thức an toàn không dùng `eval()`.

## Tính năng
- Hiển thị biểu thức đang nhập (`.phep-tinh`) và kết quả cỡ `34px` (`.ket-qua`) trên màn hình xanh rêu `#022c22`.
- Bàn phím CSS Grid 4 cột × 5 hàng với nút `0` kéo dài 2 cột (`grid-column: span 2`).
- Hỗ trợ cộng, trừ, nhân, chia, số âm, dấu ngoặc đơn thông minh `( )`, phần trăm `%` và số thập phân.
- Tính toán biểu thức đúng thứ tự ưu tiên bằng thuật toán Shunting-Yard (RPN), an toàn trước chèn mã và xử lý lỗi chia cho `0`.
- Hỗ trợ bấm chuột lẫn bàn phím vật lý (`0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Escape`/`C`).
- Responsive tương thích màn hình máy tính và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `section`, `button`, `noscript`)
- CSS3 (CSS Grid, Flexbox, CSS Variables, Media Queries, `transition`, `transform`)
- JavaScript thuần (Tokenizer, Shunting-Yard, Event Delegation, Keyboard Events)

## Cấu trúc thư mục
    ex15/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Mở tệp `ex15/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
2. Nhập thử phép tính `12 + 8 × 3` rồi bấm `=` để kiểm tra kết quả `36`.
3. Chụp màn hình giao diện lưu thành `ex15/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 15](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`