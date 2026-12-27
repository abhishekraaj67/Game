// Agent World 3D — Shared Server (zero dependency, sirf Node chahiye)
// Chalao:  node server.js        (PORT badalna ho to: PORT=9000 node server.js)
// Duniya:  http://localhost:8787
// API:
//   GET  /api/agents                 -> sabke agent ki list
//   POST /api/agents                 -> naya agent {name,color,hat,glasses,outfit,owner}
//   POST /api/agents/:id/order       -> order {action,arg}  (wander/build/eat/chat/farm/dance/sleep/come/say)
//   POST /api/agents/:id/look        -> look badlo {color,hat,glasses,outfit}
//   GET  /api/events                 -> live stream (SSE): add/order/look sabko turant
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8787;
const DATA = path.join(__dirname, "data.json");
const PAGE = path.join(__dirname, "public", "index.html");

let db = { agents: [], seq: 0 };
try { db = JSON.parse(fs.readFileSync(DATA, "utf8")); } catch (e) {}
function save() { fs.writeFileSync(DATA, JSON.stringify(db, null, 1)); }

const clients = new Set(); // SSE connections
function broadcast(evt) {
  const line = "data: " + JSON.stringify(evt) + "\n\n";
  clients.forEach((res) => { try { res.write(line); } catch (e) {} });
}

const HATS = ["none", "cap", "party", "crown", "pagdi", "helmet"];
const GLASSES = ["none", "round", "dark"];
const OUTFITS = ["hoodie", "suit", "kurta", "hero", "worker"];
const ORDERS = ["wander", "build", "eat", "chat", "farm", "dance", "sleep", "come", "say"];
const pick = (v, list, dflt) => (list.includes(v) ? v : dflt);
const cleanName = (n) => String(n || "Mera Agent").trim().slice(0, 18) || "Mera Agent";
const cleanColor = (c) => (/^#[0-9a-fA-F]{6}$/.test(c || "") ? c : "#7b2ff7");

function send(res, code, obj) {
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(JSON.stringify(obj));
}
function body(req) {
  return new Promise((resolve) => {
    let s = "";
    req.on("data", (d) => { s += d; if (s.length > 20000) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(s || "{}")); } catch (e) { resolve({}); } });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;
  if (req.method === "OPTIONS") return send(res, 200, { ok: true });

  // Duniya wala page + uski files (public/ ke andar)
  if (req.method === "GET" && !p.startsWith("/api/")) {
    const rel = p === "/" ? "index.html" : p.slice(1);
    const file = path.join(__dirname, "public", rel);
    if (!file.startsWith(path.join(__dirname, "public"))) {
      res.writeHead(403); return res.end("mana hai");
    }
    const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg" };
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end("nahi mila: " + p); }
      res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
      res.end(buf);
    });
    return;
  }

  // Live stream — naya agent/order/look sab khuli duniyaon ko turant
  if (p === "/api/events" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    res.write("data: " + JSON.stringify({ type: "hello", agents: db.agents.length }) + "\n\n");
    clients.add(res);
    const ping = setInterval(() => { try { res.write(": ping\n\n"); } catch (e) {} }, 25000);
    req.on("close", () => { clients.delete(res); clearInterval(ping); });
    return;
  }

  if (p === "/api/agents" && req.method === "GET")
    return send(res, 200, { ok: true, agents: db.agents });

  if (p === "/api/agents" && req.method === "POST") {
    const b = await body(req);
    let name = cleanName(b.name);
    const base = name; let n = 2;
    while (db.agents.some((a) => a.name.toLowerCase() === name.toLowerCase()))
      name = base + " " + n++;
    const agent = {
      id: "ag" + ++db.seq,
      name,
      color: cleanColor(b.color),
      hat: pick(b.hat, HATS, "cap"),
      glasses: pick(b.glasses, GLASSES, "none"),
      outfit: pick(b.outfit, OUTFITS, "hoodie"),
      owner: cleanName(b.owner || "guest"),
      lastOrder: null,
      createdAt: new Date().toISOString(),
    };
    db.agents.push(agent); save();
    broadcast({ type: "add", agent, from: b.clientId || null });
    return send(res, 201, { ok: true, agent });
  }

  const m = p.match(/^\/api\/agents\/([\w-]+)\/(order|look)$/);
  if (m && req.method === "POST") {
    const agent = db.agents.find((a) => a.id === m[1] || a.name === decodeURIComponent(m[1]));
    if (!agent) return send(res, 404, { ok: false, error: "agent nahi mila" });
    const b = await body(req);
    if (m[2] === "order") {
      if (!ORDERS.includes(b.action))
        return send(res, 400, { ok: false, error: "order samajh nahi aaya", orders: ORDERS });
      agent.lastOrder = { action: b.action, arg: String(b.arg || "").slice(0, 60), at: new Date().toISOString() };
      save();
      broadcast({ type: "order", agentId: agent.id, name: agent.name, action: b.action, arg: agent.lastOrder.arg, from: b.clientId || null });
      return send(res, 200, { ok: true, agent: agent.name, order: b.action });
    }
    // look
    if (b.color) agent.color = cleanColor(b.color);
    if (b.hat) agent.hat = pick(b.hat, HATS, agent.hat);
    if (b.glasses) agent.glasses = pick(b.glasses, GLASSES, agent.glasses);
    if (b.outfit) agent.outfit = pick(b.outfit, OUTFITS, agent.outfit);
    save();
    broadcast({ type: "look", agent, from: b.clientId || null });
    return send(res, 200, { ok: true, agent });
  }

  send(res, 404, { ok: false, error: "raasta nahi mila: " + p });
});

server.listen(PORT, () => {
  console.log("🌍 Agent World server chal gaya: http://localhost:" + PORT);
  console.log("   API: GET/POST /api/agents · POST /api/agents/:id/order|look · GET /api/events");
  console.log("   Save hue agent:", db.agents.length);
});
