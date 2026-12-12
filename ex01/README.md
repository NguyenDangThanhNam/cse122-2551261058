Bài 01: Trang thơ "Bốn mùa"
1. Giới thiệu
Dự án xây dựng trang web tĩnh trình bày bài thơ **"Bốn mùa"** gồm 3 khổ thơ theo bố cục khung thẻ cổ điển. Bài tập tập trung vào việc sử dụng thẻ ngữ nghĩa HTML5, biến CSS (`:root`) và kỹ thuật căn giữa khối bằng Flexbox.
2. Cấu trúc thư mục
```text
ex01/
├── index.html          # Tệp cấu trúc nội dung chính của trang thơ
├── css/
│   └── style.css       # Tệp định dạng giao diện, biến màu và bố cục Flexbox
├── images/
│   └── preview.jpg     # Ảnh chụp kết quả giao diện thực tế
└── README.md           # Tài liệu mô tả dự án
```
3. Công nghệ & Kỹ thuật sử dụng
- **HTML5 Semantic:** Sử dụng các thẻ `<article>`, `<h1>`, `<p>`, `<br>`, `<hr>` đúng ngữ nghĩa.
- **CSS3:** Quản lý bảng màu và kích thước tập trung qua biến `:root`, căn giữa toàn trang bằng `display: flex`, kết hợp Google Fonts (`Gelasio` và `Noto Serif`).
4. Hướng dẫn chạy dự án
1. Clone repository về máy hoặc tải mã nguồn dưới dạng `.zip`.
2. Mở thư mục `ex01` bằng **Visual Studio Code**.
3. Nhấn chuột phải vào tệp `index.html` và chọn **Open with Live Server** (hoặc mở trực tiếp tệp `index.html` bằng trình duyệt bất kỳ).
5. Kết quả giao diện
![Giao diện trang thơ Bốn mùa](images/preview.jpg)
6. Thông tin tác giả
- **Họ và tên:** Nguyễn Đăng Thành Nam
- **Mã sinh viên:** 2551261058
- **Môn học:** CSE122