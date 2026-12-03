document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. ГЛОБАЛЬНАЯ ЗАГРУЗКА ТЕМЫ
    // ==========================================
    const globalTheme = localStorage.getItem('globalTheme');
    if (globalTheme) {
        document.body.className = '';
        if (globalTheme === 'dark-blue') document.body.classList.add('theme-dark-blue');
        if (globalTheme === 'anime-dark') document.body.classList.add('theme-anime-dark');
        if (globalTheme === 'gamer') document.body.classList.add('theme-gamer');
    }

    // ==========================================
    // 2. БЛОК РЕГИСТРАЦИИ
    // ==========================================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const passwordInput = document.getElementById('password');
        const generateBtn = document.getElementById('generateBtn');
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');
        const togglePass = document.getElementById('togglePass');

        if (generateBtn && passwordInput) {
            generateBtn.addEventListener('click', () => {
                const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
                let newPass = "";
                for (let i = 0; i < 14; i++) newPass += chars.charAt(Math.floor(Math.random() * chars.length));
                passwordInput.value = newPass;
                passwordInput.type = 'text';
                if (togglePass) togglePass.textContent = '🙈';
                if (strengthFill) updateStrength(newPass);
                navigator.clipboard.writeText(newPass).catch(() => {});
            });
        }

        if (togglePass && passwordInput) {
            togglePass.addEventListener('click', () => {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    togglePass.textContent = '🙈';
                } else {
                    passwordInput.type = 'password';
                    togglePass.textContent = '👁';
                }
            });
        }

        const updateStrength = (val) => {
            let score = 0;
            if (val.length >= 4) score++;
            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;
            let width = (score / 5) * 100;
            let color = '#ff4d4d';
            let text = 'Слабый';
            if (score >= 3) { color = '#facc15'; text = 'Средний'; }
            if (score >= 4) { color = '#22d3ee'; text = 'Хороший'; }
            if (score === 5) { color = '#22c55e'; text = 'Надежный'; }
            if (strengthFill) { strengthFill.style.width = width + '%'; strengthFill.style.backgroundColor = color; }
            if (strengthText) { strengthText.textContent = 'Сложность: ' + text; strengthText.style.color = color; }
        };

        if (passwordInput) passwordInput.addEventListener('input', (e) => updateStrength(e.target.value));

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = registerForm.username.value.trim();
            const password = registerForm.password.value;
            if (username.length < 2 || password.length < 4) return alert('Имя от 2 символов, пароль от 4.');
            localStorage.setItem('user_' + username, btoa(password));
            localStorage.setItem('currentUser', username);
            window.location.href = 'account.html';
        });
    }

    // ==========================================
    // 3. БЛОК ВХОДА
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = loginForm.username.value.trim();
            const password = loginForm.password.value;
            if (localStorage.getItem('user_' + username) === btoa(password)) {
                localStorage.setItem('currentUser', username);
                window.location.href = 'account.html';
            } else {
                alert('Неверное имя или пароль.');
            }
        });
    }

    // ==========================================
    // 4. АВАТАРКА И КНОПКИ В ШАПКЕ
    // ==========================================
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const profileBtn = document.getElementById('profileBtn');
    const headerAvatar = document.getElementById('headerAvatar');
    const currentUser = localStorage.getItem('currentUser');

    if (currentUser) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (profileBtn) profileBtn.style.display = 'flex';
        
        const savedAvatar = localStorage.getItem('account_avatar_' + currentUser);
        if (headerAvatar && savedAvatar) headerAvatar.src = savedAvatar;
    } else {
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (registerBtn) registerBtn.style.display = 'inline-block';
        if (profileBtn) profileBtn.style.display = 'none';
    }

    // ==========================================
    // 5. БЛОК КАБИНЕТА
    // ==========================================
    const authRequired = document.getElementById('authRequired');
    const socialBox = document.getElementById('socialBox');
    const accountName = document.getElementById('accountName');
    const logoutBtn = document.getElementById('logoutBtn');

    if (authRequired && socialBox) {
        if (!currentUser) {
            authRequired.style.display = 'block';
            socialBox.style.display = 'none';
            return;
        } else {
            authRequired.style.display = 'none';
            socialBox.style.display = 'block';
            if (accountName) accountName.textContent = 'Привет, ' + currentUser + '!';
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            window.location.href = '../index.html';
        });
    }

    if (!currentUser) return;

    // ==========================================
    // 6. УСТАНОВКА ФОНА, АВАТАРА, ТЕМЫ И АНИМАЦИИ
    // ==========================================
    const bgInput = document.getElementById('bgInput');
    const avatarInput = document.getElementById('avatarInput');
    const userAvatar = document.getElementById('userAvatar');
    const profileBg = document.getElementById('profileBg');
    const themeSelect = document.getElementById('themeSelect');
    const animSelect = document.getElementById('animSelect');

    // Фон кабинета
    if (bgInput) {
        bgInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target.result;
                if (file.type.startsWith('video/')) {
                    profileBg.style.background = 'none';
                    profileBg.innerHTML = `<video autoplay loop muted playsinline style="width:100%; height:100%; object-fit:cover; position:absolute; top:0; left:0;"><source src="${dataUrl}" type="video/mp4"></video>`;
                } else {
                    profileBg.style.background = `url(${dataUrl}) center/cover`;
                    profileBg.innerHTML = '';
                }
                localStorage.setItem('account_bg_' + currentUser, dataUrl);
            };
            reader.readAsDataURL(file);
        });
    }

    const savedBg = localStorage.getItem('account_bg_' + currentUser);
    if (savedBg && profileBg) {
        if (savedBg.startsWith('data:video')) {
            profileBg.style.background = 'none';
            profileBg.innerHTML = `<video autoplay loop muted playsinline style="width:100%; height:100%; object-fit:cover; position:absolute; top:0; left:0;"><source src="${savedBg}" type="video/mp4"></video>`;
        } else {
            profileBg.style.background = `url(${savedBg}) center/cover`;
        }
    }

    // Тема
    if (themeSelect) {
        const savedTheme = localStorage.getItem('globalTheme') || 'default';
        themeSelect.value = savedTheme;
        applyTheme(savedTheme);
        themeSelect.addEventListener('change', (e) => {
            applyTheme(e.target.value);
        });
    }

    function applyTheme(theme) {
        localStorage.setItem('globalTheme', theme);
        document.body.className = '';
        if (theme === 'dark-blue') document.body.classList.add('theme-dark-blue');
        if (theme === 'anime-dark') document.body.classList.add('theme-anime-dark');
        if (theme === 'gamer') document.body.classList.add('theme-gamer');
    }

    // Анимация фона
    if (animSelect) {
        const savedAnim = localStorage.getItem('globalAnim') || 'network';
        animSelect.value = savedAnim;
        animSelect.addEventListener('change', (e) => {
            localStorage.setItem('globalAnim', e.target.value);
            window.location.reload();
        });
    }

    // Аватар
    if (avatarInput) {
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                userAvatar.src = event.target.result;
                localStorage.setItem('account_avatar_' + currentUser, event.target.result);
            };
            reader.readAsDataURL(file);
        });
    }
    const savedAvatar = localStorage.getItem('account_avatar_' + currentUser);
    if (savedAvatar && userAvatar) userAvatar.src = savedAvatar;

    // ==========================================
    // 7. СОЦСЕТЬ (ПОСТЫ)
    // ==========================================
    const publishBtn = document.getElementById('publishBtn');
    const postText = document.getElementById('postText');
    const postImage = document.getElementById('postImage');
    const postVideo = document.getElementById('postVideo');
    const feed = document.getElementById('feed');

    if (!publishBtn || !feed) return;

    const DB_NAME = 'GymnastAppDB';
    const STORE_NAME = 'posts';

    const openDB = () => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    };

    const loadPosts = async () => {
        try {
            const db = await openDB();
            return new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const store = tx.objectStore(STORE_NAME);
                const request = store.getAll();
                request.onsuccess = () => {
                    const allPosts = request.result;
                    resolve(allPosts.filter(p => p.user === currentUser).reverse());
                };
                request.onerror = () => reject(request.error);
            });
        } catch (e) {
            console.error("Ошибка БД:", e);
            return [];
        }
    };

    const savePost = async (post) => {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.add(post);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    };

    const deletePost = async (id) => {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            const request = store.delete(id);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    };

    const renderPosts = async () => {
        feed.innerHTML = '';
        const posts = await loadPosts();
        
        if (posts.length === 0) {
            feed.innerHTML = '<p style="text-align:center; color:#94a3b8; width:100%;">Пока нет публикаций. Создай первую!</p>';
            return;
        }

        posts.forEach((post) => {
            const card = document.createElement('div');
            card.className = 'post-card';
            
            let mediaHTML = '';
            if (post.image) mediaHTML = `<img src="${post.image}" alt="Фото" class="post-media">`;
            if (post.video) mediaHTML = `<video src="${post.video}" controls class="post-media"></video>`;

            const likesKey = 'likes_' + post.id;
            let likes = parseInt(localStorage.getItem(likesKey) || '0');
            let liked = localStorage.getItem('liked_' + post.id) === 'true';

            card.innerHTML = `
                <div class="post-header">
                    <strong>${post.author}</strong>
                    <span class="post-date">${post.date}</span>
                </div>
                <p class="post-text">${post.text || ''}</p>
                ${mediaHTML}
                <div class="post-footer">
                    <button class="like-btn ${liked ? 'liked' : ''}" data-id="${post.id}">
                        ❤️ <span class="like-count">${likes}</span>
                    </button>
                    <button class="delete-btn" data-id="${post.id}">Удалить</button>
                </div>
            `;
            feed.appendChild(card);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = parseInt(e.target.dataset.id);
                await deletePost(id);
                renderPosts();
            });
        });

        document.querySelectorAll('.like-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.closest('.like-btn').dataset.id);
                const likesKey = 'likes_' + id;
                const likedKey = 'liked_' + id;
                let likes = parseInt(localStorage.getItem(likesKey) || '0');
                let liked = localStorage.getItem(likedKey) === 'true';

                if (liked) {
                    likes = Math.max(0, likes - 1);
                    btn.classList.remove('liked');
                } else {
                    likes++;
                    btn.classList.add('liked');
                }
                localStorage.setItem(likesKey, likes);
                localStorage.setItem(likedKey, !liked);
                btn.querySelector('.like-count').textContent = likes;
            });
        });
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    publishBtn.addEventListener('click', async () => {
        const text = postText.value.trim();
        const imageFile = postImage.files[0];
        const videoFile = postVideo.files[0];

        if (!text && !imageFile && !videoFile) {
            return alert('Напиши текст или прикрепи файл.');
        }

        let imageBase64 = null;
        let videoBase64 = null;

        try {
            if (imageFile) imageBase64 = await fileToBase64(imageFile);
            if (videoFile) {
                if (videoFile.size > 50 * 1024 * 1024) {
                    return alert('Видео слишком большое (макс. 50 МБ).');
                }
                videoBase64 = await fileToBase64(videoFile);
            }

            const newPost = {
                user: currentUser,
                author: currentUser,
                date: new Date().toLocaleString('ru-RU'),
                text: text,
                image: imageBase64,
                video: videoBase64
            };

            await savePost(newPost);
            
            postText.value = '';
            postImage.value = '';
            postVideo.value = '';
            
            renderPosts();
        } catch (error) {
            console.error(error);
            alert('Ошибка при сохранении.');
        }
    });

    renderPosts();
});