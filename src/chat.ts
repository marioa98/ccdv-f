import Anthropic from "@anthropic-ai/sdk";

type ChatParams = Anthropic.Messages.MessageCreateParamsNonStreaming;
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

  async chatStream(params: Partial<ChatParams> = {}): Promise<string> {
    const width = process.stdout.columns || 80;
    let colCounter = 0;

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
    return (message.content[0] as Anthropic.Messages.TextBlock).text
  }

  async chat(params: Partial<ChatParams> = {}): Promise<string> {
    const message = await this.client.messages.create(this.buildRequestParams(params));
    const text = (message.content[0] as Anthropic.Messages.TextBlock).text;
    return text;
  }

  private buildRequestParams(params: Partial<ChatParams>): ChatParams {
    return {
      max_tokens: 1000,
      model: 'claude-sonnet-5',
      messages: this.messages,
      ...params
    } as ChatParams;
  }

  private addMessage(message: Anthropic.Messages.MessageParam) {
    this.messages.push(message);
  }
}

export default Chat;
