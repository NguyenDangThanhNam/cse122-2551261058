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