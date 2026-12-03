document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.section-title, .about-box, .hobby-card, .timeline-item, .gallery-item, .contact-box');
    items.forEach(el => el.classList.add('reveal'));

    const check = () => {
        const h = window.innerHeight;
        items.forEach(el => {
            if (el.getBoundingClientRect().top < h - 60) el.classList.add('active');
        });
    };

    window.addEventListener('scroll', debounce(check, 40), { passive: true });
    check();

    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});