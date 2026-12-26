# Mohalla Royale — Drop, Loot, Zone, Gaadi

Free Fire + GTA combo browser game. Naam research karke final hua (26 Dec 2026):
Brainrot aur Samosa Shark naam Abhishek ne hataye, City Royale pehle se bhara tha,
Mohalla Royale khaali mila. Live: https://mohalla-royale.bholu12.workers.dev/

Browser me chalne wala 3D open-world racing game. Download nahi, seedha link kholo aur khelo.
Phone par **landscape** mode me best chalta hai.

## Khel kya hai

- **Open World (`public/index.html`)** — GTA style free roam mohalla.
  Samosa Shark auto lekar delivery mission karo, sikke uthao, traffic aur logo ko thoka to
  wanted star badhega aur police peeche padegi. Minimap, nitro aur horn bhi hai.
- **Racing (`public/racing.html`)** — seedhi sadak par endless traffic race.
  Overtake, near miss bonus, samosa shield aur mirchi nitro.

## Tech

- Three.js (WebGL) — browser ke andar 3D, koi build step nahi
- Ek HTML file per game, sound bhi code se banta hai (koi audio file nahi)
- Mobile-first controls: GAS / BRAKE / steering / nitro buttons, keyboard par WASD + space
- Character original hai (Samosa Shark) — kisi meme character ki copy nahi

## Chalana

Koi bhi static server se `public/` folder serve karo, ya file seedha browser me kholo
(pehli baar internet chahiye, Three.js CDN se load hota hai).

## Deploy

Cloudflare Worker (`brainrot`) par live hai. `wrangler.jsonc` static assets config ke saath
`npx wrangler deploy` se bhi deploy ho sakta hai.
