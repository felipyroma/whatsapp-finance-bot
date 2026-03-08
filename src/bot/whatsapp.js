const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const parseMessage = require("../parsers/messageParser");
const transactionService = require("../service/transactionService");

function startWhatsAppBot() {
  const client = new Client({
    authStrategy: new LocalAuth()
  });

  client.on("qr", (qr) => {
    qrcode.generate(qr, { small: true });
    console.log("Escaneie o QR Code");
  });

  client.on("ready", () => {
    console.log("Bot conectado!");
  });

  client.on("message", async (msg) => {
    const parsed = parseMessage(msg.body);

    if (!parsed) return;

    await transactionService.register(parsed);

    if (parsed.type === "expense") {
      msg.reply(`✅ Gasto registrado\nR$${parsed.amount} - ${parsed.description}`);
    }

    if (parsed.type === "income") {
      msg.reply(`💰 Entrada registrada\nR$${parsed.amount} - ${parsed.description}`);
    }
  });

  client.initialize();
}

module.exports = startWhatsAppBot;