import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;
export function client(clientId, dataPath) {
  const client = new Client({
    authStrategy: new LocalAuth({ clientId, dataPath }),
    puppeteer: { args: [`--no-sandbox`] },
  });
  return client;
}
