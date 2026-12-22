'use strict';

const digitElements = {
    hourTens: document.getElementById('hour-tens'),
    hourOnes: document.getElementById('hour-ones'),
    minuteTens: document.getElementById('minute-tens'),
    minuteOnes: document.getElementById('minute-ones'),
    secondTens: document.getElementById('second-tens'),
    secondOnes: document.getElementById('second-ones'),
};

const colonElements = [
    document.getElementById('colon-hm'),
    document.getElementById('colon-ms'),
];

const clockPanel = document.querySelector('.clock-panel');
const greetingEl = document.getElementById('greeting');

function setDigitImage(element, digit) {
    if (!element) {
        return;
    }
    const nextSrc = `images/0${digit}.gif`;
    const nextAlt = String(digit);
    if (element.getAttribute('src') !== nextSrc) {
        element.setAttribute('src', nextSrc);
    }
    if (element.getAttribute('alt') !== nextAlt) {
        element.setAttribute('alt', nextAlt);
    }
}

function getGreeting(hour) {
    if (hour < 12) {
        return 'Chào buổi sáng';
    }
    if (hour < 18) {
        return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
}

function capNhat() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigitImage(digitElements.hourTens, Math.floor(hours / 10));
    setDigitImage(digitElements.hourOnes, hours % 10);
    setDigitImage(digitElements.minuteTens, Math.floor(minutes / 10));
    setDigitImage(digitElements.minuteOnes, minutes % 10);
    setDigitImage(digitElements.secondTens, Math.floor(seconds / 10));
    setDigitImage(digitElements.secondOnes, seconds % 10);

    if (clockPanel) {
        const hh = String(hours).padStart(2, '0');
        const mm = String(minutes).padStart(2, '0');
        const ss = String(seconds).padStart(2, '0');
        clockPanel.setAttribute('aria-label', `${hh}:${mm}:${ss}`);
    }

    if (greetingEl) {
        greetingEl.textContent = getGreeting(hours);
    }

    const showColon = seconds % 2 === 0;
    colonElements.forEach((colon) => {
        if (colon) {
            colon.classList.toggle('is-dimmed', !showColon);
        }
    });
}

capNhat();
setInterval(capNhat, 1000);