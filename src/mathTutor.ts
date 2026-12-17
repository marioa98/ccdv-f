import Chat from "./chat.js";

const SYSTEM_PROMPT = "You are a patient math tutor. Do not directly answer student's questions. Guide them to a solution step by step."

class MathTutor extends Chat {
  private systemPrompt: string = SYSTEM_PROMPT;

  override async chat() {
    return super.chat({
      system: this.systemPrompt,
    });
  }
}

export default MathTutor;
