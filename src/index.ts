import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import AnthropicChat from "./anthropicChat.js";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const anthropicChat = new AnthropicChat(client);

anthropicChat.addUserMessage('Define quantum computing in one sentence');
const response = await anthropicChat.chat();
anthropicChat.addAssistantMessage(response);
anthropicChat.addUserMessage('Write another sentence');
const response2 = await anthropicChat.chat();


console.log(response2);