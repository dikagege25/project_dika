export const keyboardStart = [
  [
    { text: "✨ Ingin cari akun", callback_data: "cari_akun" },
    { text: "💸 Ingin JUAL akun", callback_data: "jual_akun" },
  ],
  [
    { text: "👥 Cara BUAT grup", callback_data: "cara_buat_grup" },
    { text: "📝 Cara POSTING", url: `https://t.me/dream_store_2/a/3` },
  ],
  [
    { text: "📢 Channel 1", url: "https://t.me/jubel_telegram/1991" },
    { text: "📣 Channel 2", url: "https://t.me/dreamstore_id" },
  ],
  [
    {
      text: "🛡️ Admin REKBER",
      url: `https://t.me/dream_store_2?text=min mau rekber`,
    },
  ],
];
export const keyboardCariAkun = [
  [
    {
      text: "Tap disini untuk copy format",
      copy_text: { text: "Keterangan : \n\n#REKBER_SETEMPAT" },
    },
  ],
  [{ text: "Batal / Cancel", callback_data: "menu" }],
];
export const keyboardJualAkun = [
  [
    {
      text: "copy FORMAT",
      copy_text: {
        text: "Keterangan : \n(isi sesuai spesifikasi akun mu)\n#REKBER_SETEMPAT",
      },
    },
  ],
  [{ text: "Batal / Cancel", callback_data: "menu" }],
];
