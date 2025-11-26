import pkg from "../neww/index.js";

const { Client, LocalAuth } = pkg;

const clientWa = new Client({
  puppeteer: { args: ["--no-sandbox"] },
  authStrategy: new LocalAuth({
    clientId: 1,
    dataPath: "./s",
  }),
});

console.log("Initializing...");
export { clientWa };
