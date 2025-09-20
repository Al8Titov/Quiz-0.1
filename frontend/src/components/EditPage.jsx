import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizAPI } from '../services/api';

const EditPage = () => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuiz();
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

  const handleTitleChange = (e) => {
    setQuiz(prev => ({
      ...prev,
      title: e.target.value
    }));
  };

  const handleQuestionTextChange = (questionIndex, text) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex ? { ...q, text } : q
      )
    }));
  };

  const handleAnswerTextChange = (questionIndex, answerIndex, text) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? {
              ...q,
              answers: q.answers.map((a, j) => 
                j === answerIndex ? { ...a, text } : a
              )
            }
          : q
      )
    }));
  };

  const handleAnswerCorrectChange = (questionIndex, answerIndex, isCorrect) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? {
              ...q,
              answers: q.answers.map((a, j) => 
                j === answerIndex ? { ...a, isCorrect } : a
              )
            }
          : q
      )
    }));
  };

  const addQuestion = () => {
    setQuiz(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          text: 'Новый вопрос',
          answers: [
            { text: 'Вариант ответа 1', isCorrect: true },
            { text: 'Вариант ответа 2', isCorrect: false }
          ]
        }
      ]
    }));
  };

  const removeQuestion = (questionIndex) => {
    if (quiz.questions.length <= 1) {
      alert('Нельзя удалить последний вопрос');
      return;
    }
    
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== questionIndex)
    }));
  };

  const addAnswer = (questionIndex) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? {
              ...q,
              answers: [...q.answers, { text: 'Новый вариант ответа', isCorrect: false }]
            }
          : q
      )
    }));
  };

  const removeAnswer = (questionIndex, answerIndex) => {
    const question = quiz.questions[questionIndex];
    if (question.answers.length <= 2) {
      alert('Нельзя удалить последние два варианта ответа');
      return;
    }
    
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? {
              ...q,
              answers: q.answers.filter((_, j) => j !== answerIndex)
            }
          : q
      )
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);
      
      // Validate quiz
      if (!quiz.title.trim()) {
        setError('Название теста не может быть пустым');
        return;
      }
      
      if (quiz.questions.length === 0) {
        setError('Тест должен содержать хотя бы один вопрос');
        return;
      }
      
      for (let i = 0; i < quiz.questions.length; i++) {
        const question = quiz.questions[i];
        if (!question.text.trim()) {
          setError(`Вопрос ${i + 1}: текст вопроса не может быть пустым`);
          return;
        }
        
        if (question.answers.length < 2) {
          setError(`Вопрос ${i + 1}: должно быть минимум 2 варианта ответа`);
          return;
        }
        
        const hasCorrectAnswer = question.answers.some(answer => answer.isCorrect);
        if (!hasCorrectAnswer) {
          setError(`Вопрос ${i + 1}: должен быть хотя бы один правильный ответ`);
          return;
        }
        
        for (let j = 0; j < question.answers.length; j++) {
          if (!question.answers[j].text.trim()) {
            setError(`Вопрос ${i + 1}, ответ ${j + 1}: текст ответа не может быть пустым`);
            return;
          }
        }
      }
      
      await quizAPI.updateQuiz(quiz);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Ошибка сохранения: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleGoBack = () => {
    navigate('/');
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
        <button className="btn btn-secondary" onClick={handleGoBack}>Назад</button>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 style={{ color: '#333' }}>Редактирование теста</h1>
          <button className="btn btn-secondary" onClick={handleGoBack}>
            Назад
          </button>
        </div>

        {success && (
          <div className="success">
            Тест успешно сохранен!
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Название теста:</label>
          <input
            type="text"
            className="form-input"
            value={quiz.title}
            onChange={handleTitleChange}
            placeholder="Введите название теста"
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>Вопросы:</h2>
          
          {quiz.questions.map((question, questionIndex) => (
            <div key={questionIndex} className="question-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ color: '#667eea' }}>Вопрос {questionIndex + 1}</h3>
                <button 
                  className="btn btn-danger" 
                  onClick={() => removeQuestion(questionIndex)}
                  disabled={quiz.questions.length <= 1}
                >
                  Удалить вопрос
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Текст вопроса:</label>
                <input
                  type="text"
                  className="form-input"
                  value={question.text}
                  onChange={(e) => handleQuestionTextChange(questionIndex, e.target.value)}
                  placeholder="Введите текст вопроса"
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <h4 style={{ color: '#333' }}>Варианты ответов:</h4>
                  <button 
                    className="btn btn-success" 
                    onClick={() => addAnswer(questionIndex)}
                  >
                    Добавить вариант ответа
                  </button>
                </div>

                {question.answers.map((answer, answerIndex) => (
                  <div key={answerIndex} className="answer-option">
                    <input
                      type="text"
                      className="form-input"
                      value={answer.text}
                      onChange={(e) => handleAnswerTextChange(questionIndex, answerIndex, e.target.value)}
                      placeholder="Введите вариант ответа"
                      style={{ flex: 1, marginRight: '10px' }}
                    />
                    <label style={{ display: 'flex', alignItems: 'center', marginRight: '10px' }}>
                      <input
                        type="checkbox"
                        checked={answer.isCorrect}
                        onChange={(e) => handleAnswerCorrectChange(questionIndex, answerIndex, e.target.checked)}
                      />
                      <span style={{ marginLeft: '5px' }}>Правильный</span>
                    </label>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => removeAnswer(questionIndex, answerIndex)}
                      disabled={question.answers.length <= 2}
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <button className="btn btn-success" onClick={addQuestion}>
            Добавить вопрос
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button 
            className="btn" 
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Сохранение...' : 'Сохранить'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPage;



