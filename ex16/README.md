# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng ứng dụng quản lý công việc cần làm cho phép thêm mới, đánh dấu hoàn thành, xoá công việc và tự động cập nhật bộ đếm số việc chưa hoàn thành bằng JavaScript thuần.

## Tính năng
- Thanh tiêu đề tím đậm (`#6d28d9`) kèm mô tả phụ nổi bật.
- Form nhập công việc hỗ trợ cả nút **Thêm** lẫn nhấn phím `Enter`, có kiểm tra đầu vào rỗng.
- Bấm vào ô vuông `.o-kiem` hoặc toàn bộ dòng công việc để bật/tắt trạng thái hoàn thành (`li.done`).
- Xoá từng công việc bằng nút **Xoá** nền hồng nhạt (`#fde2e2`) chữ đỏ (`#b91c1c`).
- Tự động cập nhật dòng thống kê `Còn X việc chưa hoàn thành` trong `.chan-trang` sau mỗi thao tác.
- Kết xuất DOM an toàn bằng `createElement`, `DocumentFragment` và `textContent`.
- Responsive trên máy tính, máy tính bảng và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `article`, `header`, `form`, `ul`, `li`, `footer`, `noscript`)
- CSS3 (Flexbox, CSS Variables, Media Queries, `transition`)
- JavaScript thuần (quản lý mảng trạng thái, Event Delegation, ARIA checkbox)

## Cấu trúc thư mục
    ex16/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Mở tệp `ex16/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
2. Nhập tên việc mới vào ô nhập và bấm **Thêm** hoặc nhấn `Enter`.
3. Bấm vào dòng việc/ô vuông để đánh dấu hoàn thành, bấm **Xoá** để gỡ việc khỏi danh sách.
4. Chụp màn hình giao diện lưu thành `ex16/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 16](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`