import { bot } from "../bot/botUtama.js";

export function callbackPosting() {
  bot.action("posting", (msg) => {
    msg.reply(`Pilih posisi anda sekarang ingin melakukan apa `, {
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "Jual akun", callback_data: "jual_akun" },
            { text: "Cari Akun", callback_data: "cari_akun" },
          ],
          [{ text: "Cancel/Batal", callback_data: "batal" }],
        ],
      },
    });
  });
}
