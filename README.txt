色虎双组特码预测 - 通义千问 Qwen 真实AI融合部署版

本项目保留原动态杀组、三本源基数投票、黎曼 ζ(s) 历史加权、历史回测及原页面。点击“真实AI融合预测”时，由 Node.js 后端调用阿里云百炼 Qwen。

【Render 云端部署（可用 iPhone Safari 操作）】
1. 将本文件夹内所有项目文件上传到 GitHub 仓库根目录。必须包含 index.html、server.js、package.json、render.yaml；README.txt、.env.example、.gitignore 也建议上传。不要上传真实 .env 或 API Key。
2. 在 Render 登录后选择 New + -> Blueprint，连接 GitHub 并选择此仓库。Render 会读取 render.yaml。若没有 Blueprint 入口，可选 New + -> Web Service，连接仓库，并设置 Build Command: npm install、Start Command: npm start、Health Check Path: /api/health、Instance Type: Free。
3. 在 Render 服务的 Environment 页面添加/填写：
   DASHSCOPE_API_KEY = 你在阿里云百炼创建的 API Key
   DASHSCOPE_BASE_URL = https://dashscope-intl.aliyuncs.com/compatible-mode/v1（默认新加坡国际站）
   QWEN_MODEL = qwen4-max（若账号未开通此模型，请改为控制台可用的模型 ID）
4. 确认 API Key 与 API endpoint 属于同一地域/站点。中国内地与国际站的密钥和地址不可混用；以百炼控制台显示的调用地址为准。
5. 保存并等待部署完成。访问 https://你的服务名.onrender.com/api/health，看到 ok:true 且 configured:true，表示后端已读取密钥；这不等于模型调用已验证。
6. 打开 https://你的服务名.onrender.com，点击“真实AI融合预测”进行真实调用测试。

【本地运行】Node.js 20+；npm install；设置 DASHSCOPE_API_KEY；npm start；打开 http://localhost:3000。

【安全与限制】API Key 只能放 Render Environment 或服务器环境变量，不要放进 HTML、GitHub 或聊天。公开网站建议加访问鉴权和限流，并监控百炼费用。Render 免费实例可能在闲置后休眠，首次访问需要等待唤醒。Qwen API 调用可能产生费用。

AI只对输入历史样本和既有算法特征作辅助描述性分析；随机开奖不可被模型可靠预知。confidence 表示分析一致程度，不是中奖概率，不保证命中。
