'use strict';

const STORAGE_KEY = 'ex22-theme';
const themeToggle = document.getElementById('theme-toggle');
const themeStatus = document.getElementById('theme-status');
const darkModeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

let hasSavedPreference = false;

function readSavedTheme() {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') {
            hasSavedPreference = true;
            return saved;
        }
    } catch (error) {
        return null;
    }
    return null;
}

function saveTheme(theme) {
    try {
        window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
        return;
    }
}

function getInitialIsDark() {
    const saved = readSavedTheme();
    if (saved) {
        return saved === 'dark';
    }
    return Boolean(darkModeQuery && darkModeQuery.matches);
}

function applyTheme(isDark) {
    document.body.classList.toggle('toi', isDark);
    document.body.classList.toggle('sang', !isDark);

    if (themeToggle) {
        themeToggle.setAttribute('aria-checked', String(isDark));
    }

    if (themeStatus) {
        themeStatus.textContent = isDark
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    }
}
applyTheme(getInitialIsDark());

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextIsDark = !document.body.classList.contains('toi');
        hasSavedPreference = true;
        saveTheme(nextIsDark ? 'dark' : 'light');
        applyTheme(nextIsDark);
    });
}

if (darkModeQuery && typeof darkModeQuery.addEventListener === 'function') {
    darkModeQuery.addEventListener('change', (event) => {
        if (!hasSavedPreference) {
            applyTheme(event.matches);
        }
    });
}