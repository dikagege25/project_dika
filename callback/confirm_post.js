import axios from "axios";
import { bot } from "../bot/botUtama.js";
import { findUnik } from "../crud/findUnik.js";
import prisma from "../lib/prisma.js";
import { sesi } from "../lib/sesi.js";
const grupNotif = -1003024931783;
export async function confirm_post(type, text) {
  sesi.set(`chat_id`, grupNotif);
  sesi.set("parse_mode", "HTML");
  const imageUrl = sesi.get("imageUrl");
  const caption = sesi.get("caption");
  console.log(sesi);
  if (type === "jual_akun") {
    const a = await axios.post(``)(
      grupNotif,
      { url: dt.imageUrl },
      {
        caption:
          `<blockquote>${dt.caption}</blockquote>` + `Status : ${dt.status}`,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "refresh", callback_data: `refresh${dt.id}` }],
          ],
        },
      }.then(async (dts) => {
        await bot.telegram.sendPhoto(
          grupNotif,
          { url: dt.imageUrl },
          {
            caption,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "Posting ke grup",
                    callback_data: `post${dt.id}`,
                  },
                ],
              ],
            },
          }
        );
      })
    );
  }
}
