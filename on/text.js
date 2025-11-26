import { bot } from "../bot/botUtama.js";
import { sesi } from "../lib/sesi.js";

export function onText() {
  bot.on("text", (msg) => {
    const text = msg.message.text;
    const response = sesi.get("sesi");
    try {
      if (text.includes(`#REKBER_SETEMPAT`)) {
        msg.reply(`Data sedang di proses . . `).then((ms) =>
          setTimeout(() => {
            msg.deleteMessage(ms.message_id);
            if (response === "cari_akun") {
              const text = msg.message.text.replace("#REKBER_SETEMPAT", "");
              setTimeout(() => {
                msg.reply(
                  `<blockquote>${text}\n#REKBER_SETEMPAT</>apakah semua benar ?`,
                  {
                    parse_mode: "HTML",
                    reply_markup: {
                      inline_keyboard: [
                        [
                          {
                            text: "POST",
                            callback_data: `confirm_post`,
                          },
                        ],
                      ],
                    },
                  }
                );
              }, 3000);
            } else if (response === "jual_akun") {
              msg.reply(
                `<blockquote>${msg.message.text}</>Sekarang upload maximal 1`,
                { parse_mode: "HTML" }
              );
            }
          }, 3000)
        );
      } else {
        msg.reply(`Wajib sertakan text #REKBER_SETEMPAT`);
      }
    } catch (error) {}
  });
}
