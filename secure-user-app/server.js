const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量（.env 文件）
// 必须在最前面执行，以便后续代码能读取到 .env 中的变量
dotenv.config();

// 创建 Express 应用实例
// 这是整个后端服务的核心对象，所有中间件、路由都挂载在它上面
const app = express();

// 中间件
// 解析 JSON 请求体
// 让 Express 能够自动解析 Content-Type: application/json 的请求
app.use(express.json());
// 静态文件服务
// 把 public 文件夹下的内容设置为静态资源目录
// 访问 http://localhost:3000/login.html 就能直接看到 public/login.html
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB 连接
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB 连接成功');
    } catch (err) {
        console.error('MongoDB 连接失败:', err);
        process.exit(1);
    }
};
connectDB();

// 引入 API 路由模块
const apiRoutes = require('./routes/api');
// 把所有 /api 开头的请求交给 apiRoutes 处理
// 例如：/api/register → routes/api.js 中的 router.post('/register', ...)
app.use('/api', apiRoutes);

// 页面路由
app.get('/', (req, res) => res.redirect('/login'));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public/login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'public/register.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public/dashboard.html')));

// 放在所有路由最后，捕获所有未匹配的请求，返回 404
app.use((req, res) => res.status(404).send('页面不存在'));

// 监听端口，硬编码为 3000，实际应该编写在 .env 中，但此处不过多处理
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
});