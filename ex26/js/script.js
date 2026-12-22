'use strict';

const form = document.getElementById('frmClb');
const hoTenInput = document.getElementById('hoTen');
const maSvInput = document.getElementById('maSv');
const lopSelect = document.getElementById('lop');
const ketQua = document.getElementById('ketQua');

function clearCustomMessages() {
    if (hoTenInput) {
        hoTenInput.setCustomValidity('');
    }
    if (maSvInput) {
        maSvInput.setCustomValidity('');
    }
}

function hideResult() {
    if (!ketQua) {
        return;
    }
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
}
if (form && hoTenInput && maSvInput && lopSelect && ketQua) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearCustomMessages();

        const hoTen = hoTenInput.value.trim();
        const maSv = maSvInput.value.trim();

        if (!hoTen) {
            hoTenInput.setCustomValidity('Vui lòng nhập họ và tên.');
        }
        if (!maSv) {
            maSvInput.setCustomValidity('Vui lòng nhập mã sinh viên.');
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const lop = lopSelect.value;
        const kyNangInput = form.querySelector('input[name="kn"]:checked');
        const kyNang = kyNangInput ? kyNangInput.value : '';

        ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
        ketQua.classList.remove('d-none');
    });
}
if (form) {
    form.addEventListener('reset', () => {
        clearCustomMessages();
        hideResult();
    });
}

if (hoTenInput) {
    hoTenInput.addEventListener('input', () => {
        hoTenInput.setCustomValidity('');
    });
}

if (maSvInput) {
    maSvInput.addEventListener('input', () => {
        maSvInput.setCustomValidity('');
    });
}