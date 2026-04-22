const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

// 注册
router.post('/register', async (req, res) => {
    const { username, email, password, birthday } = req.body;

    try {
        if (!username || !email || !password || !birthday) {
            return res.status(400).json({ msg: '所有字段均为必填' });
        }
        if (password.length < 8) {
            return res.status(400).json({ msg: '密码至少 8 位' });
        }

        if (await User.findOne({ email })) return res.status(400).json({ msg: '邮箱已被注册' });
        if (await User.findOne({ username })) return res.status(400).json({ msg: '用户名已被使用' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({
            username,
            email,
            password: hashedPassword,
            birthday: new Date(birthday)
        });
        await user.save();

        res.status(201).json({ msg: '注册成功！请登录' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: '服务器错误' });
    }
});

// 登录（支持用户名或邮箱）
router.post('/login', async (req, res) => {
    const { identifier, password } = req.body;

    try {
        const user = await User.findOne({
            $or: [{ username: identifier }, { email: identifier }]
        });
        if (!user) return res.status(400).json({ msg: '用户名/邮箱或密码错误' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: '用户名/邮箱或密码错误' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });

        res.json({ token, msg: '登录成功' });
    } catch (err) {
        res.status(500).json({ msg: '服务器错误' });
    }
});

// 获取个人信息（受保护）
router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ msg: '服务器错误' });
    }
});

// 修改生日
router.put('/update-birthday', auth, async (req, res) => {
    const { birthday } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { birthday: new Date(birthday) },
            { new: true }
        ).select('-password');
        res.json({ msg: '生日修改成功', user });
    } catch (err) {
        res.status(500).json({ msg: '服务器错误' });
    }
});

// 修改密码（需原密码 + 新密码重复两次）
router.put('/change-password', auth, async (req, res) => {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    if (newPassword !== confirmPassword) {
        return res.status(400).json({ msg: '两次新密码输入不一致' });
    }
    if (newPassword.length < 8) {
        return res.status(400).json({ msg: '新密码至少 8 位' });
    }

    try {
        const user = await User.findById(req.user.id);
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) return res.status(400).json({ msg: '原密码错误' });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.json({ msg: '密码修改成功' });
    } catch (err) {
        res.status(500).json({ msg: '服务器错误' });
    }
});

// 签到（每 5 分钟一次 +100 积分）
router.post('/checkin', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const now = new Date();
        const FIVE_MIN = 5 * 60 * 1000;

        if (user.lastCheckin && (now - user.lastCheckin < FIVE_MIN)) {
            const remain = Math.ceil((FIVE_MIN - (now - user.lastCheckin)) / 1000 / 60);
            return res.status(429).json({
                msg: `签到冷却中，请等待 ${remain} 分钟`,
                canCheckin: false
            });
        }

        user.points += 100;
        user.lastCheckin = now;
        await user.save();

        res.json({
            msg: '签到成功！+100 积分',
            points: user.points,
            lastCheckin: user.lastCheckin
        });
    } catch (err) {
        res.status(500).json({ msg: '服务器错误' });
    }
});

module.exports = router;