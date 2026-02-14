const express = require('express');
const router = express.Router();

// GET /api/notifications — получить все уведомления пользователя
router.get('/', (req, res) => {
    // Пока возвращаем тестовые данные
    const testNotifications = [
        {
            id: '1',
            type: 'goal',
            title: 'ГООООЛ!',
            message: 'Иванов забил гол на 15-й минуте!',
            matchId: '1',
            timestamp: new Date().toISOString(),
            read: false
        },
        {
            id: '2',
            type: 'card',
            title: 'Карточка',
            message: 'Петров получил жёлтую карточку',
            matchId: '1',
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 минут назад
            read: true
        }
    ];

    res.json(testNotifications);
});

// POST /api/notifications/subscribe — подписаться на уведомления
router.post('/subscribe', (req, res) => {
    const { userId, preferences } = req.body;
    
    console.log(`🔔 Подписка:`, { userId, preferences });
    
    res.json({
        success: true,
        message: 'Подписка оформлена',
        subscriptionId: 'sub_' + Date.now()
    });
});

// POST /api/notifications/send — отправить уведомление (для 1С)
router.post('/send', (req, res) => {
    const notification = req.body;
    
    console.log('📤 Отправка уведомления:', notification);
    
    // Здесь будет логика отправки (push, email, SMS)
    // Пока просто возвращаем подтверждение
    
    res.json({
        success: true,
        message: 'Уведомление отправлено',
        notificationId: 'notif_' + Date.now()
    });
});

module.exports = router;