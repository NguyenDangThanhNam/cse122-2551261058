document.addEventListener('DOMContentLoaded', function () {
    const loiChaoEl = document.getElementById('loi-chao');
    const formLich = document.getElementById('form-lich');
    const ketQuaEl = document.getElementById('ket-qua');

    const namEl = ketQuaEl.querySelector('.nam');
    const thangEl = ketQuaEl.querySelector('.thang');
    const ngayEl = ketQuaEl.querySelector('.ngay');
    const thuEl = ketQuaEl.querySelector('.thu');

    // Tự động cập nhật lời chào theo giờ hệ thống khi tải trang
    function capNhatLoiChao() {
        const gio = new Date().getHours();
        if (gio < 12) {
            loiChaoEl.textContent = 'Chào buổi sáng!';
        } else if (gio <= 17) {
            loiChaoEl.textContent = 'Chào buổi chiều!';
        } else {
            loiChaoEl.textContent = 'Chào buổi tối!';
        }
    }

    capNhatLoiChao();

    // Xử lý sự kiện submit trên biểu mẫu tra cứu lịch
    formLich.addEventListener('submit', function (event) {
        event.preventDefault();

        const day = parseInt(document.getElementById('ngay').value, 10);
        const month = parseInt(document.getElementById('thang').value, 10);
        const year = parseInt(document.getElementById('nam').value, 10);

        // Kiểm tra dữ liệu nhập vào
        if (isNaN(day) || isNaN(month) || isNaN(year) || year < 1) {
            alert('Vui lòng nhập đầy đủ Ngày, Tháng, Năm hợp lệ!');
            return;
        }

        // Khởi tạo đối tượng ngày và xử lý chính xác năm < 100
        const date = new Date(year, month - 1, day);
        if (year >= 0 && year < 100) {
            date.setFullYear(year);
        }

        // Kiểm tra ngày hợp lệ (tránh trường hợp như 31/2 bị JS tự động nhảy sang tháng 3)
        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            alert('Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.');
            return;
        }

        // Định dạng thứ trong tuần bằng tiếng Việt, chỉ viết hoa chữ cái đầu tiên
        const rawThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
        const thuTrongTuan = rawThu.charAt(0).toUpperCase() + rawThu.slice(1).toLowerCase();

        // Cập nhật nội dung lên tờ lịch
        namEl.textContent = year;
        thangEl.textContent = 'Tháng ' + month;
        ngayEl.textContent = day;
        thuEl.textContent = thuTrongTuan;
    });
});