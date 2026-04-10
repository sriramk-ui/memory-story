const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
    sender: { type: String, required: true, enum: ['her', 'you'] },
    message: { type: String, required: true },
    chapterNumber: { type: Number, default: 3 },
    order: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Conversation', conversationSchema);
