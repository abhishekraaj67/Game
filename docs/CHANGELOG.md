# Changelog
## 27 Dec 2026 — Crazy upgrade: character, hathiyaar, ramp, awaaz, CrazyGames
- Character ulta baithna theek: bike/auto par munh aage, haath handle par, pair peg/pedal par (rotation sign ulta tha). Hero chehra texture (aankh/bhaven/naak/munh/munchh), checked shirt, sleeve.
- NPC asal insaan: alag kapde/chehra/cap/scarf, haath-pair swing chal, dukaan par khade baat karte log. Agent NPC bhi insaan figure.
- Hathiyaar: pistol/rifle/missile launcher/bomb, crosshair, fire + weapon button, ammo/reload (1-4/Q/R/F). NPC girta/darta hai, khoon nahi; gaadi par dhuaan, zyada nuksan par dhamaka; wanted badhta hai.
- Ramp 6 jagah + ring of fire + boost pad, hawa me flip, stunt point paisa me judta hai.
- Awaaz WebAudio synth (copyright nahi): gun, missile, dhamaka, car/bike/auto horn alag, engine RPM, brake screech, takkar. Volume slider + mute.
- CrazyGames: English default + Hindi option, SDK v3 + gameplayStart/Stop guarded, apna fullscreen/bahari link hataya, cover 3 size, docs/CRAZYGAMES.md checklist.
- Headless test: pistol/missile/bomb fire ammo ghata, dhamake par wanted, bike enter, draw call 218-240 (300 ke neeche), JS error none. Phone FPS NOT TESTED.
## 27 Dec 2026 — Phase 1 rendering + performance
- Draw call 975 se 241 (High) / 185 (Low): static merge, vehicle merge, axle wheel merge, coin InstancedMesh, door ki gaadi/ped culling.
- Button grid + safe-area, enter/talk button upar-right grid me, overlap khatm.
- Camera hero ke paas (5.4m se 3.9m paidal, bike 5.6m, gaadi 7.4m).
- Three.js CDN fallback + loading screen + fail message.
- Quality Auto/High/Medium/Low, localStorage save, top icon se badlo.
- Console warning saaf: Clock, PCFSoft, favicon, AudioContext.
- Mission wapas nahi laya gaya (Abhishek ka order).

## 27 Dec 2026 — Phase 2 ek polished Indian district
- Mohalla Chauraaha (0,0): 4 traffic light (12s cycle, NS/EW), zebra chaaro taraf, stop line, bus stop, district entry arch, naam board.
- Shanti Nagar residential gali (x=-80): ghar front (balcony, AC, tanki, darwaza), khambha-taar, naali, manhole, speed breaker, ped, bench.
- Udyog Nagar industrial (x=80): shed/godown shutter front Hindi/English board, chimney, crate/barrel, baad, naali, khambha-taar.
- Mohalla Park (-57,-57): ghaas, rasta, fountain, ped, bench, lamp, phool kyaari, baad, board. Plot building loop me reserve.
- Highway connection (z=80): gantry board "HIGHWAY TO BEACH", guardrail, divider block.
- Building varied: chhat rim rang, chhat kamra; spawn chauraaha ke paas (4.6,15.5); minimap me district zone rang + PARK/BAZAAR label.
- Draw call seema ke liye texture cache: board, leaf, shop front 16 se 8, SIGNS 12 se 6, facade 8 se 5, district taar ek LineSegments, door gaadi culling 155m.
- Mission wapas nahi laya gaya (Abhishek ka order).

## 27 Dec 2026 — OSM layout + realistic vehicle
- Lajpat Nagar (Delhi) asal layout: 173 sadak, 434 building footprint, 46 park, scale 0.62, purane district ke uttar me, spawn Feroze Gandhi Road. Data embed 56 KB. Attribution start screen par.
- Vehicle detail: car door line/handle, wheel arch, sheesha dhalaan, fog lamp, exhaust, contact shadow, dhool paint; bike mirror/indicator/chain/rear mudguard; auto seat back/meter/curtain. Wheel rim spoke + tread.
- Headless draw call OSM area me 92-96, error none. Phone FPS NOT TESTED.
