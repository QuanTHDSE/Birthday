var express = require('express');
var router = express.Router();
const Answer = require('../models/Answer');
const Question = require('../models/Question');

/* GET intro page. */
router.get('/intro', function (req, res, next) {
  res.render('intro');
});

/* GET quiz page. */
router.get('/quiz', function (req, res, next) {
  res.render('quiz');
});

/* GET results page. */
router.get('/results', async function (req, res, next) {
  const visitorId = req.query.visitor_id;

  if (!visitorId) {
    return res.redirect('/intro');
  }

  try {
    const answers = await Answer.find({ visitor_id: visitorId }).lean();
    const questions = await Question.find({}, { correct_answer: 0 }).lean();

    res.render('results', {
      visitor_id: visitorId,
      answers: answers,
      questions: questions
    });
  } catch (error) {
    console.error('Error loading results:', error);
    res.redirect('/intro');
  }
});

/* GET home page - redirect to intro. */
router.get('/', function (req, res, next) {
  res.redirect('/intro');
});

module.exports = router;
