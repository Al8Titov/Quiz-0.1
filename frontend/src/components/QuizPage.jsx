import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizAPI, localStorageAPI } from '../services/api';

const QuizPage = () => {
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState(null);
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

  const handleAnswerChange = (questionIndex, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const finishQuiz = () => {
    let correctAnswers = 0;
    
    quiz.questions.forEach((question, questionIndex) => {
      const userAnswer = answers[questionIndex];
      if (userAnswer !== undefined) {
        const correctAnswer = question.answers.findIndex(answer => answer.isCorrect);
        if (userAnswer === correctAnswer) {
          correctAnswers++;
        }
      }
    });

    const quizResult = {
      totalQuestions: quiz.questions.length,
      correctAnswers: correctAnswers,
      score: (correctAnswers / quiz.questions.length) * 100
    };

    setResult(quizResult);
    setIsCompleted(true);
    
    // Save result to localStorage
    localStorageAPI.saveResult(quizResult);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsCompleted(false);
    setResult(null);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">Загрузка теста...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">{error}</div>
        <button className="btn" onClick={loadQuiz}>Попробовать снова</button>
        <button className="btn btn-secondary" onClick={handleGoHome}>На главную</button>
      </div>
    );
  }

  if (!quiz || quiz.questions.length === 0) {
    return (
      <div className="card">
        <div className="error">Тест не содержит вопросов</div>
        <button className="btn" onClick={handleGoHome}>На главную</button>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="card result-card">
        <h1>Тест завершен!</h1>
        <div className="result-score">{result.correctAnswers}/{result.totalQuestions}</div>
        <div className="result-text">
          Правильных ответов: {result.correctAnswers} из {result.totalQuestions}
          <br />
          Результат: {result.score.toFixed(1)}%
        </div>
        <div>
          <button className="btn" onClick={handleRestart}>
            Пройти еще раз
          </button>
          <button className="btn btn-secondary" onClick={handleGoHome}>
            На главную
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
  const hasAnswer = answers[currentQuestionIndex] !== undefined;

  return (
    <div className="card">
      <div className="quiz-progress">
        <div 
          className="quiz-progress-bar" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div style={{ marginBottom: '20px', color: '#666' }}>
        Вопрос {currentQuestionIndex + 1} из {quiz.questions.length}
      </div>

      <div className="quiz-question">
        {currentQuestion.text}
      </div>

      <div className="quiz-answers">
        {currentQuestion.answers.map((answer, answerIndex) => (
          <label key={answerIndex} className="answer-option">
            <input
              type="radio"
              name={`question-${currentQuestionIndex}`}
              value={answerIndex}
              checked={answers[currentQuestionIndex] === answerIndex}
              onChange={() => handleAnswerChange(currentQuestionIndex, answerIndex)}
            />
            {answer.text}
          </label>
        ))}
      </div>

      <div className="quiz-navigation">
        <button 
          className="btn btn-secondary" 
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Предыдущий вопрос
        </button>
        
        <button 
          className="btn" 
          onClick={handleNext}
          disabled={!hasAnswer}
        >
          {currentQuestionIndex === quiz.questions.length - 1 ? 'Завершить' : 'Следующий вопрос'}
        </button>
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button className="btn btn-secondary" onClick={handleGoHome}>
          На главную
        </button>
      </div>
    </div>
  );
};

export default QuizPage;



