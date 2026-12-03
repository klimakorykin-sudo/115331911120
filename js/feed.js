document.addEventListener('DOMContentLoaded', async () => {
    const feed = document.getElementById('feed');
    const feedEmpty = document.getElementById('feedEmpty');
    const authPrompt = document.getElementById('authPrompt');
    const feedContainer = document.getElementById('feedContainer');
    const currentUser = localStorage.getItem('currentUser');

    if (!currentUser) {
        if (feedContainer) feedContainer.style.display = 'none';
        if (authPrompt) authPrompt.style.display = 'block';
        return;
    }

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
                    // ФИЛЬТР ПО ПОЛЬЗОВАТЕЛЮ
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

    const renderFeed = async () => {
        const posts = await loadPosts();
        if (!feed) return;

        if (posts.length === 0) {
            if (feedEmpty) feedEmpty.style.display = 'block';
            feed.innerHTML = '';
            return;
        }

        if (feedEmpty) feedEmpty.style.display = 'none';
        feed.innerHTML = '';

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
                </div>
            `;
            feed.appendChild(card);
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

    renderFeed();
});