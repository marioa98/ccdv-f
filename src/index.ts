import "dotenv/config";
import MathTutor from "./mathTutor.js";

const mathTutor = new MathTutor();

mathTutor.addUserMessage("How do I solve 5x + 3 = 2 for x?");
const answer = await mathTutor.chat();
console.log(answer);