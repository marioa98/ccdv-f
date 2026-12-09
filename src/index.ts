import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const message = await client.messages.create({
  max_tokens: 1024,
  model: 'claude-sonnet-5',
  messages: [{
    role: 'user',
    content: 'What is quantum computing? Answer in one sentence'
  }]
});

for (const block of message.content) {
  if (block.type === 'text') {
    console.log(block.text);
  }
}