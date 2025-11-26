import { Telegraf } from "telegraf";
import callbackQueryFunction from "../func/callbackQueryFunction.js";
import { start } from "../on/start.js";
import { msgtextFunction } from "../func/msgTextFunction.js";
import { sesi } from "../lib/sesi.js";
import cloudinary from "../lib/cloudinary.js";

export const bot = new Telegraf(
  "8305018846:AAGLVgOsc3SwcPpbXfJB1QiiKBGfIP2HXvQ"
);
export const grupNotif = -1003024931783;
export const botUtama = bot;
export default function PROJECTTELEGRAM() {
  start();

  bot.use(async (msg, next) => {
    try {
      await bot.telegram.sendMessage(
        grupNotif,
        `Proses ${msg.updateType} from ${msg.from.first_name}`,
        { disable_notification: true }
      );

      if (msg.callbackQuery) {
        await msg.deleteMessage();
        return callbackQueryFunction(msg);
      } else if (msg.message.text) {
        msgtextFunction(msg);
        console.log(msg.message.text);
      }
    } catch (error) {
      console.log(error);
    }
    next();
  });
  bot.on("photo", async (msg) => {
    const caption = sesi.get("caption");
    if (!caption) {
      msg.reply("terjadi kesalahan coba untuk /start ulang..");
    } else {
      try {
        const fileId = msg.message.photo.pop().file_id;
        const fileUrl = await bot.telegram.getFileLink(fileId);
        const response = await cloudinary.uploader.upload(fileUrl.href, {
          access_mode: "public",
        });
        sesi.set("imageUrl", response.secure_url);

        // sesi.set(, fileUrl.href);

        msg.replyWithPhoto(
          { url: response.secure_url },
          {
            caption: `Pratinjau postingan : <blockquote>${caption}</>apakah anda setuju ?`,
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [
                [
                  { text: "Setuju", callback_data: `confirm_post` },
                  { text: "Batal", callback_data: "menu" },
                ],
              ],
            },
          }
        );
      } catch (error) {
        console.log(error);
      }
    }
  });
  bot.launch();
  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));
}
