# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang cổng thông tin gồm 4 vùng rõ rệt (Banner, Menu, Main, Quảng cáo) bằng `grid-template-areas` thay thế thẻ `<frameset>` lỗi thời, có hỗ trợ responsive và dark mode qua CSS Variables.

## Tính năng
- Bố cục 4 vùng khai báo bằng `grid-template-areas: "banner banner banner" "menu main qc"` với lưới `200px 1fr 180px`.
- Vùng Banner (`grid-area: banner`) kéo dài suốt 3 cột, kết hợp nền đỏ `#C62828` với ảnh `Nen_banner.jpg`, logo `LogoTT.gif` và tiêu đề **Hệ thống bài tập Lập trình Web**.
- Vùng Menu dọc (`grid-area: menu`, rộng `200px`) chuyển sắc đỏ `#C62828` → `#8E0000` gồm 4 liên kết danh mục bài tập.
- Vùng nội dung chính (`grid-area: main`) hiển thị tiêu đề đỏ, thanh từ khóa nền vàng nhạt (`Đảo chuỗi`, `Phân tích chuỗi`, `Tìm và thay thế`) và khung bài tập mẫu.
- Vùng quảng cáo (`grid-area: qc`) bố trí 2 ảnh `Qcao01.gif` và `Qcao02.gif` xếp dọc bên phải.
- Responsive tự gộp về 1 cột theo thứ tự `banner → menu → main → qc` ở màn hình `<= 768px`.
- Hỗ trợ tự động Dark Mode bằng `@media (prefers-color-scheme: dark)` thông qua bộ biến `:root`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `aside`, `ul`, `li`)
- CSS3 (`grid-template-areas`, CSS Grid, Flexbox, `linear-gradient`, CSS Variables, Media Queries, `prefers-color-scheme`)

## Cấu trúc thư mục
    ex21/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── LogoTT.gif
    │   ├── Nen_banner.jpg
    │   ├── Qcao01.gif
    │   ├── Qcao02.gif
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex21
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc mở trực tiếp `ex21/index.html` / chạy Live Server trong VS Code). Thu nhỏ cửa sổ xuống dưới `768px` để kiểm tra giao diện 1 cột.

## Ảnh demo
![Demo Bài 21](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)