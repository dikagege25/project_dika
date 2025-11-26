import { botCekData } from "../bot/botCekData.js";
import { createDataBahan } from "../crud/create.js";
import cloudinary from "../lib/cloudinary.js";
import prisma from "../lib/prisma.js";
import { toPost } from "../msg/toPost.js";
import pushData from "../neww/push.js";
import { botPosting, grupPOST } from "./spamWa.js";

const bot = botCekData;

export default async function botCekLaunch() {
  const response = await prisma.bahan.findMany({
    cacheStrategy: { swr: 0, ttl: 0 },
  });

  // START COMMAND
  bot.start(async (ctx) => {
    await ctx.reply("Silakan pilih item yang ingin anda post", {
      reply_markup: {
        inline_keyboard: response.map((dt) => [
          { text: dt.caption, callback_data: `post${dt.id}` },
        ]),
      },
    });
  });

  // FILTER
  botPosting.command("filter", (msg) => {
    msg.reply("Kirimkan text");
  });

  // COMMAND C
  bot.command("c", async (msg) => {
    const chat = await prisma.chat.count();
    const user = await prisma.user.count();
    const bahan = await prisma.bahan.count();

    msg.reply(
      `Ini adalah data anda : \n\nTotal chat : ${chat}\n\nTotal user :${user}`
    );

    await pushData();
  });

  // ACTION POST
  bot.action(/post/, async (msg) => {
    const id = msg.callbackQuery.data.replace("post", "");

    const response = await prisma.bahan.findUnique({
      where: { id: parseInt(id) },
    });

    if (response) {
      await toPost({ url: response.imageUrl }, response.caption);
      await msg.answerCbQuery("Berhasil mengirim post!");
    } else {
      await msg.answerCbQuery("Data tidak ditemukan!");
    }
  });

  // COMMAND DELETE
  bot.command("del", async (msg) => {
    try {
      const datas = await prisma.bahan.findMany().catch(() => []);
      if (!datas.length) return msg.reply("⚠️ Tidak ada data untuk dihapus.");

      const map = datas.map((dt) => [
        { text: dt.caption || "Tanpa Caption", callback_data: `del${dt.id}` },
      ]);

      await msg.reply(`Pilih postingan yang ingin anda hapus:`, {
        reply_markup: { inline_keyboard: map },
      });
    } catch (error) {
      console.error("Error command /del:", error);
      msg.reply("⚠️ Gagal memuat data.");
    }
  });

  // HANDLER UPLOAD FOTO
  bot.on("photo", async (ctx) => {
    try {
      const photos = ctx.message.photo[ctx.message.photo.length - 1].file_id;
      const caption = ctx.message.caption || "(tidak ada caption)";
      const file = await ctx.telegram.getFileLink(photos);

      const uploadResult = await cloudinary.uploader.upload(file.href, {
        folder: "telegram_uploads",
        use_filename: true,
        unique_filename: false,
      });

      const create = await prisma.bahan.create({
        data: {
          caption: caption,
          imageUrl: uploadResult.secure_url,
        },
      });

      if (create) {
        ctx.reply(`Data berhasil dibuat`);
        await ctx.replyWithPhoto(
          { url: create.imageUrl },
          {
            caption: `<blockquote>Data Berhasil Dibuat</blockquote>\nCaption: ${create.caption}`,
            reply_markup: {
              inline_keyboard: [
                [{ text: "Post sekarang", callback_data: `post${create.id}` }],
              ],
            },
            parse_mode: "HTML",
          }
        );
      }
    } catch (error) {
      console.error("Error on photo upload:", error);
      ctx.reply("⚠️ Gagal mengunggah foto.");
    }
  });

  // TEXT HANDLER
  bot.on("text", async (msg) => {
    if (msg.message.text.startsWith(`+`)) {
      const w = msg.message.text.replace("+", "");
      const response = await prisma.filter.findUnique({ where: { text: w } });

      if (!response) {
        await prisma.filter.create({ data: { text: w } }).then((dt) => {
          msg.reply(`Filter ${dt.text} Berhasil dibuat`);
        });
      }
    }

    try {
      const text = msg.message.text?.trim() || "";
      if (!text) return;

      const cleanText = text.replace(/\s+/g, "").replace(/[^a-zA-Z0-9]/g, "");

      const user = await prisma.user.findUnique({
        where: { number: cleanText },
        cacheStrategy: { ttl: 0 },
        include: { Chat: true },
      });

      if (user) {
        // FIX: chatTexts tidak terdefinisi — isi default
        const chatTexts =
          user.Chat?.map((c) => `• ${c.text}`).join("\n") ||
          "(Tidak ada chat tersimpan)";

        const replyText = `
        <blockquote expandable>
        📋 <b>Data Ditemukan</b>
        👤 <b>Nomor:</b> ${user.number}
        💬 <b>Total Chat:</b> ${user._count.Chat}
        ────────────────────
        ${chatTexts}
        </blockquote>
        `;

        await msg.reply(replyText.trim(), { parse_mode: "HTML" });
      } else {
        await msg.reply(`❌ Data <b>${cleanText}</b> tidak ditemukan.`, {
          parse_mode: "HTML",
        });
      }
    } catch (error) {
      console.error("Error handle text:", error);
      await msg.reply("⚠️ Terjadi kesalahan saat mencari data.");
    }
  });

  // ACTION DELETE
  bot.action(/del/, async (msg) => {
    try {
      await msg.reply("Memproses . . .").catch(() => {});
      const calb = msg.callbackQuery?.data;
      if (!calb) return msg.answerCbQuery("⚠️ Callback tidak valid.");

      const repl = calb.replace("del", "");
      const response = await prisma.bahan.delete({
        where: { id: parseInt(repl) },
      });

      if (response) {
        await msg.answerCbQuery(`Data berhasil dihapus ✅`, {
          show_alert: true,
        });
      } else {
        await msg.answerCbQuery("⚠️ Data tidak ditemukan.");
      }
    } catch (error) {
      console.error("Error action /del:", error);
      msg.reply("⚠️ Gagal menghapus data.");
    }
  });

  bot.launch();
}
