import { bot } from "../bot/botUtama.js";
import { sesi } from "../lib/sesi.js";
import replyforCari from "../msg/replyCari.js";
export function callbackCari_akun() {
  bot.action("cari_akun", (msg) => {
    sesi.set("sesi", "cari_akun");
    console.log(sesi);
    replyforCari(msg);
  });
}
