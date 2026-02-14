const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
// Добавьте в начало server.js (после импортов)
const path = require('path');
const { sequelize, testConnection } = require('./databasePostgres');
const { syncModels } = require('./models');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
// Раздача статических файлов (фронта)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.json({
        message: 'Footbal Manager Web App',
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

const matchesRouter = require('./routes/matches');
const notificationRoues = require('./routes/notification');

app.use('/api/matches', matchesRouter);
app.use('/api/notifiaction', notificationRoues);

app.use((req, res)=>{
    res.status(404).json({error: 'Route not found'});
});

app.use((err, req, res, next) => {
    console.error('Error:', err)
    res.status(500).json({error: err.message});
});

// Инициализация БД и запуск сервера
const startServer = async () => {
    try {
        await testConnection();
        await syncModels();
        
        app.listen(PORT, () => {
            console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
            console.log(`📡 API доступно: http://localhost:${PORT}/api/notifications`);
        });
    } catch (error) {
        console.error('❌ Ошибка запуска сервера:', error);
        process.exit(1);
    }
};

startServer();