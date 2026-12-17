import "dotenv/config";
import MathTutor from "./mathTutor.js";
import Chat from "./chat.js";

// ** Generic chat
const chat = new Chat();
chat.addUserMessage("Write a 1 sentence description of a fake database");
// chat.chatStream();
chat.chat();

// ** Math Tutor chat
// const mathTutor = new MathTutor();

// mathTutor.addUserMessage("How do I solve 5x + 3 = 2 for x?");
// mathTutor.chat();