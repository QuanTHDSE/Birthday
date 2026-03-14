const express = require('express');
const router = express.Router();
const quizController = require('../../controllers/quizController');
const { validateVisitor, requireVisitor } = require('../../middleware/visitorMiddleware');

// Apply validateVisitor middleware to all routes
router.use(validateVisitor);

// GET /api/questions - Return all quiz questions
router.get('/questions', quizController.getQuestions);

// POST /api/start - Create a new visitor session
router.post('/start', quizController.createVisitor);

// POST /api/answer - Save an answer for a question
router.post('/answer', requireVisitor, quizController.saveAnswer);

// GET /api/result/:visitor_id - Get all answers for a visitor
router.get('/result/:visitor_id', quizController.getResults);

module.exports = router;
