import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizAPI, localStorageAPI } from '../services/api';

const HomePage = () => {
  const [quiz, setQuiz] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuiz();
    loadHistory();
  }, []);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const quizData = await quizAPI.getQuiz();
      setQuiz(quizData);
    } catch (err) {
      setError('Ошибка загрузки теста: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = () => {
    const quizHistory = localStorageAPI.getHistory();
    setHistory(quizHistory);
  };

  const handleStartQuiz = () => {
    if (quiz && quiz.questions.length > 0) {
      navigate('/quiz');
    } else {
      setError('Тест не содержит вопросов');
    }
  };

  const handleEditQuiz = () => {
    navigate('/edit');
  };

  const clearHistory = () => {
    if (window.confirm('Вы уверены, что хотите очистить историю прохождений?')) {
      localStorageAPI.clearHistory();
      loadHistory();
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">{error}</div>
        <button className="btn" onClick={loadQuiz}>Попробовать снова</button>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
          Quiz App 0.1
        </h1>
        
        {quiz && (
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h2 style={{ color: '#667eea', marginBottom: '10px' }}>{quiz.title}</h2>
            <p style={{ color: '#666' }}>
              Количество вопросов: {quiz.questions.length}
            </p>
          </div>
        )}

        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <button 
            className="btn" 
            onClick={handleStartQuiz}
            style={{ marginRight: '10px' }}
          >
            Запустить тест
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleEditQuiz}
          >
            Редактировать тест
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#333' }}>История прохождений</h2>
          {history.length > 0 && (
            <button className="btn btn-danger" onClick={clearHistory}>
              Очистить историю
            </button>
          )}
        </div>
        
        {history.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
            История прохождений пуста
          </p>
        ) : (
          <div>
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-date">{item.date}</div>
                <div className="history-stats">
                  Вопросов: {item.totalQuestions} | 
                  Правильных ответов: {item.correctAnswers} | 
                  Результат: {item.score.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;



