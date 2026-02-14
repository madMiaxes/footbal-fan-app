const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
// Добавьте в начало server.js (после импортов)
const path = require('path');
// Добавьте в начало server.js после импортов
const db = require('./database');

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
    req.status(404).json({error: 'Route not found'});
});

app.use((err, req, res, next) => {
    console.error('Error:', err)
    req.status(500).json({error: err.message});
});

app.listen(PORT, ()=>{
    console.log('Сервер запущен: http://localhost:${PORT}');
    console.log('API доступно: http://localhost:${PORT}/api/matches')
});