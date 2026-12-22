# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu
Bài thực hành môn CSE122 xây dựng trang giới thiệu 6 kỳ quan thiên nhiên nổi tiếng của Việt Nam theo bố cục lưới 3 cột × 2 hàng, kết xuất động từng thẻ nội dung từ mảng đối tượng JavaScript.

## Tính năng
- Hiển thị dải tiêu đề xanh lá đậm – chữ vàng nổi bật và đoạn dẫn nhập có đường viền dưới.
- Kết xuất danh sách 6 thẻ kỳ quan từ mảng dữ liệu `WONDERS` trong `js/script.js` bằng `DocumentFragment` và `textContent`.
- Đánh số thứ tự `1.` đến `6.` kèm ảnh `object-fit: cover` cao `150px` và đường nhấn đáy `3px solid #2E7D32`.
- Responsive tự chuyển từ 3 cột (desktop) sang 2 cột (tablet `<= 900px`) và 1 cột (mobile `<= 600px`).

## Công nghệ sử dụng
- HTML5 ngữ nghĩa (`header`, `main`, `article`, `noscript`)
- CSS3 (CSS Grid, Flexbox, CSS Variables, Media Queries, `transform`, `transition`)
- JavaScript thuần (mảng đối tượng, DOM API)

## Cấu trúc thư mục
```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── preview.jpg
└── README.md