import "dotenv/config";
import Chat from "../chat.js";

/**
 * Generic Claude SDK chat example.
 */
const chat = new Chat();
chat.addUserMessage("Write a 1 sentence description of a fake database");
// chat.chatStream();
const response = await chat.chat();
console.log(response);