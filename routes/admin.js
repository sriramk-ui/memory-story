const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const User = require('../models/User');
const Memory = require('../models/Memory');
const Conversation = require('../models/Conversation');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// @route GET /api/admin/analytics
router.get('/analytics', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const completedUsers = await User.countDocuments({ role: 'user', completed: true });
        const holdOnCount = await User.countDocuments({ selectedEnding: 'holdOn' });
        const letGoCount = await User.countDocuments({ selectedEnding: 'letGo' });
        const activeUsers = await User.countDocuments({ role: 'user', progress: { $gt: 0 }, completed: false });
        const avgTimeResult = await User.aggregate([
            { $match: { role: 'user', completed: true } },
            { $group: { _id: null, avgTime: { $avg: '$timeSpent' } } }
        ]);
        const completionRate = totalUsers > 0 ? Math.round((completedUsers / totalUsers) * 100) : 0;
        res.json({
            totalUsers, completedUsers, activeUsers, completionRate,
            endings: { holdOn: holdOnCount, letGo: letGoCount },
            avgTimeSpent: avgTimeResult[0]?.avgTime || 0
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route GET /api/admin/users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({ role: 'user' }).select('-password').sort('-createdAt');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @route PUT /api/admin/users/:id/block
router.put('/users/:id/block', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        user.isBlocked = !user.isBlocked;
        await user.save();
        res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}`, isBlocked: user.isBlocked });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---- Memory CRUD ----
router.get('/memories', async (req, res) => {
    const memories = await Memory.find().sort('chapterNumber order');
    res.json(memories);
});

router.post('/memories', async (req, res) => {
    try {
        const memory = await Memory.create(req.body);
        res.status(201).json(memory);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/memories/:id', async (req, res) => {
    try {
        const memory = await Memory.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(memory);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/memories/:id', async (req, res) => {
    try {
        await Memory.findByIdAndDelete(req.params.id);
        res.json({ message: 'Memory deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ---- Conversation CRUD ----
router.get('/conversations', async (req, res) => {
    const convos = await Conversation.find().sort('order');
    res.json(convos);
});

router.post('/conversations', async (req, res) => {
    try {
        const convo = await Conversation.create(req.body);
        res.status(201).json(convo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/conversations/:id', async (req, res) => {
    try {
        const convo = await Conversation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(convo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/conversations/:id', async (req, res) => {
    try {
        await Conversation.findByIdAndDelete(req.params.id);
        res.json({ message: 'Message deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
