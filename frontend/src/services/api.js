const API_BASE_URL = '/api';

export const quizAPI = {
  // Get quiz data
  async getQuiz() {
    const response = await fetch(`${API_BASE_URL}/quiz`);
    if (!response.ok) {
      throw new Error('Failed to fetch quiz');
    }
    return response.json();
  },

  // Update quiz data
  async updateQuiz(quizData) {
    const response = await fetch(`${API_BASE_URL}/quiz`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quizData),
    });
    if (!response.ok) {
      throw new Error('Failed to update quiz');
    }
    return response.json();
  }
};

export const localStorageAPI = {
  // Get quiz history from localStorage
  getHistory() {
    try {
      const history = localStorage.getItem('quizHistory');
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Error loading quiz history:', error);
      return [];
    }
  },

  // Save quiz result to localStorage
  saveResult(result) {
    try {
      const history = this.getHistory();
      const newResult = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        totalQuestions: result.totalQuestions,
        correctAnswers: result.correctAnswers,
        score: result.correctAnswers / result.totalQuestions * 100
      };
      history.unshift(newResult); // Add to beginning
      localStorage.setItem('quizHistory', JSON.stringify(history));
      return newResult;
    } catch (error) {
      console.error('Error saving quiz result:', error);
    }
  },

  // Clear quiz history
  clearHistory() {
    try {
      localStorage.removeItem('quizHistory');
    } catch (error) {
      console.error('Error clearing quiz history:', error);
    }
  }
};



