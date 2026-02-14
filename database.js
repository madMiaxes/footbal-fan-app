const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Создаём/подключаемся к базе данных
const dbPath = path.join(__dirname, 'football.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Ошибка подключения к БД:', err.message);
    } else {
        console.log('✅ База данных подключена:', dbPath);
    }
});

// Создаём таблицы при запуске
db.serialize(() => {
    // Таблица подписок пользователей
    db.run(`
        CREATE TABLE IF NOT EXISTS subscriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT UNIQUE NOT NULL,
            phone TEXT,
            email TEXT,
            team_name TEXT,
            match_id TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Таблица уведомлений
    db.run(`
        CREATE TABLE IF NOT EXISTS notifications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            match_id TEXT NOT NULL,
            type TEXT NOT NULL,
            title TEXT NOT NULL,
            message TEXT NOT NULL,
            is_read BOOLEAN DEFAULT 0,
            sent_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    console.log('✅ Таблицы созданы');
});

module.exports = db;