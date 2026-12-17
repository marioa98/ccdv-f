import "dotenv/config";
import z from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import Chat from "../chat.js";

const ContactInfoSchema = z.object({
  name: z.string(),
  email: z.string(),
  plan_interested: z.string(),
  demo_requested: z.boolean(),
});

const chat = new Chat();
chat.addUserMessage(
  "Extract the key information from this email: " +
  "John Smith (john@example.com) is interested in our Enterprise plan " +
  "and wants to schedule a demo for next Tuesday at 2pm."
);
const response = await chat.chat({
  output_config: { format: zodOutputFormat(ContactInfoSchema) }
});
console.log(response);