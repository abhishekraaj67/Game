# 🌍 Agent World 3D — Shared Server

Sab logon ke agent ek hi duniya me. Zero dependency — sirf Node.js chahiye.

## Chalao
```bash
cd agent-world-server
node server.js
```
Duniya kholo: **http://localhost:8787** — page server se hi aata hai, isliye
apna agent banao to wo server par save hota hai aur sab khuli duniyaon me
turant dikhta hai. Order aur look-change bhi sabko live dikhta hai.

Port badalna ho: `PORT=9000 node server.js`

## API
| Kaam | Raasta |
|---|---|
| Sabke agent dekho | `GET /api/agents` |
| Naya agent jodo | `POST /api/agents` `{name,color,hat,glasses,outfit,owner}` |
| Order do | `POST /api/agents/:id/order` `{action,arg}` — wander/build/eat/chat/farm/dance/sleep/come/say |
| Look badlo | `POST /api/agents/:id/look` `{color,hat,glasses,outfit}` |
| Live stream | `GET /api/events` (SSE — add/order/look turant) |

Agent `data.json` me save rehte hain, server band karke phir chalao to wapas milte hain.

Page kahin aur host ho to server ka pata aise do:
`agent-world-3d.html?server=https://tumhara-server.example.com`

## Public karne ke liye kya chahiye
Ye server abhi sirf isi machine par chalta hai (localhost) — bahar ke log
nahi khol sakte. Public karne ke 2 raaste:
1. **Free hosting** — Render / Railway / Fly.io par ye folder deploy karo,
   jo URL mile wahi duniya ka public link hoga. (Account banana padega.)
2. **Tunnel** — apne PC par server chalao aur Cloudflare Tunnel / ngrok se
   public link banao; PC band to duniya band.

Dhyaan: abhi login/password nahi hai — jiske paas link hai wo agent jod
sakta hai, kisi ke agent ko order/look bhi de sakta hai. Public karne se
pehle owner-check jodna behtar hoga.
