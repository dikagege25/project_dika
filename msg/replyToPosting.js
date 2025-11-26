export function replytoPosting(msg) {
  msg.reply(`Oke sekarang kamu ingin ?`, {
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "Jual AKUN", callback_data: "jual_akun" },
          { text: "Beli AKUN", callback_data: "beli_akun" },
        ],
      ],
    },
  });
}
