// Підключаємо необхідні бібліотеки
const express = require('express');
const mustacheExpress = require('mustache-express');
const mongoose = require('mongoose');
const userController = require('./controllers/userController'); // Підключаємо наш контролер

const app = express();
const port = 3000;

// 1. НАЛАШТУВАННЯ MIDDLEWARE
// Парсинг даних, відправлених з HTML-форм (для POST-запитів). Це робиться один раз для всіх маршрутів.
app.use(express.urlencoded({ extended: true }));

// 2. НАЛАШТУВАННЯ ШАБЛОНІЗАТОРА Mustache
app.engine('mustache', mustacheExpress());
app.set('view engine', 'mustache');
app.set('views', __dirname + '/views'); // Express шукатиме шаблони у папці views

// 3. ПІДКЛЮЧЕННЯ ДО MONGODB
mongoose.connect('mongodb://localhost:27017/mydatabase', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('✅ Успішне підключення до MongoDB'))
    .catch(err => console.error('❌ Помилка підключення до MongoDB:', err));

// 4. МАРШРУТИ (ВИКОРИСТАННЯ КОНТРОЛЕРА)
// Перенаправляємо головну сторінку '/' на маршрут '/users'
app.get('/', (req, res) => {
    res.redirect('/users');
});

// Маршрут для відображення списку користувачів (Read)
app.get('/users', userController.getUsers); 

// Маршрут для обробки форми додавання користувача (Create)
// Ми видалили express.urlencoded тут, тому що він вже викликаний вище (app.use)
app.post('/users', userController.createUser); 


// 5. ЗАПУСК СЕРВЕРА
app.listen(port, () => {
    console.log(`Сервер запущено на http://localhost:${port}`);
});