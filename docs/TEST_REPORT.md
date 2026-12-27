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

# Test Report — Phase 2 (27 Dec 2026)
Tareeka wahi: headless Chromium landscape 844x390, deviceScaleFactor 2, Three.js local copy harness.

| Test | Result |
|---|---|
| Game khula, start, spawn chauraaha paas (4.6,15.5) | PASS |
| Draw call High (2 run) | 285, 270 — lakshya 300 ke neeche PASS |
| Triangle / mesh / texture | ~118-122k / 527-529 / 57 |
| Traffic light phase | nsG dikha, cycle code 12s (NS green/yellow, EW green/yellow) |
| Paidal chalna (keys.gas) | PASS (z 15.5 se 15.22, headless slow) |
| Bike baithna, chalana, utarna | PASS (onFoot false, speed 1.7, onFoot wapas) |
| Gaadi baithna, chalana | PASS (onFoot false, speed 1.7) |
| NPC talk button + chat panel khula | PASS |
| Screenshot angle | Chauraaha/bazaar (mohalla-phase2.png), residential, industrial, park |
| Console page error | Zero (CDN tunnel error harness ki hai, asal file CDN fallback use karti hai) |
| Asal Android phone FPS | NOT TESTED |
| Asal Windows test | NOT TESTED |
