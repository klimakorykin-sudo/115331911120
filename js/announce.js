document.addEventListener('DOMContentLoaded', () => {
    const bar = document.getElementById('announceBar');
    const close = document.getElementById('announceClose');
    if (!bar || !close) return;
    if (localStorage.getItem('announceClosed')) bar.style.display = 'none';
    close.addEventListener('click', () => {
        bar.style.display = 'none';
        localStorage.setItem('announceClosed', 'true');
    });
});