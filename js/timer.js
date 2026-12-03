document.addEventListener('DOMContentLoaded', () => {
    const timerEl = document.getElementById('visitTimer');
    if (!timerEl) return;
    let seconds = 0;
    setInterval(() => {
        seconds++;
        if (seconds < 60) {
            timerEl.textContent = seconds + ' сек';
        } else {
            const min = Math.floor(seconds / 60);
            const sec = seconds % 60;
            timerEl.textContent = min + ' мин ' + sec + ' сек';
        }
    }, 1000);
});