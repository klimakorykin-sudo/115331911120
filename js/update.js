document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, принял ли пользователь соглашение
    const agreementAccepted = localStorage.getItem('agreementAccepted');
    
    // Если соглашение не принято — не показываем окно обновления (пусть сначала примет)
    if (!agreementAccepted) return;

    const CURRENT_VERSION = '1.5.1'; 
    const STORAGE_KEY = 'siteVersion';
    const POPUP_DELAY_KEY = 'updatePopupDelay';

    const savedVersion = localStorage.getItem(STORAGE_KEY);
    const delayUntil = localStorage.getItem(POPUP_DELAY_KEY);

    if (savedVersion !== CURRENT_VERSION && (!delayUntil || Date.now() > parseInt(delayUntil))) {
        let modal = document.getElementById('updateModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'updateModal';
            modal.className = 'agreement-modal';
            modal.style.display = 'flex';
            modal.innerHTML = `
                <div class="agreement-content" style="max-width: 500px;">
                    <h2 style="color: var(--cyan); margin-bottom: 1rem;">Доступно обновление!</h2>
                    <p style="color: var(--text-dim); margin-bottom: 1rem;">Я добавил новый функционал. Обновите страницу, чтобы увидеть изменения.</p>
                    <ul style="text-align: left; color: var(--text-dim); margin-bottom: 1.5rem; padding-left: 1.2rem;">
                        <li>Новый дизайн и шрифты</li>
                        <li>Улучшенная галерея с фото</li>
                        <li>Исправлены баги с фоном</li>
                        <li>Исправлены баги с галереей</li>
                        <li>Плеер сдвинут ближе к аватарке</li>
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
                localStorage.setItem(POPUP_DELAY_KEY, Date.now() + 60 * 60 * 1000);
                modal.style.display = 'none';
            });
        }
    }
});
