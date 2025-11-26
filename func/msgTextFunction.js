import prisma from "../lib/prisma.js";
import { sesi } from "../lib/sesi.js";
import { replytoPosting } from "../msg/replyToPosting.js";
export function msgtextFunction(msg) {
  const response = sesi.get("action");
  console.log(response);
  if (msg.text === "/posting") {
    replytoPosting(msg);
  }
  try {
    if (msg.message.text.includes(`#REKBER_SETEMPAT`)) {
      sesi.set("caption", msg.message.text);
      msg
        .reply("Data sedang di muat . . . ", {
          reply_to_message_id: msg.message_id,
        })
        .then((d) => {
          setTimeout(async () => {
            msg.deleteMessage(d.message_id).then(async () => {
              if (response === "jual_akun") {
                msg.reply(
                  `Ilustrasi caption :<blockquote>${msg.message.text}</>Sekarang kirim maximal 1 foto akun .`,
                  {
                    parse_mode: "HTML",
                    reply_markup: { inline_keyboard: [[]] },
                  }
                );
              } else if (response === "cari_akun") {
                sesi.set("caption", msg.message.text);

                msg.reply(
                  `Ilustrasi Postingan :<blockquote>${msg.message.text}</>Apakah anda setuju ? .`,
                  {
                    parse_mode: "HTML",
                    reply_markup: {
                      inline_keyboard: [
                        [
                          {
                            text: "Setuju ✅",
                            callback_data: `confirn_post_text`,
                          },
                          { text: "Batalkan X", callback_data: "menu" },
                        ],
                      ],
                    },
                  }
                );
              }
            });
          }, 3000);
        })
        .catch((err) => console.log(err));
    }
  } catch (error) {
    msg.reply(error);
  }
}
