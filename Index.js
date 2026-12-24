const TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN;

if (!TOKEN) {
  throw new Error("Bot tokeni topilmadi!");
}

const API = `https://api.telegram.org/bot${TOKEN}`;

async function sendMessage(chatId, text, keyboard) {
  await fetch(`${API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: keyboard
    })
  });
}

async function main() {
  let offset = 0;
  console.log("Usmon Gullar boti ishga tushdi!");

  while (true) {
    try {
      const response = await fetch(
        `${API}/getUpdates?offset=${offset}&timeout=30`
      );
      const data = await response.json();

      if (!data.ok) continue;

      for (const update of data.result) {
        offset = update.update_id + 1;

        if (!update.message) continue;

        const chatId = update.message.chat.id;
        const text = update.message.text || "";

        if (text === "/start") {
          await sendMessage(
            chatId,
            "🌸 Assalomu alaykum! Usmon Gullar do‘koniga xush kelibsiz!",
            {
              keyboard: [
                [{ text: "🌹 Gullar katalogi" }],
                [{ text: "🛒 Buyurtma berish" }]
              ],
              resize_keyboard: true
            }
          );
        } else if (text.includes("Gullar katalogi")) {
          await sendMessage(
            chatId,
            "🌹 Hozircha katalog tayyorlanmoqda. Tez orada gullar qo‘shamiz!"
          );
        } else if (text.includes("Buyurtma")) {
          await sendMessage(
            chatId,
            "🛒 Buyurtmalar qabul qilish tez orada qo‘shiladi!"
          );
        }
      }
    } catch (error) {
      console.log("Xatolik:", error.message);
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }
}

main();
