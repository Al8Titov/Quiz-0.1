# Настройка приложения Quiz 0.1

## 🔐 Настройка переменных окружения

### 1. Создайте файл `backend/.env`

Скопируйте содержимое из `backend/.env.example` и замените значения:

```env
# MongoDB Atlas connection
MONGODB_URI=mongodb+srv://Buck:YOUR_PASSWORD@cluster0.ruk1ewc.mongodb.net/quiz-app?retryWrites=true&w=majority&appName=Cluster0

# Server port
PORT=5000
```

### 2. Замените значения

- `YOUR_PASSWORD` - замените на реальный пароль от пользователя `Buck` в MongoDB Atlas
- `PORT` - можете изменить порт если нужно

### 3. Проверьте подключение

После настройки запустите приложение:

```bash
npm run dev
```

В консоли должно появиться:
```
Connected to MongoDB
Server is running on port 5000
```

## 🚨 Важно для безопасности

- **НЕ коммитьте файл `.env` в Git!** Он уже добавлен в `.gitignore`
- **НЕ делитесь паролями** в коде или сообщениях
- **Используйте переменные окружения** для всех секретных данных

## 🔧 Альтернативная настройка

Если у вас есть локальный MongoDB, можете использовать:

```env
MONGODB_URI=mongodb://localhost:27017/quiz-app
PORT=5000
```
