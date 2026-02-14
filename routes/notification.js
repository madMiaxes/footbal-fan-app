const express = require('express');
const router = express.Router();
const { Notification, Subscription } = require('../models');

// GET /api/notifications — получить все уведомления
router.get('/', async (req, res) => {
  try {
    const allNotifications = await Notification.findAll({
      order: [['timestamp', 'DESC']]
    });
    res.json(allNotifications);
  } catch (error) {
    console.error('Ошибка получения уведомлений:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения уведомлений'
    });
  }
});

// GET /api/notifications/unread — получить непрочитанные уведомления
router.get('/unread', async (req, res) => {
  try {
    const unreadNotifications = await Notification.findAll({
      where: { read: false },
      order: [['timestamp', 'DESC']]
    });
    res.json(unreadNotifications);
  } catch (error) {
    console.error('Ошибка получения непрочитанных уведомлений:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения непрочитанных уведомлений'
    });
  }
});

// POST /api/notifications/send — принять уведомление от 1С
router.post('/send', async (req, res) => {
  try {
    const { type, title, message, matchId, timestamp } = req.body;

    // Валидация
    if (!type || !title || !message) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: type, title, message'
      });
    }

    // Создаем уведомление в БД
    const notification = await Notification.create({
      type,
      title,
      message,
      matchId: matchId || null,
      timestamp: timestamp || new Date().toISOString(),
      read: false
    });

    console.log('📤 Новое уведомление сохранено:', notification.toJSON());

    // ✅ Отвечаем 1С
    res.json({
      success: true,
      message: 'Уведомление принято',
      notificationId: notification.id
    });
  } catch (error) {
    console.error('Ошибка сохранения уведомления:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сохранения уведомления'
    });
  }
});

// POST /api/notifications/mark-read — отметить как прочитанное
router.post('/mark-read/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Notification.update(
      { read: true },
      { where: { id } }
    );

    if (updated) {
      res.json({
        success: true,
        message: 'Уведомление отмечено как прочитанное'
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Уведомление не найдено'
      });
    }
  } catch (error) {
    console.error('Ошибка отметки уведомления:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка отметки уведомления'
    });
  }
});

// POST /api/notifications/subscribe — подписка
router.post('/subscribe', async (req, res) => {
  try {
    const { userId, preferences } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId is required'
      });
    }

    // Создаем подписку в БД
    const subscription = await Subscription.create({
      userId,
      preferences: preferences || {},
      active: true
    });

    console.log(`🔔 Новая подписка сохранена:`, subscription.toJSON());

    res.json({
      success: true,
      message: 'Подписка оформлена',
      subscriptionId: subscription.id
    });
  } catch (error) {
    console.error('Ошибка сохранения подписки:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сохранения подписки'
    });
  }
});

// GET /api/notifications/subscriptions — получить все подписки
router.get('/subscriptions', async (req, res) => {
  try {
    const allSubscriptions = await Subscription.findAll({
      where: { active: true },
      order: [['createdAt', 'DESC']]
    });
    res.json(allSubscriptions);
  } catch (error) {
    console.error('Ошибка получения подписок:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения подписок'
    });
  }
});

// GET /api/notifications/subscriptions/:userId — получить подписки пользователя
router.get('/subscriptions/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userSubscriptions = await Subscription.findAll({
      where: { userId, active: true }
    });
    res.json(userSubscriptions);
  } catch (error) {
    console.error('Ошибка получения подписок пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения подписок пользователя'
    });
  }
});

// POST /api/notifications/subscriptions/deactivate — деактивировать подписку
router.post('/subscriptions/deactivate/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Subscription.update(
      { active: false },
      { where: { id } }
    );

    if (updated) {
      res.json({
        success: true,
        message: 'Подписка деактивирована'
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Подписка не найдена'
      });
    }
  } catch (error) {
    console.error('Ошибка деактивации подписки:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка деактивации подписки'
    });
  }
});

module.exports = router;