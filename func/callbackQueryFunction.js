import { bot, grupNotif } from "../bot/botUtama.js";
import { artiJb } from "../callback/arti_reff.js";
import { message_first } from "../callback/jual_akun.js";
import { sesi } from "../lib/sesi.js";
import { replytoPosting } from "../msg/replyToPosting.js";
import { grupNotif as gb } from "../bot/botUtama.js";
import { toPost } from "../msg/toPost.js";
import { findUnik } from "../crud/findUnik.js";
import prisma from "../lib/prisma.js";

import replyStart from "../msg/replyStart.js";

const callbackQueryFunction = async (msg) => {
  const callback_data = msg.callbackQuery.data;

  try {
    await msg.reply("Loading . . ").then((ddt) => {
      setTimeout(() => msg.deleteMessage(ddt.message_id)), 3000;
    });
  } catch (error) {
    msg.reply(error);
  }

  setTimeout(async () => {
    try {
      switch (callback_data) {
        case "posting":
          replytoPosting(msg);
          break;
        case "arti_reff":
          artiJb(msg, "reff");
          break;
        case "arti_rekber":
          artiJb(msg, "rekber");
          break;
        case "cara_buat_grup":
          msg.reply(`https://t.me/jubel_telegram/1970`, {
            reply_markup: {
              inline_keyboard: [
                [{ text: "Kembali / cancel", callback_data: "menu" }],
              ],
            },
          });
          break;
        case "cara_posting":
          msg.reply(`https://t.me/dream_store_2/s/3`, {
            reply_markup: {
              inline_keyboard: [
                [{ text: "Kembali / cancel", callback_data: "menu" }],
              ],
            },
          });
          break;
        case "jual_akun":
          sesi.set("action", "jual_akun");
          message_first(msg, "jual_akun");
          break;
        case "beli_akun":
          sesi.set("action", "cari_akun");
          message_first(msg, "cari_akun");
          break;

        case "confirm_post":
          const imageUrl = sesi.get("imageUrl");
          const caption = sesi.get("caption");
          if (imageUrl && caption) {
            msg.replyWithPhoto(
              { url: imageUrl },
              {
                caption: `<b>Status : Pending </b><blockquote>${caption}</>Postingan mu sedang di proses ,harap tunggu 5-20 mennit.`,
                parse_mode: "HTML",
                reply_markup: {
                  inline_keyboard: [
                    [
                      {
                        text: "Minta admin untuk cek",
                        url: `https://t.me/dream_store_2?start=textMin cek post an ${caption}`,
                      },
                    ],
                  ],
                },
              }
            );
          }

          break;
        case "confirm_post_text":
          const capt = sesi.get("caption");
          console.log(`capt ${capt}`);
          break;
        case "arti_rekber":
          msg.reply("arti_rekber");
          break;

        case "menu":
          replyStart(msg);
          break;
        default:
          break;
      }
    } catch (error) {
      msg.reply(error);
    }
  }, 3000);
};

export default callbackQueryFunction;
