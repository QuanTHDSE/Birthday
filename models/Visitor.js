const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const VisitorSchema = new mongoose.Schema({
    _id: {
        type: String,
        default: uuidv4,
        primaryKey: true
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Visitor', VisitorSchema);
