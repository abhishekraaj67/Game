# Architecture — Mohalla Royale / Project Urban (Browser)
Tareekh: 27 Dec 2026. Engine Three.js 0.186 WebGL, ek file `public/index.html`, Cloudflare Worker static serve.
Unity migration prohibited (Abhishek, 27 Dec). Mission hataya gaya hai, game free-roam hai.

## System (file ke andar section)
Setup/sky | procedural texture | city + benchmark street | beach | vehicles (auto/car/bike) |
hero | police | pedestrian | coins (InstancedMesh) | NPC chat (4 NPC, voice) | sound (WebAudio) |
state | enter/exit | controls (joystick + icon button + WASD) | minimap | environment (din-raat, baarish) |
Phase 1 merge pass | main loop.

## Phase 1 rendering niyam
- Static sheher aur har gaadi ka body ek jaise material bucket me merge, rang vertex color me bake.
- Wheel axle pivot me merge, ghumna bacha hai. Sikke ek InstancedMesh.
- Door ki gaadi (190m+) aur ped (150m+) chhupte hain. Shadow sirf merged caster par.
- Quality: Auto/High/Medium/Low, localStorage `mohalla-quality`. Low par shadow band.
- Three.js CDN fallback: jsDelivr, phir unpkg, dono fail to saaf message. Loading screen hai.
