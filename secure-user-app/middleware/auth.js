const jwt = require('jsonwebtoken');

/**
 * JWT 认证中间件
 * 作用：在需要身份验证的路由上使用此中间件
 * 流程：
 * 1. 从请求头中提取 Authorization 字段
 * 2. 检查是否携带有效的 Bearer Token
 * 3. 验证 Token 的签名是否正确、是否过期
 * 4. 验证通过 → 把解码后的用户信息挂载到 req.user 上
 * 5. 验证失败 → 直接返回 401 状态码 + 错误信息
 * 参数 - {Object} req - Express 请求对象
 * 参数 - {Object} res - Express 响应对象
 * 参数 - {Function} next - Express 下一个中间件/路由处理函数
 */
const auth = (req, res, next) => {
    // 尝试从请求头的 Authorization 字段获取 token
    const token = req.header('Authorization')?.replace('Bearer ', '');

    // 如果没有得到有效的 token，则直接返回，不执行 next
    if (!token) {
        return res.status(401).json({ msg: '未提供 Token，请登录' });
    }

    try {
        // 使用 jwt.verify() 验证 token 的合法性
        // 参数1 - 客户端传来的 token 字符串
        // 参数2 - 用于签名的密钥（应与签发 token 时使用的密钥完全一致）
        // 验证内容包括：
        //   - 签名是否正确（防止篡改）
        //   - 是否在有效期内（exp 字段）
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        // 验证成功，放行请求 → 进入下一个中间件或路由处理函数
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token 无效或已过期' });
    }
};

module.exports = auth;