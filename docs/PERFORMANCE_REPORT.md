# Performance Report
Headless naap 844x390. Headless FPS software rendering hai, asal phone FPS NOT TESTED.

| Naap | Phase 0 audit | Phase 1 pehle (mera baseline) | Phase 1 baad High | Phase 1 baad Low |
|---|---|---|---|---|
| Draw call/frame | 1099-1184 | 975 | 241 | 185 |
| Triangle | ~115-120k | 107k | 105k | 82k |
| Mesh kul | 1782 | 1785 | 523 | 523 |
| Shadow caster | 1085 | 1089 | 160 | 160 (shadow band) |
| InstancedMesh | 18 | 18 | 19 | 19 |
| Geometry upload | 1177-1209 | 1159 | 262-298 | 262 |
| Texture | 72-75 | 71 | 64-69 | 64 |

## Phase 2 (27 Dec 2026, headless 844x390 High)
| Naap | Phase 1 baad | Phase 2 |
|---|---|---|
| Draw call/frame | 241 | 270-285 (2 run, lakshya 300 ke neeche) |
| Triangle | 105k | ~118-122k |
| Mesh kul | 523 | 527-529 |
| Shadow caster | 160 | 158-159 |
| InstancedMesh | 19 | 25 |
| Texture | 64-69 | 57 (cache: board/leaf/shop/sign/facade) |
Asal Android phone FPS NOT TESTED hai.
