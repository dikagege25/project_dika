import { artiJb } from "../callback/arti_reff.js";
import { keyboardStart } from "../keyboard/keyboardStart.js";
const replyStart = async (ctx, count) => {
  if (ctx.message.text === "/start cara_rekber") {
    artiJb(ctx, "rekber");
  } else {
    await ctx.reply(
      `<b>Information user </>:\n<blockquote>id : ${ctx.from.id}\nName : ${ctx.from.first_name}\n Postingan : ${count}</blockquote>Tap /posting untuk Posting baru.`,
      {
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: keyboardStart,
          resize_keyboard: true,
          is_persistent: true,
        },
      }
    );
  }
};
export default replyStart;
