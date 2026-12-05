// Cloudflare Worker: API endpoints for future Telegram integration.
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID as Worker secrets before enabling delivery.
// Until both secrets exist, the API returns 503 and the frontend displays an honest status.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", ...cors }
});
async function sendTelegram(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return { ok: false, status: 503, error: "Telegram integration is not configured" };
  }
  const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) return { ok: false, status: 502, error: "Telegram delivery failed" };
  return { ok: true };
}
function safe(value, max = 1000) {
  return String(value ?? "").trim().slice(0, max);
}
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
    const url = new URL(request.url);
    if (url.pathname !== "/api/lead" && url.pathname !== "/api/quiz") return json({ error: "Not found" }, 404);
    let data;
    try { data = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }

    let message = "";
    if (url.pathname === "/api/lead") {
      const name = safe(data.name, 80), contact = safe(data.contact, 120), topic = safe(data.topic, 80), note = safe(data.message, 1000);
      if (name.length < 2 || !contact || !topic) return json({ error: "Заполни обязательные поля." }, 400);
      message = `📩 Новая заявка — КодСтарт\\nИмя: ${name}\\nКонтакт: ${contact}\\nТема: ${topic}\\nСообщение: ${note || "—"}`;
    } else {
      const answers = Array.isArray(data.answers) ? data.answers.slice(0, 5) : [];
      if (answers.length !== 5) return json({ error: "Некорректный результат теста." }, 400);
      const answerText = answers.map((item, i) => `${i + 1}. ${safe(item.question, 150)}\\n   ${safe(item.answer, 150)}`).join("\\n");
      message = `🧩 Результат теста — КодСтарт\\n${answerText}\\nИтоговый уровень: ${safe(data.level, 50)}\\nРекомендация: ${safe(data.recommendation, 150)}`;
    }
    const sent = await sendTelegram(env, message);
    if (!sent.ok) return json({ error: sent.error }, sent.status);
    return json({ ok: true });
  }
};