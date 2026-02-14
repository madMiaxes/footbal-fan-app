const axios = require('axios');

class OneCService {
    constructor() {
        this.baseUrl = process.env.ONEC_URL || 'http://localhost/your_1c_base/hs';
        this.username = process.env.ONEC_USER || 'Admin';
        this.password = process.env.ONEC_PASSWORD || '';
    }

    // Получить все матчи из 1С
    async getMatches() {
        try {
            console.log('📡 Запрос матчей из 1С...');
            
            const response = await axios.get(`${this.baseUrl}/matches`, {
                auth: {
                    username: this.username,
                    password: this.password
                },
                timeout: 5000 // 5 секунд таймаут
            });
            
            console.log('✅ Матчи получены из 1С');
            return response.data;
        } catch (error) {
            console.error('❌ Ошибка получения матчей из 1С:', error.message);
            
            // Возвращаем тестовые данные при ошибке
            return [
                {
                    id: '1',
                    homeTeam: 'Зенит',
                    awayTeam: 'Спартак',
                    score: { home: 0, away: 0 },
                    status: 'upcoming',
                    startTime: new Date().toISOString()
                }
            ];
        }
    }

    // Получить события матча из 1С
    async getMatchEvents(matchId) {
        try {
            console.log(`📡 Запрос событий матча ${matchId} из 1С...`);
            
            const response = await axios.get(`${this.baseUrl}/matches/${matchId}/events`, {
                auth: {
                    username: this.username,
                    password: this.password
                },
                timeout: 5000
            });
            
            console.log(`✅ События матча ${matchId} получены`);
            return response.data;
        } catch (error) {
            console.error(`❌ Ошибка получения событий матча ${matchId}:`, error.message);
            return [];
        }
    }

    // Отправить событие в 1С
    async sendEventTo1C(matchId, eventData) {
        try {
            console.log(`📤 Отправка события в 1С для матча ${matchId}...`);
            
            await axios.post(
                `${this.baseUrl}/matches/${matchId}/events`,
                eventData,
                {
                    auth: {
                        username: this.username,
                        password: this.password
                    },
                    timeout: 5000
                }
            );
            
            console.log(`✅ Событие отправлено в 1С`);
            return true;
        } catch (error) {
            console.error(`❌ Ошибка отправки события в 1С:`, error.message);
            return false;
        }
    }

    // Отправить уведомление в 1С
    async sendNotificationTo1C(notificationData) {
        try {
            console.log('📤 Отправка уведомления в 1С...');
            
            await axios.post(
                `${this.baseUrl}/notifications`,
                notificationData,
                {
                    auth: {
                        username: this.username,
                        password: this.password
                    },
                    timeout: 5000
                }
            );
            
            console.log('✅ Уведомление отправлено в 1С');
            return true;
        } catch (error) {
            console.error('❌ Ошибка отправки уведомления в 1С:', error.message);
            return false;
        }
    }
}

module.exports = new OneCService();