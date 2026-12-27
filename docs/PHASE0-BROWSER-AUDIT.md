# PROJECT URBAN — Phase 0 Browser Audit

Tareekh: 27 Dec 2026. Master Browser Game Upgrade Prompt v3 ke hisaab se sirf audit, code nahi badla.
Locked niyam: browser hi platform hai, Unity migration prohibited, maujooda Three.js engine bachega,
ek polished Indian district pehle, first + third person camera, bike + car, multiplayer baad me.

**Takraav (saaf likha hai):** Prompt me mission system manga hai, par Abhishek ne 27 Dec ko mission
hataya tha ("mission hata de") aur game ab free-roam hai. Mission wapas lane se pehle Abhishek ki
alag haan lagegi. Audit me mission ko "hataya gaya" mana hai, kami nahi.

## 1. Engine / renderer / build

| Cheez | Haal |
|---|---|
| Engine | Three.js **0.186.0**, importmap se jsDelivr CDN (`three.module.js` + `three.core.js`) |
| Renderer | WebGLRenderer (WebGL2), antialias, ACES tone mapping, sRGB output, PCFSoft shadow (r186 me PCF par fallback, warning aati hai) |
| Framework | Koi nahi — vanilla JS module, ek hi file |
| Build system | Koi nahi. `public/index.html` seedha serve hota hai, Cloudflare Worker static assets (`worker.js` + `wrangler.jsonc`) |
| Dependency | Three.js CDN + Telegram WebApp SDK (`telegram.org/js/telegram-web-app.js`). package.json nahi hai |
| Asset | Sab procedural — canvas texture, code se bani geometry. GLB/glTF ek bhi nahi, audio file ek bhi nahi (WebAudio beep + speechSynthesis) |
| Live | mohalla-royale.bholu12.workers.dev, MD5 `d97644d4ce3221fc13fce3f9eff7779e` (27 Dec audit ke samay local = live) |
| Doosri file | `public/racing.html` purana endless racer, `telegram-bot/worker.js` bot code (token baki, deploy nahi) |

Risk: CDN band ya slow ho to game nahi khulega. Koi offline fallback, loading progress ya asset-fail
handling nahi hai. Phase 1 me Three.js ko apne Worker se serve karna ya version pin + fallback chahiye.

## 2. Feature inventory

Status: HAI (chalta hai, saboot ke saath) / AADHA / NAHI / HATAYA. Device test sab par NOT TESTED hai
(asal Android/Windows par is audit me nahi naapa gaya).

| Feature | Status | Saboot | Kami |
|---|---|---|---|
| Paidal chalna | HAI | Headless test pehle pass, `makeHero` + joystick/WASD | Jump nahi hai, idle animation halka, foot sliding naapa nahi |
| Daud / sprint | HAI | Joystick pura dabao ya Shift, `keys.run` | Stamina system nahi (health bar static hai) |
| Joystick (mobile) | HAI | Pointer capture, multi-touch, reference style gol button | Desktop par bhi dikhta hai, chhupana baki |
| Camera drag (third person) | HAI | Screen drag orbit, pitch toggle button | Diwaar clipping rok nahi hai, sensitivity setting nahi |
| First-person camera | NAHI | Code me cameraMode hi nahi; camera button sirf pitch badalta hai | Phase 3 me banana hai, asal toggle ke saath |
| Gaadi (auto/car) chalana | HAI | Enter/exit, GAS/BRAKE, steering, reverse, nitro, horn | Suspension nahi, collision sirf building AABB, traffic se takkar halki |
| Bike chalana | HAI | 6 khadi bike, baithna/chalana/mod par jhukna headless pass | Handling profile car se alag pakka nahi, girna nahi |
| Traffic | AADHA | Traffic car sadak par chalti hain | Lane discipline, traffic light, rukna — nahi |
| Pedestrian | AADHA | Log chalte hain, tez gaadi se darte hain | Navigation mesh nahi, schedule nahi |
| NPC chat (4 NPC) | HAI | Voice (speechSynthesis) + chat panel, keyword jawab | Asal AI jawab nahi, scripted hai; floating label nameplate hai |
| Wanted / police | HAI | Star, police peecha, pakde jaane par game over | Search/cool-down gehrai halki |
| Minimap | HAI | Canvas gol minimap, NPC/gaadi nishan | Bada map (MapUI) nahi |
| Din-raat cycle | HAI | 420s cycle, suraj/roshni/fog badalta hai, din-raat button | Raat ka look asal phone par NOT TESTED |
| Baarish | HAI | Rain points, geeli sadak roughness, fislan popup | Lamba test nahi, awaaz nahi |
| Save system | AADHA | Sirf best paisa `localStorage` me | Settings/progress save nahi, IndexedDB nahi, reset nahi |
| Audio | AADHA | WebAudio beep/noise, horn, NPC awaaz | Engine awaaz, ambient sheher, volume control nahi. Autoplay warning aati hai |
| Quality profile | AADHA | Auto-drop: FPS < 34 par pixelRatio 1, "halka" mode | High/Medium/Low chunna nahi, shadow quality band nahi hoti, settings menu nahi |
| Pause / settings menu | NAHI | Start screen aur game-over screen hai | Pause, sensitivity, audio, quality setting — kuch nahi |
| Mission | HATAYA | Abhishek ke order par hataya, NPC jawab me bhi likha hai | Wapas lane se pehle Abhishek ki haan zaroori (upar takraav dekho) |
| Health / damage | NAHI | Health bar dikhta hai par static CSS hai | Fake UI hai — ya to asal damage banao ya bar hatao (Phase 7 gate) |
| Multiplayer | NAHI | Plan doc hai (`AGENT-MULTIPLAYER-PLAN.md`), code nahi | Architecture placeholder bhi code me nahi, baad ka phase hai |
| Paisa / sikke | HAI | Sikke uthana, HUD paisa, best save, WhatsApp share | Kharcha karne ki jagah nahi |

## 3. Code structure

- `public/index.html`: **2430 line, ~127 KB** ek file. CSS ~130 line, HTML HUD ~80 line, JS ~2200 line.
- Section comment se bante hue hain: setup/sky, texture, city, beach, vehicles, hero, bike,
  benchmark street, police, pedestrian, coins, NPC chat, sound, state, enter/exit, controls,
  minimap, particles, environment, main loop. Yehi aage ke module ki seema hai.
- Global state ek `state` object + kai global variable (`hero`, `player`, `cam`, `keys`, `joy`).
  `window.__mr` debug handle test ke liye hai — production me bhi khula hai, band karna chahiye ya
  sirf debug flag par rakho.
- Modular plan bina tode: pehle file ke andar hi section ko saaf seema do (core/rendering/player/
  camera/vehicles/world/ai/ui/persistence ke naam wale block), phir ek-ek section ko alag ES module
  file me nikalo jab Worker static assets se module serve pakka ho. Ek saath poora rewrite nahi —
  har kadam ke baad headless test + live MD5 verify. Single-file deploy ki saralta tab tak bachi rahegi
  jab tak module wala build bina bundler ke chale (importmap se ho sakta hai).

## 4. Performance (headless naap, 27 Dec 2026)

Naap ka tareeka: headless Chromium, landscape 844×390, deviceScaleFactor 2, Three.js local copy
(CDN headless me tunnel fail hua, isliye harness copy me importmap local file par kiya — repo code
nahi badla). Start dabakar khelti haalat me `renderer.info` padha.

| Naap | Value |
|---|---|
| Draw call / frame | **1099–1184** (bahut zyada; mobile lakshya aam taur par 100–300) |
| Triangle / frame | ~115,000–120,000 |
| Mesh kul | 1782, jinme shadow caster 1085 |
| InstancedMesh | sirf 18 |
| Geometry upload | 1177–1209 |
| Texture upload | 72–75 |
| Shader program | 23–24 |
| JS heap | ~32 MB |
| FPS (headless software rendering) | ~2 — ye asal phone ka FPS NAHI hai, sirf software rasterizer ki seema hai |
| Auto quality | "halka" mode khud chalu hua, pixelRatio 1.75 → 1 |

Bottleneck saaf hai: triangle kam hain, **draw call zyada hain**. Har chhoti cheez alag Mesh hai aur
1085 cheez shadow bhi banati hai, isliye shadow pass me lagbhag utne hi draw call dobara hote hain.
Phase 1 ka sabse bada kaam: building/dukkan/street-furniture ko merge ya instance karo, door ki
cheezon ka shadow band karo, LOD rakho. Asal Android FPS is audit me NOT TESTED hai.

Console: koi JS exception nahi. Warning: `THREE.Clock` deprecated (Timer use karo),
`PCFSoftShadowMap` r186 me hata (PCF fallback), AudioContext autoplay warning, fullscreen bina
gesture ke warning, favicon 404. Ye sab Phase 1 ki saaf-safai list hai.

## 5. Mobile compatibility masle

- Landscape design hai, portrait me "phone ghumao" hint aata hai — portrait asal phone par NOT TESTED.
- Desktop par bhi mobile joystick/button dikhte hain (prompt kehta hai chhupao).
- Safe-area inset ka khaas dhyaan code me nahi dikha; notch wale phone par button kat sakta hai.
- `user-scalable=no` hai, touch-action sambhala hai — scroll/zoom band hai, ye theek hai.
- CDN par nirbhar hai; kamzor net par pehli load slow hogi, loading progress nahi dikhta.
- Telegram Mini App SDK juda hai, bot deploy token par atka hai.

## 6. Architecture assessment + implementation plan

Maujooda neev sahi hai: Three.js, procedural asset, ek district jaisa sheher, paidal+gaadi+bike,
NPC, wanted, din-raat. Kami teen hain: (1) draw call/performance, (2) first-person + settings/save
jaise system gayab, (3) documentation aur test saboot bikhra hai. Unity jaane ki zaroorat nahi —
browser hi sahi hai, link hi taakat hai.

| Phase | Kaam | Gate / saboot |
|---|---|---|
| 1 Rendering + performance | Draw call 1100 → 300 ke neeche (merge/instance), shadow seema, Clock/PCF warning saaf, Three.js apne Worker se, loading progress | Headless naap table pehle-baad, console error zero, live MD5 |
| 2 Ek polished district | Benchmark street ko poora district banao: residential, commercial, main chowk, chhota industrial, highway kinara; traffic light | Landscape screenshot, Abhishek visual review pass tabhi aage |
| 3 Player + dono camera | Jump, idle/walk/run transition, first-person asal mode + switch button, camera diwaar clipping | Headless: dono mode me chalna, switch test, screenshot dono |
| 4 Bike + vehicle | Handling profile alag, suspension halka, engine awaaz, takkar sudhaar | Headless drive test bike+car, speed/brake naap |
| 5 District vistaar | Ilaake judein, har gali ki pehchan, street furniture poora | Screenshot har ilaaka, draw call budget ke andar |
| 6 NPC/traffic (mission haan par) | Traffic light + lane, pedestrian navigation halka; mission sirf Abhishek ki haan ke baad | Headless vyavhaar test, fake feature nahi |
| 7 UI/audio/save | Pause/settings menu, quality chunna, volume, save settings+progress (localStorage, zaroorat par IndexedDB), health bar asal ya hatao | Refresh ke baad save bacha — test saboot |
| 8 Android/Windows optimization | Quality profile High/Medium/Low, safe-area, desktop par joystick chhupao | Asal device test — bina device ke NOT TESTED likha jayega |
| 9 Testing/release | Regression checklist, bug band, release note | TEST_REPORT me asal saboot, koi fake PASS nahi |
| 10 Multiplayer | Architecture interface pehle, phir room/WebSocket | Alag approval, server-authoritative niyam |

## 7. Documentation haal

| Document | Haal |
|---|---|
| README.md | HAI, par purana hai (mission/Samosa Shark wala varnan, ab free-roam hai) |
| ARCHITECTURE.md | NAHI (AAA-MASTER-PLAN.md me kuch hai) |
| ART_DIRECTION.md | AADHA (VISUAL-STYLE-GUIDE.md + VISUAL-100-POINTS.md) |
| ASSET_REGISTER.md | NAHI (sab procedural hai, ye likhna baki) |
| ROADMAP.md | AADHA (AAA-MASTER-PLAN phase table) |
| BUGS.md | NAHI |
| TEST_REPORT.md | NAHI (saboot chat/report me bikhra hai) |
| PERFORMANCE_REPORT.md | NAHI (is audit ke naap pehle likhe hue hain) |
| CHANGELOG.md | NAHI |
| AGENT-MULTIPLAYER-PLAN.md | HAI |

Phase 1 ke saath ye document banna shuru honge, ek saath khaali file nahi bhari jayegi.

## Audit ka faisla

Game asal me chalta hai, mockup nahi hai. Sabse pehle Phase 1 performance, phir district polish.
Mission wala takraav Abhishek ke faisle par atka hai. Asal device test har jagah NOT TESTED hai.
