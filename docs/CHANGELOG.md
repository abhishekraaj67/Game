# Changelog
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
