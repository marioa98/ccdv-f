import Anthropic from "@anthropic-ai/sdk";

class AnthropicChat {
  private client: Anthropic;
  private messages: Anthropic.Messages.MessageParam[] = [];

  constructor(client: Anthropic) {
    this.client = client;
  }

  addUserMessage(message: string) {
    this.addMessage({ role: 'user', content: message });
  }

  addAssistantMessage(message: string) {
    this.addMessage({ role: 'assistant', content: message });
  }

  async chat() {
    const message = await this.client.messages.create({
      max_tokens: 1024,
      model: 'claude-sonnet-5',
      messages: this.messages
    });

    const textBlock = message.content.find((block) => block.type === 'text');

    return textBlock && textBlock.type === 'text' ? textBlock.text : '';
  }

  private addMessage(message: Anthropic.Messages.MessageParam) {
    this.messages.push(message);
  }
}

export default AnthropicChat;
