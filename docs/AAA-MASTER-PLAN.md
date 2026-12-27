# Mohalla Royale — AAA Open-World Master Plan
Abhishek ka master prompt 27 Dec 2026. Original game, GTA se sirf gameplay depth ki prerna — character/map/mission/brand/music copy nahi.

## Engine faisla
- Three.js (browser) + Cloudflare Workers hosting. Wajah: bina download link, phone par chalega, Telegram Mini App me ghusega. Unity/Unreal download mangege, hamari taakat link hai.
- Sach: photoreal AAA graphics browser me nahi hoga. Target hai systems ki gehrai — vyavhaar realistic, performance stable, visual stylized-realistic.

## Architecture (modular systems, ek file ke andar alag section)
Player Controller | Camera Controller | Vehicle Controller | NPC/Pedestrian AI | Traffic Manager | Police/Wanted AI | Mission Manager | World Manager (ilaake, din-raat, mausam) | Audio Manager | UI Manager | Save System (localStorage + account baad me)

## Phase gates (har phase test pass ke baad hi agla)
1. Technical planning — PASS (ye document)
2. Third-person character (chalna/daudna/joystick/camera) — PASS 27 Dec (controls test)
3. Test environment (sheher, beach, sadak) — PASS
4. Vehicle driving + enter/exit — PASS, physics sudhaar baki (suspension, drift)
5. NPC + traffic AI — IN DEVELOPMENT (pedestrian darte hain, traffic hai; traffic light + lane discipline baki)
6. Police + wanted — IN DEVELOPMENT (star + police hai; giraftari/bhaagna gehrai baki)
7. City ilaake (downtown, mohalla, industrial, bazaar, park, thana, hospital, petrol pump) — NOT STARTED (abhi ek jaisa sheher)
8. Missions + story — IN DEVELOPMENT (delivery/package/mulakaat; kahani chain baki)
9. Din-raat cycle, mausam, audio — NOT STARTED (sunset fixed hai; baarish, raat, sheher ki awaaz baki)
10. Optimization + QA — har phase ke saath (FPS naap, auto quality)

## Development report niyam
Har feature: Feature | Status | Test Result | Known Bugs. Status sirf NOT STARTED / IN DEVELOPMENT / TESTING / PASSED / FAILED. PASSED sirf asal test ke baad. Fake button kabhi nahi, placeholder ko complete kabhi nahi.

## Pehla playable milestone (ho gaya)
Paidal + gaadi + mission + wanted + NPC chat, mobile joystick, live link. Agla milestone: Phase 5-6 gehrai (traffic light, police vyavhaar) + Phase 9 din-raat.
