# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu
Bài thực hành môn CSE122 xây dựng biểu mẫu **Đăng ký tài khoản** có kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) bằng JavaScript thuần, phản hồi trực quan màu đỏ/xanh trực tiếp dưới từng trường nhập.

## Tính năng
- Kiểm tra **Họ và tên** không để trống và tối thiểu 2 ký tự (đã loại bỏ khoảng trắng đầu/cuối).
- Kiểm tra **Email** bằng biểu thức chính quy (Regex) kèm thông báo lỗi cụ thể (thiếu `@`, thiếu tên miền, sai định dạng).
- Kiểm tra **Mật khẩu** tối thiểu 6 ký tự và đối chiếu **Xác nhận mật khẩu** không rỗng, khớp chính xác.
- Tự động kiểm tra lại **Xác nhận mật khẩu** khi người dùng thay đổi **Mật khẩu**.
- Kiểm tra trực tiếp khi gõ (`input` event) và khi bấm nút **Đăng ký** (`submit` event), tự focus vào ô lỗi đầu tiên.
- Giao diện responsive tương thích máy tính và điện thoại.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `form` với `novalidate`, `header`, `label`, `aria-describedby`, `aria-live`, `noscript`)
- CSS3 (Flexbox, CSS Variables, Media Queries, `transition`)
- JavaScript thuần (Regex, DOM API, `input` / `submit` events)

## Cấu trúc thư mục
    ex17/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
1. Mở tệp `ex17/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích Live Server trong VS Code.
2. Nhập thử họ tên hợp lệ (`Nguyễn Văn An`), email thiếu tên miền (`an.nv@`) và mật khẩu dưới 6 ký tự (`123`) để kiểm tra cả trạng thái `✓ Hợp lệ` lẫn báo lỗi `✗`.
3. Chụp màn hình giao diện lưu thành `ex17/images/preview.jpg` nếu muốn hiển thị ảnh demo bên dưới.

## Ảnh demo
![Demo Bài 17](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Repository: `cse122-2551261058`