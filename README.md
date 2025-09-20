# Quiz App 0.1

Приложение для проведения тестирования с возможностью редактирования тестов и сохранения истории прохождений.

## Функциональность

- **Прохождение тестов**: Пользователи могут проходить тесты с множественным выбором ответов
- **Редактирование тестов**: Полное редактирование вопросов и ответов
- **История прохождений**: Сохранение результатов в localStorage браузера
- **Современный UI**: Приятный и отзывчивый дизайн

## Технологии

### Frontend
- React 18
- Vite
- React Router DOM
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Установка и запуск

### Предварительные требования
- Node.js (версия 16 или выше)
- MongoDB (локально или MongoDB Atlas)

### 1. Установка зависимостей

```bash
# Установка всех зависимостей (frontend + backend)
npm run install-all
```

### 2. Настройка MongoDB

#### Вариант A: Локальный MongoDB
Убедитесь, что MongoDB запущен локально на порту 27017.

#### Вариант B: MongoDB Atlas (облачная база)
1. Создайте файл `backend/.env`:
```env
MONGODB_URI=mongodb+srv://Buck:YOUR_PASSWORD@cluster0.ruk1ewc.mongodb.net/quiz-app?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
```
2. Замените `YOUR_PASSWORD` на реальный пароль от пользователя `Buck`

### 3. Запуск приложения

```bash
# Запуск frontend и backend одновременно
npm run dev
```

Или запуск по отдельности:

```bash
# Backend (порт 5000)
npm run server

# Frontend (порт 3000)
npm run client
```

### 4. Открытие приложения

Откройте браузер и перейдите по адресу: http://localhost:3000

## Структура проекта

```
quiz-app/
├── frontend/                 # React приложение
│   ├── src/
│   │   ├── components/      # React компоненты
│   │   ├── services/        # API сервисы
│   │   └── ...
│   └── package.json
├── backend/                 # Node.js сервер
│   ├── models/             # Mongoose модели
│   ├── routes/             # Express маршруты
│   └── package.json
└── package.json            # Корневой package.json
```

## API Endpoints

- `GET /api/quiz` - Получить тест
- `PUT /api/quiz` - Обновить тест

## Особенности

- Тест создается автоматически при первом запуске с примером вопроса
- История прохождений сохраняется в localStorage браузера
- Валидация данных на frontend и backend
- Адаптивный дизайн для мобильных устройств
- Возможность отмечать несколько правильных ответов в вопросе

## Разработка

Для разработки рекомендуется запускать frontend и backend отдельно:

```bash
# Терминал 1 - Backend
cd backend
npm run dev

# Терминал 2 - Frontend  
cd frontend
npm run dev
```



