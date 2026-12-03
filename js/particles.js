document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let animationId = null;
    let particles = [];

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    };

    // --- 1. НЕЙРОСЕТЬ (ПАУТИНА) ---
    const initNetwork = () => {
        particles = [];
        const count = Math.min(100, Math.floor((width * height) / 12000));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1
            });
        }
    };

    const drawNetwork = () => {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = '#3b82f6';
            ctx.globalAlpha = 0.6;
            ctx.fill();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = '#3b82f6';
                    ctx.globalAlpha = 1 - (dist / 120) * 0.5;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(drawNetwork);
    };

    // --- 2. ЧАСТИЦЫ (ЗВЕЗДЫ) ---
    const initParticles = () => {
        particles = [];
        const count = Math.min(80, Math.floor((width * height) / 15000));
        const colors = ['#3b82f6', '#60a5fa', '#22d3ee'];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: Math.random() * 0.5 + 0.2
            });
        }
    };

    const drawParticles = () => {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(drawParticles);
    };

    // --- 3. МАТРИЦА (КОД) ---
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
    let columns = 0;
    let drops = [];

    const initMatrix = () => {
        columns = Math.floor(width / 16);
        drops = [];
        for (let i = 0; i < columns; i++) drops[i] = 1;
    };

    const drawMatrix = () => {
        ctx.fillStyle = 'rgba(6, 9, 19, 0.05)';
        ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = '#0f0';
        ctx.font = '15px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * 16, drops[i] * 16);
            
            if (drops[i] * 16 > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
        animationId = requestAnimationFrame(drawMatrix);
    };

    // --- 4. ВОЛНЫ ---
    let waves = [];

    const initWaves = () => {
        waves = [];
        for (let i = 0; i < 3; i++) {
            waves.push({
                y: height / 2 + i * 50,
                amplitude: 30 + i * 20,
                frequency: 0.002 + i * 0.001,
                speed: 0.01 + i * 0.005,
                offset: 0
            });
        }
    };

    const drawWaves = () => {
        ctx.clearRect(0, 0, width, height);
        
        waves.forEach((w, index) => {
            ctx.beginPath();
            ctx.strokeStyle = index === 0 ? '#3b82f6' : index === 1 ? '#60a5fa' : '#22d3ee';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.4;

            for (let x = 0; x < width; x++) {
                const y = w.y + Math.sin(x * w.frequency + w.offset) * w.amplitude;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            w.offset += w.speed;
        });
        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(drawWaves);
    };

    // --- ЗАПУСК ---
    const startAnimation = () => {
        if (animationId) cancelAnimationFrame(animationId);
        const anim = localStorage.getItem('globalAnim') || 'network';
        
        resize();

        if (anim === 'particles') {
            initParticles();
            drawParticles();
        } else if (anim === 'matrix') {
            initMatrix();
            drawMatrix();
        } else if (anim === 'waves') {
            initWaves();
            drawWaves();
        } else {
            initNetwork();
            drawNetwork();
        }
    };

    window.addEventListener('resize', () => {
        resize();
        startAnimation();
    });

    startAnimation();
});