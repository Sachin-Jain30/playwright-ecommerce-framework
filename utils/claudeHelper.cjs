
require('dotenv/config'); // loads .env
const Anthropic = require('@anthropic-ai/sdk');

const CLAUDE_MODEL = 'claude-sonnet-4-20250514';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function askClaude(prompt, maxTokens = 400) {
  
  console.log("Using API Key:", process.env.ANTHROPIC_API_KEY?.slice(0, 15) + "...");
  console.log("Balance check - making request...");
  
  const res = await client.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: prompt }],
  });

  const first = res && res.content && res.content[0];
  if (first && first.text) return first.text.trim();
  return JSON.stringify(res.content);
}

async function askClaudeYesNo(question) {
  const reply = await askClaude(
    `Answer ONLY YES or NO (uppercase). No explanations.\nQuestion:\n${question}`,
    50
  );
  return reply.includes('YES') ? 'YES' : 'NO';
}

module.exports = { askClaude, askClaudeYesNo };
