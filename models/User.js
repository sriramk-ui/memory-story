const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    currentChapter: { type: Number, default: 0 },
    selectedEnding: { type: String, enum: ['holdOn', 'letGo', null], default: null },
    timeSpent: { type: Number, default: 0 }, // in seconds
    completed: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
}, { timestamps: true });

// Hash password before saving (Mongoose 7+ async hooks — no next() needed)
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
