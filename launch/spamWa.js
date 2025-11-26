import qrcode from "qrcode-terminal";
import { Telegraf } from "telegraf";
import repl from "repl";

export const grupPOST = -1003088650853;
export const botPostingToken = "8305018846:AAGLVgOsc3SwcPpbXfJB1QiiKBGfIP2HXvQ";

export const botPosting = new Telegraf(botPostingToken);

import { clientWa } from "../client/wa.js";
import prisma from "../lib/prisma.js";
import filter from "../lib/filter.js";
import { bot, toPost } from "../msg/toPost.js";

const client = clientWa;

export default function spamWhatsapp() {
  client.initialize();

  // ===================================
  // HANDLE PESAN WHATSAPP
  // ===================================
  client.on("message", async (msg) => {
    if (msg.body && msg.body.length > 5) {
      const response = await prisma.filter.findUnique({
        where: { text: msg.body },
      });
      if (!response) {
        if (msg.hasMedia) {
          console.log("Media\n" + msg.body + "\nTerdeteksi");
          try {
            const media = await msg.downloadMedia();
            if (media) {
              const buffer = Buffer.from(media.data, "base64");
              await toPost({ source: buffer }, msg.body);
            }
          } catch (error) {
            console.log(error);
          }
        }
      } else {
      }
    }
  });

  // ===================================
  // QR CODE LOGIN
  // ===================================
  client.on("qr", (qr) => {
    console.log("Scan QR berikut untuk login WhatsApp:");
    qrcode.generate(qr, { small: true });
  });

  client.on("authenticated", (session) => {
    console.log("WA Authenticated:", JSON.stringify(session));
  });

  // ===================================
  // REPL DEBUGGING
  // ===================================
  client.on("ready", () => {
    console.log("WhatsApp client ready!");

    const shell = repl.start("wwebjs> ");
    shell.context.client = client;

    shell.on("exit", async () => {
      await client.destroy();
      console.log("Client destroyed.");
    });
  });
}
