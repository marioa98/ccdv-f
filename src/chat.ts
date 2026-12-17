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

  async chatStream(params: ChatParams = {}) {
    const width = process.stdout.columns || 80;
    let colCounter = 0;

    console.clear();
    const stream = this.client.messages.stream(
      this.buildRequestParams(params)
    )
    .on("text", (text) => {
      colCounter += text.length;
      if (colCounter >= width) {
        process.stdout.write('\n');
        colCounter = 0;
      }
      process.stdout.write(text);
    }).on('end', () => {
      console.clear();
    });

    const message = await stream.finalMessage();
    console.log((message.content[0] as Anthropic.Messages.TextBlock).text);
  }

  async chat(params: ChatParams = {}) {
    const message = await this.client.messages.create(this.buildRequestParams(params));

    console.clear();
    console.log((message.content[0] as Anthropic.Messages.TextBlock).text);
  }

  private buildRequestParams(params: ChatParams = {}) {
    return {
      max_tokens: 1000,
      model: 'claude-haiku-5-5',
      messages: this.messages,
      ...params
    };
  }

  private addMessage(message: Anthropic.Messages.MessageParam) {
    this.messages.push(message);
  }
}

export default Chat;
