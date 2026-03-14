import mineflayer from "mineflayer";
import http from "http";

// --- Servidor HTTP keep-alive ---
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Bot de Minecraft activo\n");
});

const HTTP_PORT = process.env.PORT || 8000;
server.listen(HTTP_PORT, () => {
  console.log(`Servidor HTTP activo en el puerto ${HTTP_PORT}`);
});

// --- Configuración del bot ---
const HOST = "JavaBedrockVideos.aternos.me";
const PORT = 42872;
const USERNAME = "BotSalta";

function createBot() {
  console.log(`Conectando a ${HOST}:${PORT} ...`);

  const bot = mineflayer.createBot({
    host: HOST,
    port: PORT,
    username: USERNAME,
    version: false,
    auth: "offline",
  });

  bot.on("spawn", () => {
    console.log("Bot conectado y listo.");

    const jumpInterval = setInterval(() => {
      if (bot.entity) {
        bot.setControlState("jump", true);
        setTimeout(() => bot.setControlState("jump", false), 200);
        console.log("Saltando...");
      }
    }, 3000);

    bot.once("end", () => clearInterval(jumpInterval));
  });

  bot.on("kicked", (reason) => console.log("Bot expulsado:", reason));
  bot.on("error", (err) => console.error("Error:", err.message));

  bot.on("end", (reason) => {
    console.log("Desconectado. Razón:", reason);
    console.log("Reconectando en 5 segundos...");
    setTimeout(createBot, 5000);
  });
}

createBot();
