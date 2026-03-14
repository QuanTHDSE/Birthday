const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    _id: {
        type: Number,
        required: true
    },
    question_text: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        required: true
    },
    correct_answer: {
        type: String,
        required: true
    },
    correct_comment: {
        type: String,
        required: true
    },
    wrong_comment: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Question', QuestionSchema);
