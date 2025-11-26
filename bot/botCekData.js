import { Telegraf } from "telegraf";

import { botPostingToken } from "../token/botPosting.js";
const botPost = new Telegraf(botPostingToken);
const botCekData = new Telegraf(
  "8325850207:AAGEh5MHrgd2YWklISHZIAB9RUN53MrUOwY"
);
export { botCekData, botPost };
