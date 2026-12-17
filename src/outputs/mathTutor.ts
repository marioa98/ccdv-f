import "dotenv/config";
import MathTutor from "../mathTutor.js";

/**
 * Math Tutor chat example.
 */
const mathTutor = new MathTutor();

mathTutor.addUserMessage("How do I solve 5x + 3 = 2 for x?");
const response = await mathTutor.chat();
console.log(response);