// Agent World 3D — Cloudflare Worker (public shared duniya)
// Page GitHub se aata hai, agent Cloudflare KV me save hote hain.
// API wahi hai jo server.js ki hai:
//   GET  /api/agents · POST /api/agents
//   POST /api/agents/:id/order · POST /api/agents/:id/look
//   GET  /api/events (SSE live stream)
const PAGE_URL =
  "https://raw.githubusercontent.com/abhishekraaj67/Game/main/agent-world/public/index.html";
const THREE_URL =
  "https://raw.githubusercontent.com/abhishekraaj67/Game/main/agent-world/public/assets/three.min.js";

const HATS = ["none", "cap", "party", "crown", "pagdi", "helmet"];
const GLASSES = ["none", "round", "dark"];
const OUTFITS = ["hoodie", "suit", "kurta", "hero", "worker"];
const ORDERS = ["wander", "build", "eat", "chat", "farm", "dance", "sleep", "come", "say"];
const pick = (v, list, dflt) => (list.includes(v) ? v : dflt);
const cleanName = (n) => String(n || "Mera Agent").trim().slice(0, 18) || "Mera Agent";
const cleanColor = (c) => (/^#[0-9a-fA-F]{6}$/.test(c || "") ? c : "#7b2ff7");

function json(obj, code = 200) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Cache-Control": "no-store",
    },
  });
}

async function loadDb(env) {
  const raw = await env.AGENT_WORLD.get("db");
  if (raw) {
    try {
      const db = JSON.parse(raw);
      if (Array.isArray(db.agents)) return db;
    } catch (e) {}
  }
  return { agents: [], seq: 0, version: 0, events: [] };
}
async function saveDb(env, db, evt) {
  db.version = (db.version || 0) + 1;
  if (evt) {
    evt.v = db.version;
    db.events = [...(db.events || []), evt].slice(-50);
  }
  await env.AGENT_WORLD.put("db", JSON.stringify(db));
}

async function serveRemote(url, type) {
  const r = await fetch(url, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!r.ok) return new Response("page nahi mila (" + r.status + ")", { status: 502 });
  return new Response(r.body, {
    headers: { "Content-Type": type, "Cache-Control": "public, max-age=300" },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (request.method === "OPTIONS") return json({ ok: true });

    if (request.method === "GET" && (p === "/" || p === "/index.html"))
      return serveRemote(PAGE_URL, "text/html; charset=utf-8");
    if (request.method === "GET" && p === "/assets/three.min.js")
      return serveRemote(THREE_URL, "text/javascript; charset=utf-8");

    if (p === "/api/agents" && request.method === "GET") {
      const db = await loadDb(env);
      return json({ ok: true, agents: db.agents });
    }

    if (p === "/api/agents" && request.method === "POST") {
      const b = await request.json().catch(() => ({}));
      const db = await loadDb(env);
      let name = cleanName(b.name);
      const base = name;
      let n = 2;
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
      db.agents.push(agent);
      await saveDb(env, db, { type: "add", agent, from: b.clientId || null });
      return json({ ok: true, agent }, 201);
    }

    const m = p.match(/^\/api\/agents\/([\w-]+)\/(order|look)$/);
    if (m && request.method === "POST") {
      const db = await loadDb(env);
      const agent = db.agents.find(
        (a) => a.id === m[1] || a.name === decodeURIComponent(m[1])
      );
      if (!agent) return json({ ok: false, error: "agent nahi mila" }, 404);
      const b = await request.json().catch(() => ({}));
      if (m[2] === "order") {
        if (!ORDERS.includes(b.action))
          return json({ ok: false, error: "order samajh nahi aaya", orders: ORDERS }, 400);
        agent.lastOrder = {
          action: b.action,
          arg: String(b.arg || "").slice(0, 60),
          at: new Date().toISOString(),
        };
        await saveDb(env, db, {
          type: "order",
          agentId: agent.id,
          name: agent.name,
          action: b.action,
          arg: agent.lastOrder.arg,
          from: b.clientId || null,
        });
        return json({ ok: true, agent: agent.name, order: b.action });
      }
      if (b.color) agent.color = cleanColor(b.color);
      if (b.hat) agent.hat = pick(b.hat, HATS, agent.hat);
      if (b.glasses) agent.glasses = pick(b.glasses, GLASSES, agent.glasses);
      if (b.outfit) agent.outfit = pick(b.outfit, OUTFITS, agent.outfit);
      await saveDb(env, db, { type: "look", agent, from: b.clientId || null });
      return json({ ok: true, agent });
    }

    if (p === "/api/events" && request.method === "GET") {
      const db0 = await loadDb(env);
      let seen = db0.version || 0;
      const enc = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const send = (obj) =>
            controller.enqueue(enc.encode("data: " + JSON.stringify(obj) + "\n\n"));
          send({ type: "hello", agents: db0.agents.length });
          const t0 = Date.now();
          while (Date.now() - t0 < 45000) {
            await new Promise((r) => setTimeout(r, 2500));
            try {
              const db = await loadDb(env);
              for (const e of db.events || []) {
                if (e.v > seen) send(e);
              }
              if ((db.version || 0) > seen) seen = db.version;
              controller.enqueue(enc.encode(": ping\n\n"));
            } catch (e) {
              break;
            }
          }
          try { controller.close(); } catch (e) {}
        },
      });
      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    return json({ ok: false, error: "raasta nahi mila: " + p }, 404);
  },
};
