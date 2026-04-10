const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Memory = require('../models/Memory');
const Conversation = require('../models/Conversation');

// @route GET /api/user/dashboard
router.get('/dashboard', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        const memories = await Memory.find({ chapterNumber: user.currentChapter || 1 }).sort('order');
        res.json({ user, memories });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route PUT /api/user/progress
router.put('/progress', protect, async (req, res) => {
    try {
        const { progress, currentChapter, selectedEnding, timeSpent, completed } = req.body;
        const update = {};
        if (progress !== undefined) update.progress = progress;
        if (currentChapter !== undefined) update.currentChapter = currentChapter;
        if (selectedEnding !== undefined) update.selectedEnding = selectedEnding;
        if (timeSpent !== undefined) update.timeSpent = timeSpent;
        if (completed !== undefined) update.completed = completed;
        const user = await User.findByIdAndUpdate(req.user._id, update, { new: true }).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route GET /api/user/chapter/:num
router.get('/chapter/:num', protect, async (req, res) => {
    try {
        const chapterNum = parseInt(req.params.num);
        const memories = await Memory.find({ chapterNumber: chapterNum }).sort('order');
        const conversations = chapterNum === 3 ? await Conversation.find({ chapterNumber: 3 }).sort('order') : [];
        res.json({ memories, conversations });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
