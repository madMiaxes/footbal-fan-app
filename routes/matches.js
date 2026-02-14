const express = require('express');
const router = express.Router();
const oneCService = require('../services/oneCServices');

// GET /api/matches — получить все матчи
router.get('/', async (req, res) => {
    try {
        console.log('🔍 Запрос списка матчей...');
        
        // Пока возвращаем тестовые данные
        const testMatches = [
            {
                id: '1',
                homeTeam: 'Зенит',
                awayTeam: 'Спартак',
                score: { home: 2, away: 1 },
                status: 'live',
                startTime: '2026-02-14T19:00:00',
                events: [
                    { minute: 15, type: 'Гол', player: 'Иванов', team: 'home' },
                    { minute: 32, type: 'Жёлтая карточка', player: 'Петров', team: 'away' },
                    { minute: 45, type: 'Гол', player: 'Сидоров', team: 'home' }
                ]
            },
            {
                id: '2',
                homeTeam: 'ЦСКА',
                awayTeam: 'Локомотив',
                score: { home: 0, away: 0 },
                status: 'upcoming',
                startTime: '2026-02-15T18:00:00',
                events: []
            }
        ];

        res.json(testMatches);
    } catch (error) {
        console.error('Ошибка получения матчей:', error);
        res.status(500).json({ error: error.message });
    }
});

// GET /api/matches/:id/events — получить события матча
router.get('/:id/events', async (req, res) => {
    try {
        const matchId = req.params.id;
        console.log(`🔍 Запрос событий для матча ${matchId}`);
        
        // Пока возвращаем тестовые данные
        const testEvents = [
            { minute: 15, type: 'Гол', player: 'Иванов', team: 'home' },
            { minute: 32, type: 'Жёлтая карточка', player: 'Петров', team: 'away' },
            { minute: 45, type: 'Гол', player: 'Сидоров', team: 'home' },
            { minute: 67, type: 'Замена', player: 'Козлов', team: 'away' },
            { minute: 78, type: 'Гол', player: 'Смирнов', team: 'away' }
        ];

        res.json(testEvents);
    } catch (error) {
        console.error('Ошибка получения событий:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST /api/matches/:id/events — добавить событие (для 1С)
router.post('/:id/events', async (req, res) => {
    try {
        const matchId = req.params.id;
        const eventData = req.body;
        
        console.log(`⚽ Новое событие в матче ${matchId}:`, eventData);
        
        // Здесь будет логика сохранения события
        // Пока просто возвращаем подтверждение
        
        res.status(201).json({
            success: true,
            message: 'Событие добавлено',
            data: eventData
        });
    } catch (error) {
        console.error('Ошибка добавления события:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;