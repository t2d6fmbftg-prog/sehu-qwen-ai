色虎双组特码预测 - 通义千问 Qwen 真实AI融合部署版

本部署包将真实AI后端切换为阿里云百炼（Model Studio）通义千问 Qwen。网页保留原动态杀组、三本源基数投票、黎曼 ζ(s) 历史加权、历史回测及原有页面样式。点击网页中的“真实AI融合预测”时，后端会将最近最多80期历史数据和原算法特征发送给 Qwen，返回独立分析意见。

一、部署要求
- Node.js 18 或更新版本
- 已开通阿里云百炼 / Model Studio，并创建对应地域的 API Key

二、部署步骤
1. 解压 ZIP 文件。
2. 在解压目录打开终端，执行：npm install
3. 设置百炼 API Key（不要把密钥写进 index.html）：
   macOS / Linux：export DASHSCOPE_API_KEY="你的百炼API密钥"
   Windows PowerShell：$env:DASHSCOPE_API_KEY="你的百炼API密钥"
4. 默认使用新加坡兼容接口：
   https://dashscope-intl.aliyuncs.com/compatible-mode/v1
   如果你使用工作空间专属域名，请同时将 DASHSCOPE_BASE_URL 设置为控制台显示的对应地域地址，例如：
   https://你的WorkspaceId.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1
   注意：API Key 与接口地域必须一致。不同地域的 Key 不能混用。
5. 默认模型为 qwen4-max。需要更换模型时可设置：
   macOS / Linux：export QWEN_MODEL="模型名称"
   Windows PowerShell：$env:QWEN_MODEL="模型名称"
6. 启动服务：npm start
7. 浏览器打开：http://localhost:3000
8. 点击网页里的“真实AI融合预测”。

三、检查连接
打开 http://localhost:3000/api/health
configured 为 true 表示服务器已读取 API Key；这只代表已配置密钥，不代表已经完成模型调用。实际调用需在网页点击真实AI融合预测。

四、安全与说明
- API Key 只能放服务器环境变量，绝不能写进网页前端，也不要发给任何人。
- 不要将无鉴权的 API 代理直接暴露到公网。公网部署请使用 HTTPS、访问鉴权、速率限制及费用额度监控。
- 首次真实调用需要有效的百炼账户、对应地域 API Key 和可用模型权限；API 使用可能产生费用。
- AI只对输入的历史样本和算法特征作辅助分析。随机开奖不可被模型可靠预知；置信度表示分析判断一致程度，不是中奖概率，不保证预测准确。
