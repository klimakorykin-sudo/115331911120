document.addEventListener('DOMContentLoaded', () => {
    const CURRENT_VERSION = '1.3.9'; // Меняй при каждом обновлении сайта
    const STORAGE_KEY = 'siteVersion';
    const POPUP_DELAY_KEY = 'updatePopupDelay';

    const savedVersion = localStorage.getItem(STORAGE_KEY);
    const delayUntil = localStorage.getItem(POPUP_DELAY_KEY);

    // Если версия не совпадает и не отложено — показываем окно
    if (savedVersion !== CURRENT_VERSION && (!delayUntil || Date.now() > parseInt(delayUntil))) {
        // Создаём модалку динамически, если её нет в HTML
        let modal = document.getElementById('updateModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'updateModal';
            modal.className = 'agreement-modal';
            modal.style.display = 'flex';
            modal.innerHTML = `
                <div class="agreement-content" style="max-width: 500px;">
                    <h2 style="color: var(--cyan); margin-bottom: 1rem;">Доступно обновление!</h2>
                    <p style="color: var(--text-dim); margin-bottom: 1rem;">Мы добавили новый функционал: соцсеть, лайки и установку фона. Обновите страницу, чтобы увидеть изменения.</p>
                    <ul style="text-align: left; color: var(--text-dim); margin-bottom: 1.5rem; padding-left: 1.2rem;">
                        <li>Кнопка «Соцсеть» в шапке</li>
                        <li>Лайки под постами</li>
                        <li>Установка видео/фото на фон профиля</li>
                        <li>Обновлённые юридические документы</li>
                    </ul>
                    <div class="agreement-actions" style="display: flex; gap: 1rem; justify-content: center;">
                        <button class="contact-btn" id="updateNow" style="padding: 0.8rem 2rem;">Обновить сейчас</button>
                        <button class="contact-btn ghost" id="updateLater" style="padding: 0.8rem 2rem;">Через час</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            document.getElementById('updateNow').addEventListener('click', () => {
                localStorage.setItem(STORAGE_KEY, CURRENT_VERSION);
                localStorage.removeItem(POPUP_DELAY_KEY);
                location.reload();
            });

            document.getElementById('updateLater').addEventListener('click', () => {
                localStorage.setItem(POPUP_DELAY_KEY, Date.now() + 60 * 60 * 1000); // +1 час
                modal.style.display = 'none';
            });
        }
    } else {
        // Если версия совпадает — просто сохраняем
        if (savedVersion !== CURRENT_VERSION) {
            localStorage.setItem(STORAGE_KEY, CURRENT_VERSION);
        }
    }
});