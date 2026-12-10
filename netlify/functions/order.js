
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const { name, contact, items, comment } =
      JSON.parse(event.body || "{}");

    if (!name || !contact || !items) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Заполни все данные" })
      };
    }

    const message =
      "🦞 НОВЫЙ ЗАКАЗ RAK STORE\n\n" +
      "👤 Имя: " + name + "\n" +
      "📞 Контакт: " + contact + "\n" +
      "🛒 Товары: " + items + "\n" +
      "💬 Комментарий: " + (comment || "Нет");

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      throw new Error("Telegram send failed");
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ success: true })
    };

  } catch (error) {
    console.error("Order error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Ошибка отправки заказа" })
    };
  }
};
