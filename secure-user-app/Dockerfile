# 指定基础镜像
# node:20-alpine 是 Node.js 20 的官方 Alpine Linux 轻量版镜像
FROM node:20-alpine

# 设置容器内的工作目录
WORKDIR /app

# 安装依赖
COPY package*.json ./
RUN npm install --production

# 把当前项目的所有文件都复制到容器的工作目录 /app
# 注意：.dockerignore 已经排除了 .env 文件
COPY . .

# 声明容器将会监听的端口
# 这只是一个“声明”，不会真的开放端口
# 真正开放端口是在 docker-compose.yml 里指定的
EXPOSE 3000

# 启动命令
CMD ["npm", "start"]