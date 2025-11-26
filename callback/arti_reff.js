import { bot } from "../bot/botUtama.js";

export function artiJb(msg, type) {
  switch (type) {
    case "reff":
      msg.reply(
        `<blockquote>✅ Arti <b>Reff / Refful</b>
            
<i>Refful = <b>GARANSI</b>.</i>
            
> <b>Artinya</b> : Penjual memberikan garansi terhadap akun yang di jual.\n
> <b>Tujuan</b> ? -> Agar pembeli mendapatkan jaminan untuk akun yang akan dia beli.\n
> <b>Apa yang terjadi apa bila penjual kabur ketika akun bermasalah ?</b>
  - identitas penjual akan kami blacklist.
  - pembeli di berikan akses ke identitas penjual .
            \n
Contoh umum:
si A menjual akun 350 k refful \n =  budi menjual akun mengunakan jaminan.</blockquote>`,
        {
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "Kembali ke menu", callback_data: "batal" }],
            ],
          },
        }
      );
      break;

    case "rekber":
      msg.reply(
        `<blockquote>✅ Arti <b>Rekber / Rekening bersama</b>
            
<i>Rekber = <b>JASA PENENGAH</b>.</i>
            
-> <b>Artinya</b> : Transakasi yang menggunakan jasa penengah / pihak ketiga.\n
-> <b>Tujuan</b> ? -> Agar kedua pihak tidak mengalami penipuan dari pihak SELLER/BUYYER itu sendiri..\n
-> <b>Apa yang terjadi apa bila buyer / seller menolak untuk rekber ??</b>\n\n
-> Itu artinya pihak yang tidak ,au di ajak rekber mempunyai indikasi PENIPUAN</blockquote>` +
          `\n<blockquote expandable><b>Bagaimana cara kerja rekber ? 
Pelajari disini &lt; </b> 
\n > STEP-STEP REKBER 
=======================
1. Penjual mengisi formulir sesuai dengan apa yang sudah di sepakati oleh pembeli & penjual nya sendiri.

2. Jika sudah nanti admin akan mengirimkan payment / rekening,tujuan nya agar pembeli bisa melakukan transfer kepada admin.

3. Pembeli melakukan transfer kepada admin rekber.

NOTE : 
JIKA ADMIN BELUM BILANG DANA MASUK PENJUAL JANGAN KIRIM DATA APAPUN KE PEMBELI DENGAN APAPUN ALASAN NYA ITU

4. Jika admin sudah berkata dana sudah masuk berikutnya penjual di persilahkan untuk memberikan data akun yang mau dijual & ce (change email) ke email pembeli.

5. Pembeli mengaman kan data akun yang sudah di berikan oleh penjual ,segala bentuk pengamanan luar tanggung jawab kami maka sebab itu pembeli sebelum membeli akun kami saran kan untul belajar dalam pengamanan akun agar tidak terjadi hal hal yang tidak di inginkan.

6. Jika pembeli sudah mengaman kan akun pembeli wajib konfirmasi ke grup dan katakan DONE / TIDAK.

7. 
- Jika transaksi reff maka penjual wajib mengirimkan identitas diri ,tujuan nya untuk menjamin bahwasanya akun yang dijual tidak akan penjual hackback / ambil balik,
dan kirim ident nya ke ADMIN bukan pembeli.

- Jika transaksi NOREFF maka langsung lanjut step ke 8

8. Jika pembeli sudah berkata DONE maka kami akan mencairkan uang transaksi kepada penjual.

====================</blockquote>`,
        {
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "Kembali ke menu", callback_data: "menu" }],
            ],
          },
        }
      );
      break;

    default:
      break;
  }
}
