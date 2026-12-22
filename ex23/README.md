# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu
Bài thực hành môn CSE122 xây dựng thư viện ảnh 6 danh thắng Việt Nam theo lưới 3 cột bằng CSS Grid, kết hợp cắt tràn khung, phóng to ảnh mượt mà khi rê chuột (Hover Zoom) và lớp phủ chú thích chuyển sắc ở đáy ảnh.

## Tính năng
- Lưới ảnh 3 cột hiển thị 6 danh thắng: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha.
- Mỗi ô ảnh `.o-anh` bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden` và ảnh cao `180px` với `object-fit: cover`.
- Rê chuột (hoặc focus bàn phím) vào ô ảnh sẽ phóng to mượt mà bằng `transform: scale(1.12)`.
- Lớp phủ `.lop-phu` dùng `<figcaption>` với `position: absolute` và nền `linear-gradient` từ trong suốt sang tối ở đáy ảnh.
- Responsive tự chuyển từ 3 cột sang 2 cột (`<= 768px`) và 1 cột (`<= 480px`).
- Hỗ trợ tự động Dark Mode qua `@media (prefers-color-scheme: dark)` và tôn trọng `prefers-reduced-motion`.

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`main`, `header`, `section`, `figure`, `figcaption`)
- CSS3 (CSS Grid, `object-fit: cover`, `overflow: hidden`, `transform: scale()`, `linear-gradient`, CSS Variables, Media Queries, `prefers-color-scheme`)

## Cấu trúc thư mục
    ex23/
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 2-hang-son-doong.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   ├── 4-fansipan.jpg
    │   ├── 5-dong-bang-song-cuu-long.jpg
    │   ├── 6-phong-nha.jpg
    │   └── preview.jpg
    └── README.md

## Hướng dẫn chạy
Mở PowerShell và chạy lần lượt các lệnh sau:

```powershell
git clone [https://github.com/NguyenDangThanhNam/cse122-2551261058.git](https://github.com/NguyenDangThanhNam/cse122-2551261058.git)
cd cse122-2551261058/ex23
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000` (hoặc mở trực tiếp `ex23/index.html` / chạy Live Server trong VS Code). Rê chuột lên từng ô ảnh để kiểm tra hiệu ứng phóng to và lớp phủ.

## Ảnh demo
![Demo Bài 23](images/preview.jpg)

## Tác giả
- Họ tên: Nguyễn Đăng Thành Nam
- MSSV: 2551261058
- Email: `namkobaka0507@gmail.com`
- GitHub: [NguyenDangThanhNam](https://github.com/NguyenDangThanhNam)
- Repository: [cse122-2551261058](https://github.com/NguyenDangThanhNam/cse122-2551261058)