document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playBtn');
    if (!audio || !playBtn) return;
    let isPlaying = false;
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            playBtn.textContent = '▶';
        } else {
            audio.play().then(() => {
                playBtn.textContent = '❚❚';
            }).catch(e => console.log('Ошибка воспроизведения:', e));
        }
        isPlaying = !isPlaying;
    });
    audio.addEventListener('ended', () => {
        isPlaying = false;
        playBtn.textContent = '▶';
    });
});