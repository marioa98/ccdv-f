import Anthropic from "@anthropic-ai/sdk";

export type ChatParams = { systemPrompt?: string }

class Chat {
  private client: Anthropic;
  private messages: Anthropic.Messages.MessageParam[] = [];

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY
    });
  }

  addUserMessage(message: string) {
    this.addMessage({ role: 'user', content: message });
  }

  addAssistantMessage(message: string) {
    this.addMessage({ role: 'assistant', content: message });
  }

  async chat({ systemPrompt }: ChatParams = {}) {
    const message = await this.client.messages.create({
      max_tokens: 1000,
      model: 'claude-sonnet-5',
      messages: this.messages,
      system: systemPrompt,
    });

    const textBlock = message.content.find((block) => block.type === 'text');

    return textBlock && textBlock.type === 'text' ? textBlock.text : '';
  }

  private addMessage(message: Anthropic.Messages.MessageParam) {
    this.messages.push(message);
  }
}

export default Chat;
