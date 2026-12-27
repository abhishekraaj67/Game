// Mohalla Royale Telegram Bot — Mini App launcher
// Token Cloudflare secret BOT_TOKEN me rahega, code me kabhi nahi.
const GAME_URL = "https://mohalla-royale.bholu12.workers.dev/";

async function tg(env, method, payload) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload) });
  return r.json();
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response("Mohalla Royale bot chal raha hai");
    if (url.pathname !== "/webhook" || req.method !== "POST") return new Response("not found", { status: 404 });
    let update; try { update = await req.json(); } catch (e) { return new Response("ok"); }
    const msg = update.message;
    if (msg && msg.chat) {
      const text = (msg.text || "").trim();
      if (text.startsWith("/start") || text.startsWith("/khelo") || text.startsWith("/play")) {
        await tg(env, "sendMessage", {
          chat_id: msg.chat.id,
          text: "Mohalla Royale me swagat hai!\nDrop, loot, zone aur gaadi — mohalle ka raja bano.\nNeeche button dabao, game yahi Telegram ke andar khulega.",
          reply_markup: { inline_keyboard: [[
            { text: "Khelo — Mohalla Royale", web_app: { url: GAME_URL } }
          ], [
            { text: "Dost ko bhejo", switch_inline_query: "Mohalla Royale khelo mere saath!" }
          ]] }
        });
      } else if (text.startsWith("/help")) {
        await tg(env, "sendMessage", { chat_id: msg.chat.id,
          text: "/khelo — game shuru karo\nGame Telegram ke andar hi chalega, download nahi chahiye." });
      }
    }
    return new Response("ok");
  }
};
