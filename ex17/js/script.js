'use strict';

const registerForm = document.getElementById('register-form');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

const fullNameFeedback = document.getElementById('full-name-feedback');
const emailFeedback = document.getElementById('email-feedback');
const passwordFeedback = document.getElementById('password-feedback');
const confirmPasswordFeedback = document.getElementById('confirm-password-feedback');
const formStatus = document.getElementById('form-status');

const EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[a-zA-Z]{2,}$/;

function setFieldState(input, feedbackEl, isValid, message) {
    input.classList.toggle('ok', isValid);
    input.classList.toggle('loi', !isValid);
    input.setAttribute('aria-invalid', String(!isValid));

    feedbackEl.classList.toggle('ok', isValid);
    feedbackEl.classList.toggle('loi', !isValid);
    feedbackEl.textContent = isValid ? `✓ ${message}` : `✗ ${message}`;
}

function setFormStatus(type, message) {
    if (!formStatus) {
        return;
    }
    formStatus.classList.remove('ok', 'loi');
    if (type) {
        formStatus.classList.add(type);
    }
    formStatus.textContent = message;
}

function validateFullName() {
    if (!fullNameInput || !fullNameFeedback) {
        return false;
    }
    const value = fullNameInput.value.trim();
    if (!value) {
        setFieldState(fullNameInput, fullNameFeedback, false, 'Họ và tên không được để trống');
        return false;
    }
    if (value.length < 2) {
        setFieldState(fullNameInput, fullNameFeedback, false, 'Họ và tên phải có ít nhất 2 ký tự');
        return false;
    }
    setFieldState(fullNameInput, fullNameFeedback, true, 'Hợp lệ');
    return true;
}

function validateEmail() {
    if (!emailInput || !emailFeedback) {
        return false;
    }
    const value = emailInput.value.trim();
    if (!value) {
        setFieldState(emailInput, emailFeedback, false, 'Email không được để trống');
        return false;
    }
    if (/\s/.test(value)) {
        setFieldState(emailInput, emailFeedback, false, 'Email không được chứa khoảng trắng');
        return false;
    }
    if (!value.includes('@')) {
        setFieldState(emailInput, emailFeedback, false, 'Email không hợp lệ (thiếu ký tự @)');
        return false;
    }
    const parts = value.split('@');
    if (parts.length !== 2) {
        setFieldState(emailInput, emailFeedback, false, 'Email không hợp lệ (chỉ được có một ký tự @)');
        return false;
    }
    if (!parts[0]) {
        setFieldState(emailInput, emailFeedback, false, 'Email không hợp lệ (thiếu phần tên trước @)');
        return false;
    }
    if (!parts[1]) {
        setFieldState(emailInput, emailFeedback, false, 'Email không hợp lệ (thiếu tên miền)');
        return false;
    }
    if (!EMAIL_REGEX.test(value)) {
        setFieldState(emailInput, emailFeedback, false, 'Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)');
        return false;
    }
    setFieldState(emailInput, emailFeedback, true, 'Hợp lệ');
    return true;
}

function validatePassword() {
    if (!passwordInput || !passwordFeedback) {
        return false;
    }
    const value = passwordInput.value;
    if (value.length === 0) {
        setFieldState(passwordInput, passwordFeedback, false, 'Mật khẩu không được để trống');
        return false;
    }
    if (value.length < 6) {
        setFieldState(passwordInput, passwordFeedback, false, 'Mật khẩu phải có ít nhất 6 ký tự');
        return false;
    }
    setFieldState(passwordInput, passwordFeedback, true, 'Hợp lệ');
    return true;
}

function validateConfirmPassword() {
    if (!confirmPasswordInput || !confirmPasswordFeedback || !passwordInput) {
        return false;
    }
    const value = confirmPasswordInput.value;
    if (value.length === 0) {
        setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, 'Vui lòng xác nhận mật khẩu');
        return false;
    }
    if (value !== passwordInput.value) {
        setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, 'Mật khẩu xác nhận không khớp');
        return false;
    }
    setFieldState(confirmPasswordInput, confirmPasswordFeedback, true, 'Hợp lệ');
    return true;
}
let confirmTouched = false;

function validateAll() {
    return [
        { valid: validateFullName(), input: fullNameInput },
        { valid: validateEmail(), input: emailInput },
        { valid: validatePassword(), input: passwordInput },
        { valid: validateConfirmPassword(), input: confirmPasswordInput },
    ];
}

if (fullNameInput) {
    fullNameInput.addEventListener('input', () => {
        setFormStatus('', '');
        validateFullName();
    });
}

if (emailInput) {
    emailInput.addEventListener('input', () => {
        setFormStatus('', '');
        validateEmail();
    });
}

if (passwordInput) {
    passwordInput.addEventListener('input', () => {
        setFormStatus('', '');
        validatePassword();
        if (confirmTouched || (confirmPasswordInput && confirmPasswordInput.value.length > 0)) {
            validateConfirmPassword();
        }
    });
}

if (confirmPasswordInput) {
    confirmPasswordInput.addEventListener('input', () => {
        confirmTouched = true;
        setFormStatus('', '');
        validateConfirmPassword();
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();
        confirmTouched = true;
        const results = validateAll();
        const firstInvalid = results.find((item) => !item.valid);

        if (firstInvalid) {
            setFormStatus('', '');
            if (firstInvalid.input) {
                firstInvalid.input.focus();
            }
            return;
        }

        setFormStatus('ok', '✓ Đăng ký tài khoản thành công!');
    });
}