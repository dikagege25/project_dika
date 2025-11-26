import axios from "axios";
import { bot } from "../bot/botUtama.js";
import { findUnik } from "../crud/findUnik.js";
import { sesi } from "../lib/sesi.js";
import replyStart from "../msg/replyStart.js";
export function start() {
  const form = new FormData();
  try {
    bot.start(async (ctx) => {
      form.set("text", ctx.message.text);
      form.set("id", ctx.from.id);
      await axios
        .get(`http://31.97.109.29:3000/api/users/${ctx.from.id}`)
        .then((dt) => {
          if (dt.status === 200) {
          }
        })
        .catch((error) => {
          console.log(error);
        });
      const text = ctx.message.text;
      console.log(text);
      sesi.clear();
      replyStart(ctx);
      console.log(form);
    });
  } catch (error) {
    console.log(error);
  }
}
