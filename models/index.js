const { sequelize } = require('../databasePostgres');
const { DataTypes } = require('sequelize');

// Модель уведомлений
const Notification = sequelize.define('Notification', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  matchId: {
    type: DataTypes.STRING,
    allowNull: true
  },
  timestamp: {
    type: DataTypes.STRING,
    defaultValue: () => new Date().toISOString()
  },
  read: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'notifications',
  timestamps: false
});

// Модель подписок
const Subscription = sequelize.define('Subscription', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
    defaultValue: () => `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  },
  userId: {
    type: DataTypes.STRING,
    allowNull: false
  },
  preferences: {
    type: DataTypes.JSON, // JSON вместо JSONB для SQLite
    allowNull: false,
    defaultValue: {}
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  createdAt: {
    type: DataTypes.STRING,
    defaultValue: () => new Date().toISOString()
  }
}, {
  tableName: 'subscriptions',
  timestamps: false
});

// Синхронизация моделей с базой данных
const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true});
    console.log('✅ Модели синхронизированы с базой данных');
  } catch (error) {
    console.error('❌ Ошибка синхронизации моделей:', error);
  }
};

module.exports = { Notification, Subscription, syncModels };