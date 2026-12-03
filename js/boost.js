document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });

    const hero = document.querySelector('.hero-title');
    if (hero) {
        hero.style.transform = 'scale(0.9)';
        hero.style.opacity = '0';
        setTimeout(() => {
            hero.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s ease';
            hero.style.transform = 'scale(1)';
            hero.style.opacity = '1';
        }, 100);
    }

    const nav = document.querySelector('.nav');
    if (nav) {
        nav.style.transform = 'translateY(-100%)';
        nav.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
            nav.style.transform = 'translateY(0)';
        }, 200);
    }

    const bg = document.querySelector('.aurora-bg');
    if (bg) {
        bg.style.opacity = '0';
        bg.style.transition = 'opacity 1.2s ease';
        setTimeout(() => {
            bg.style.opacity = '1';
        }, 50);
    }
});