const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bcrypt = require('bcrypt'); 

const app = express();
const PORT = "7890";

app.use(cors());
app.use(express.json());

const JWT_TOKEN = 'pizdalbayebnaxuyblyatsukaebannaya';

// Временное хранилище пользователей (после можно заменить на MongoDB)
const users = [];

// ========================== REGISTER ==========================
app.post('/api/register', async (req, res) => {
    try {
        const { email, password, username } = req.body;

        console.log('➡️ Register request:', req.body);

        // Проверка входных данных
        if (!email || !password || !username) {
            return res.status(400).json({
                message: 'Email, пароль и username обязательны'
            });
        }

        // Проверка существующего пользователя
        if (users.find(u => u.email === email)) {
            return res.status(409).json({
                message: 'Пользователь уже существует'
            });
        }

        // Хэшируем пароль
        const hashedPass = await bcrypt.hash(password, 10);

        // Создаём пользователя
        const newUser = {
            id: users.length + 1,
            email,
            username,
            password: hashedPass
        };

        users.push(newUser);

        // Генерируем токен
        const token = jwt.sign(
            { id: newUser.id, username: newUser.username, email: newUser.email },
            JWT_TOKEN,
            { expiresIn: '30m' }
        );

        res.status(201).json({
            message: 'Регистрация успешна',
            token: token,
            data: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error('❌ Ошибка регистрации:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// ========================== LOGIN ==========================
app.post('/api/auth', async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log('➡️ Login request:', req.body);

        // Проверка входных данных
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email и пароль обязательны'
            });
        }

        // Поиск пользователя
        const user = users.find(u => u.email === email);

        if (!user) {
            return res.status(401).json({
                message: 'Неверный email или пароль'
            });
        }

        // Проверка пароля
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Неверный email или пароль'
            });
        }

        console.log(`✔️ Пользователь вошёл: ${email}`);

        // Генерация токена
        const token = jwt.sign(
            { id: user.id, username: user.username, email: user.email },
            JWT_TOKEN,
            { expiresIn: '30m' }
        );

        res.json({
            message: 'Вход выполнен',
            token,
            data: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error('❌ Ошибка логина:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// ========================== SERVER START ==========================
app.listen(PORT, () => {
    console.log(`🚀 Server running → http://localhost:${PORT}`);
});
