import { keyboardCariAkun } from "../keyboard/keyboardCari.js";

export default function replyforCari(msg) {
  msg.reply(
    `<blockquote >🪶 Langkah Selanjutnya
    Silakan salin formulir dan kemudian paste lalu isi sesuai keinginan mu.</>
    <blockquote >Contoh:
    Keterangan : Cari akun ML skin 300+ WR 70% budget 1jt an
    #REKBER_SETEMPAT</>
    Salin format dengan tap tombol 👇`,
    {
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: keyboardCariAkun },
    }
  );
}
