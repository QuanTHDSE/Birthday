const mongoose = require('mongoose');

const AnswerSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true
    },
    visitor_id: {
        type: String,
        required: true,
        ref: 'Visitor'
    },
    question_id: {
        type: Number,
        required: true,
        ref: 'Question'
    },
    answer: {
        type: String,
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Answer', AnswerSchema);
