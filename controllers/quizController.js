const Visitor = require('../models/Visitor');
const Question = require('../models/Question');
const Answer = require('../models/Answer');

// Get all 5 quiz questions
exports.getQuestions = async (req, res) => {
    try {
        const questions = await Question.find({}, { correct_answer: 0 }).sort({ _id: 1 });
        res.json(questions);
    } catch (error) {
        console.error('Error fetching questions:', error);
        res.status(500).json({ error: 'Failed to fetch questions' });
    }
};

// Create a new visitor session and return visitor_id
exports.createVisitor = async (req, res) => {
    try {
        const visitor = new Visitor();
        await visitor.save();

        // Set visitor_id as a cookie
        res.cookie('visitor_id', visitor._id, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        });

        res.json({ visitor_id: visitor._id });
    } catch (error) {
        console.error('Error creating visitor:', error);
        res.status(500).json({ error: 'Failed to create visitor session' });
    }
};

// Save an answer
exports.saveAnswer = async (req, res) => {
    try {
        const { visitor_id, question_id, answer } = req.body;

        // Basic validation
        if (!visitor_id || !question_id || !answer) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Verify visitor exists
        const visitor = await Visitor.findById(visitor_id);
        if (!visitor) {
            return res.status(404).json({ error: 'Visitor not found' });
        }

        // Verify question exists
        const question = await Question.findById(question_id);
        if (!question) {
            return res.status(404).json({ error: 'Question not found' });
        }

        // Check if answer is correct
        const isCorrect = answer === question.correct_answer;
        const comment = isCorrect ? question.correct_comment : question.wrong_comment;

        // Create and save answer
        const newAnswer = new Answer({
            visitor_id,
            question_id,
            answer
        });

        await newAnswer.save();
        res.json({
            success: true,
            answer_id: newAnswer._id,
            is_correct: isCorrect,
            comment: comment
        });
    } catch (error) {
        console.error('Error saving answer:', error);
        res.status(500).json({ error: 'Failed to save answer' });
    }
};

// Get all answers for a visitor
exports.getResults = async (req, res) => {
    try {
        const { visitor_id } = req.params;

        // Verify visitor exists
        const visitor = await Visitor.findById(visitor_id);
        if (!visitor) {
            return res.status(404).json({ error: 'Visitor not found' });
        }

        // Get all answers for this visitor
        const answers = await Answer.find({ visitor_id }).sort({ created_at: 1 });
        res.json(answers);
    } catch (error) {
        console.error('Error fetching results:', error);
        res.status(500).json({ error: 'Failed to fetch results' });
    }
};
