const mongoose = require('mongoose');

const memorySchema = new mongoose.Schema({
    chapterNumber: { type: Number, required: true, min: 1, max: 4 },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    imageURL: { type: String, default: '' },
    backgroundMusic: { type: String, default: '' },
    order: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Memory', memorySchema);
