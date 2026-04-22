const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true, minlength: 3 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8 },
    birthday: { type: Date, required: true },
    points: { type: Number, default: 0 },
    lastCheckin: { type: Date, default: null }
}, { timestamps: true });

// module.exports 是文件对外提供的内容，当本文件被 require 时会返回它
module.exports = mongoose.model('User', userSchema);