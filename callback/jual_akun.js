import { keyboardJualAkun } from "..//keyboard/keyboard.js";
import { keyboardCariAkun } from "../keyboard/keyboardCari.js";
import { sesi } from "../lib/sesi.js";

export function message_first(msg, type) {
  if (type === "jual_akun") {
    sesi.set("action", "jual_akun");
    msg.reply(
      `<blockquote >🪶 Langkah Selanjutnya
      Salin formulir dan kemudian paste lalu isi sesuai spek akun mu.</><b>Contoh </>:<blockquote>Keterangan : Monsep,allkos. harga 1JT\n#REKBER_SETEMPAT</>Salin format dengan tap tombol 👇`,
      {
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: " Copy FORMAT ",
                copy_text: {
                  text: "Keterangan : (Isi sesuai spek yang ingin anda cari)\n#REKBER_SETEMPAT",
                },
              },
            ],
          ],
        },
      }
    );
  } else if (type === "cari_akun") {
    msg.reply(
      `<blockquote >🪶 Langkah Selanjutnya
      Salin formulir dan kemudian paste lalu isi sesuai keinginan mu.</><b>Contoh </>:<blockquote>Keterangan : \nCari akun spek jungler harga  1jt an\n#REKBER_SETEMPAT</>Salin format dengan tap tombol 👇`,
      {
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: " Copy FORMAT ",
                copy_text: {
                  text: "Keterangan : (Isi sesuai spek akun yang ingin anda jual.)\n#REKBER_SETEMPAT",
                },
              },
            ],
          ],
        },
      }
    );
  }
}
