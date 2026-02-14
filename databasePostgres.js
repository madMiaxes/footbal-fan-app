// databasePostgres.js
const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

// Создаём папку для БД
const DB_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const DB_PATH = path.join(DB_DIR, 'subscribe_notification.sqlite');

console.log('💾 Путь к БД:', DB_PATH);

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: DB_PATH,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Успешное подключение к SQLite базе данных');
    
    // Проверяем размер файла
    if (fs.existsSync(DB_PATH)) {
      const stats = fs.statSync(DB_PATH);
      console.log(`📊 Размер файла: ${stats.size} байт`);
    }
  } catch (error) {
    console.error('❌ Ошибка подключения к базе данных:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, testConnection };