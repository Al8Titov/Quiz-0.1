const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');

// Get the quiz
router.get('/', async (req, res) => {
  try {
    let quiz = await Quiz.findOne();
    
    // If no quiz exists, create a default one
    if (!quiz) {
      quiz = new Quiz({
        title: 'Default Quiz',
        questions: [
          {
            text: 'What is 2 + 2?',
            answers: [
              { text: '3', isCorrect: false },
              { text: '4', isCorrect: true },
              { text: '5', isCorrect: false }
            ]
          }
        ]
      });
      await quiz.save();
    }
    
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update the quiz
router.put('/', async (req, res) => {
  try {
    const { title, questions } = req.body;
    
    let quiz = await Quiz.findOne();
    
    if (!quiz) {
      quiz = new Quiz({ title, questions });
    } else {
      quiz.title = title;
      quiz.questions = questions;
    }
    
    await quiz.save();
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;



