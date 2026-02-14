const API_URL = 'http://localhost:3000/api';
// === Загрузка и отображение уведомлений ===
const shownNotificationIds = new Set(); // ✅ храним ID, а не время
document.addEventListener('DOMContentLoaded', () => {
    loadMatches();
    loadNotifications(); // 👈 сразу загружаем существующие
});

async function loadNotifications() {
    try {
        const response = await fetch(`${API_URL}/notifiaction`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const notifications = await response.json();

        // Фильтруем только те, которые ещё НЕ показывали
        const newNotifications = notifications.filter(n => !shownNotificationIds.has(n.id));

        if (newNotifications.length > 0) {
            // Помечаем как показанные
            newNotifications.forEach(n => shownNotificationIds.add(n.id));
            
            // Показываем
            newNotifications.forEach(showNotificationOnPage);
        }
    } catch (error) {
        console.error('Ошибка загрузки уведомлений:', error);
    }
}


// Показ уведомления поверх страницы
function showNotificationOnPage(notification) {
    // Создаём контейнер для уведомлений, если его нет
    let alertsContainer = document.getElementById('notifications-container');
    if (!alertsContainer) {
        alertsContainer = document.createElement('div');
        alertsContainer.id = 'notifications-container';
        alertsContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
        `;
        document.body.appendChild(alertsContainer);
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = 'notification-alert';
    alertDiv.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 16px;
        margin-bottom: 10px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 350px;
        opacity: 1;
        transition: opacity 0.3s ease;
    `;
    alertDiv.innerHTML = `
        <strong>${notification.title}</strong><br>
        ${notification.message}<br>
        <small>${new Date(notification.timestamp).toLocaleTimeString()}</small>
    `;

    alertsContainer.appendChild(alertDiv);

    // Авто-скрытие через 5 сек
    setTimeout(() => {
        alertDiv.style.opacity = '0';
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

// Запускаем опрос уведомлений каждые 5 секунд
setInterval(loadNotifications, 5000);

// Загрузка матчей
async function loadMatches() {
    const matchesContainer = document.getElementById('matchesContainer');
    const matchesList = document.getElementById('matchesList');
    const loading = document.getElementById('loading');

    try {
        const response = await fetch(`${API_URL}/matches`);
        const matches = await response.json();

        loading.style.display = 'none';

        if (matches.length === 0) {
            matchesList.innerHTML = '<p style="text-align: center; color: #999;">Нет активных матчей</p>';
            return;
        }

        matchesList.innerHTML = matches.map(match => createMatchCard(match)).join('');
    } catch (error) {
        console.error('Ошибка загрузки матчей:', error);
        loading.textContent = 'Ошибка загрузки матчей';
    }
}

// Создание карточки матча
function createMatchCard(match) {
    const isLive = match.status === 'live';
    const liveBadge = isLive ? '<div class="live-indicator"><span class="dot"></span> LIVE</div>' : '';

    const eventsHtml = match.events && match.events.length > 0 ? `
        <div class="events-list">
            ${match.events.map(event => `
                <div class="event">
                    <span class="minute">${event.minute}'</span>
                    <span class="type ${event.type.toLowerCase().includes('гол') ? 'goal' : event.type.toLowerCase().includes('карточка') ? 'card' : 'injury'}">
                        ${event.type}
                    </span>
                    <span class="player">${event.player}</span>
                </div>
            `).join('')}
        </div>
    ` : '';

    return `
        <div class="match-card ${isLive ? 'live' : ''}">
            <div class="match-header">
                <div class="teams">
                    <div class="team">
                        <div>${match.homeTeam}</div>
                    </div>
                    <div class="score">
                        <span class="home-score">${match.score.home}</span>
                        <span class="separator">:</span>
                        <span class="away-score">${match.score.away}</span>
                    </div>
                    <div class="team">
                        <div>${match.awayTeam}</div>
                    </div>
                </div>
            </div>
            ${liveBadge}
            ${eventsHtml}
        </div>
    `;
}

// Обработка формы подписки
document.getElementById('subscribeForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const userId = document.getElementById('userId').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const teamName = document.getElementById('teamName').value;

    const resultDiv = document.getElementById('subscribeResult');

    try {
        const response = await fetch(`${API_URL}/notifiaction/subscribe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId,
                preferences: {
                    email,
                    phone,
                    teamName
                }
            })
        });

        const data = await response.json();

        if (response.ok) {
            resultDiv.className = 'success';
            resultDiv.textContent = '✅ Подписка оформлена успешно!';
            document.getElementById('subscribeForm').reset();
        } else {
            resultDiv.className = 'error';
            resultDiv.textContent = `❌ Ошибка: ${data.message || 'Неизвестная ошибка'}`;
        }
    } catch (error) {
        console.error('Ошибка подписки:', error);
        resultDiv.className = 'error';
        resultDiv.textContent = '❌ Ошибка подключения к серверу';
    }
});