// Node.js 18+ — Alibaba Cloud Model Studio Qwen OpenAI-compatible Chat Completions API.
// Keep DASHSCOPE_API_KEY on the server only.
const express = require('express');
const app = express();
app.use(express.json({ limit: '256kb' }));
app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.DASHSCOPE_API_KEY;
// Default Singapore endpoint. If using a workspace-specific endpoint, set DASHSCOPE_BASE_URL
// to https://{WorkspaceId}.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1
const BASE_URL = (process.env.DASHSCOPE_BASE_URL || 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1').replace(/\/$/, '');
const MODEL = process.env.QWEN_MODEL || 'qwen4-max';

app.get('/api/health', (_req, res) => res.json({ ok: true, configured: Boolean(API_KEY), provider: 'Alibaba Cloud Model Studio / Qwen', model: MODEL }));

app.post('/api/analyze', async (req, res) => {
  if (!API_KEY) return res.status(503).json({ error: '服务器未设置 DASHSCOPE_API_KEY（通义千问百炼 API Key）' });
  const { history, algorithm } = req.body || {};
  if (!Array.isArray(history) || history.length < 10 || !algorithm) {
    return res.status(400).json({ error: '历史数据不足或算法特征缺失' });
  }
  const allowed = ['小双', '小单', '大双', '大单'];
  const systemPrompt = `你是谨慎的数据分析助手。请基于用户提供的历史记录和既有算法特征进行描述性分析，不得声称能预知随机开奖，不得保证命中。只输出严格JSON，不要Markdown或代码围栏。字段：kill（四种形态之一），doubles（两个不同形态组成的数组且不能包含kill），confidence（0到100整数，表示分析判断一致程度而非中奖概率），reasoning（不超过160个中文字符，说明依据、样本限制和不确定性）。证据不足时按最保守排序，并明确说明。形态仅允许：${allowed.join('、')}。`;
  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: JSON.stringify({ history: history.slice(0, 80), algorithm }) }
        ],
        stream: false,
        response_format: { type: 'json_object' }
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data.error?.message || data.message || `Qwen API 请求失败（HTTP ${response.status}）`;
      return res.status(response.status >= 400 && response.status < 600 ? response.status : 502).json({ error: message });
    }
    const raw = data.choices?.[0]?.message?.content;
    if (typeof raw !== 'string' || !raw.trim()) return res.status(502).json({ error: 'Qwen 没有返回可读取的文本，请重试' });
    let out;
    try { out = JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '')); }
    catch { return res.status(502).json({ error: 'Qwen 返回内容不是有效 JSON，请重试' }); }
    if (!allowed.includes(out.kill) || !Array.isArray(out.doubles) || out.doubles.length !== 2 || out.doubles.some(x => !allowed.includes(x) || x === out.kill) || new Set(out.doubles).size !== 2) {
      return res.status(502).json({ error: 'Qwen 输出不符合预期格式，请重试' });
    }
    const confidence = Number(out.confidence);
    res.json({
      kill: out.kill,
      doubles: out.doubles,
      confidence: Number.isFinite(confidence) ? Math.max(0, Math.min(100, Math.round(confidence))) : 0,
      reasoning: String(out.reasoning || '').slice(0, 500),
      model: MODEL,
      provider: 'Qwen',
      response_id: data.id || null
    });
  } catch (error) {
    res.status(502).json({ error: `Qwen 连接或解析失败：${error.message}` });
  }
});

app.listen(PORT, () => console.log(`色虎 Qwen AI 服务已启动：http://localhost:${PORT}（模型：${MODEL}）`));
