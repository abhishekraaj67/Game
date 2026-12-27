# Test Report — Phase 1 (27 Dec 2026)
Tareeka: headless Chromium, landscape 844x390, deviceScaleFactor 2, Three.js local copy harness
(CDN headless me nahi chalta; asal file CDN hi use karti hai, fallback code ke saath).

| Test | Result |
|---|---|
| Game khula, start, paidal mode | PASS |
| Draw call High quality | 241 (lakshya 300 ke neeche) PASS |
| Draw call Low (auto drop) | 185 PASS |
| Bike enter, chalana, utarna | PASS (kind=bike, speed badhi, onFoot wapas) |
| NPC talk button paas aane par | PASS |
| Quality select High + localStorage save | PASS |
| Button overlap landscape + portrait | PASS (grid, safe-area; portrait me bhi alag-alag) |
| Console error/warning | Zero |
| Asal Android phone FPS | NOT TESTED |
| Asal Windows test | NOT TESTED |
