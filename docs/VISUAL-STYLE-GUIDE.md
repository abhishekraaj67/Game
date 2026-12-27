# Project Urban / Mohalla Royale — Visual Style Guide

**Status: TESTING — review pending.** Visual quality approved nahi hai. Abhishek ke review pass ke bina koi scene, street ya asset "approved" ya "realistic final" nahi kahlayega.

**Reset ka kaaran (27 Dec 2026):** maujooda visual generic low-poly mobile prototype lagta hai. Use final art direction ya benchmark nahi mana jayega. Naya standard: balanced, grounded, realistic urban environment, modern Indian city identity.

## 1. Pehchan — Modern Indian City
- Sheher kisi asal sheher ki copy nahi, par pehchan Indian hogi: bazaar gali, kirana/chai/mobile-repair dukaan, shutter, board par Hindi + English mix, auto-rickshaw, bike parking, paani ki tanki, AC unit, balcony, taar ke khambe, divider, zebra crossing, speed breaker.
- Har board/naam original hoga. Asal brand, logo, film poster, GTA/Rockstar asset bilkul nahi.
- Ek ilaaka ek pehchan: bazaar, residential mohalla, industrial, highway — sab ek jaisa repetitive block nahi.

## 2. Rang Palette — Grounded, Natural
| Kaam | Rang |
|---|---|
| Diwaar | halka cream, ret-bhura, halka grey, eent-laal (muted), halka peela — pastel candy nahi |
| Sadak | gehra asphalt grey, safed/peeli marking muted |
| Footpath | concrete grey, kinara kaala-peela patti sirf divider par |
| Ped-paudha | natural hara, neon hara nahi |
| Aasmaan din | halka neela se safed; shaam halki garam, gulabi drama nahi |
| Accent (ek hi) | gehra teal ya maroon — poore game me ek accent system |
| UI | gehra charcoal panel, safed text, ek accent |

**Band:** neon pink UI, gulabi glow button, rainbow sign board, oversaturated pastel building, har jagah chamak.

## 3. Building Facade Niyam
- Har facade me: khidki frame + sheesha, kuch khidki band/parda, balcony slab + railing, AC unit, chhat par paani tanki, ground floor par dukaan/shutter ya parking.
- Diwaar par halki gandagi/mausam ka asar (texture me), flat ek-rang diwaar finished asset nahi mani jayegi.
- Ek hi building baar-baar chipkana band — kam se kam 4-5 facade variant, unchai aur chaudi me farak.
- Sign board dukaan ke upar ek patti me, sahi size me; floating label hawa me nahi.

## 4. Sadak, Footpath, Street Furniture
- Sadak: asphalt texture, lane marking, zebra crossing chauraahe par, speed breaker bazaar/residential me, naali kinara (drain edge), divider jahan chaudi sadak ho.
- Footpath: uncha kinara (kerb), paving texture, dukaan ke saamne ramp jahan chahiye.
- Furniture har street par kuch: street light, dustbin, bench, bus stop, taar khamba, traffic signal chauraahe par, parked bike/auto sahi jagah.
- Cheezein zameen par sahi scale me; hawa me latki ya aadhi dhasi cheez bug hai.

## 5. Vehicle
- Indian sadak ke hisaab se: auto-rickshaw, hatchback, sedan, bike, chhota truck. Rang asal jaise (safed, silver, neela, laal muted) — candy rang nahi.
- Sheesha gehra, tyre kaala hubcap ke saath, headlight/taillight, number plate (original number).
- Gaadi ka size character ke hisaab se sahi; khilona jaisa proportion nahi.

## 6. Character
- Ek hi proportion system sabke liye: hero, NPC, pedestrian — sir shareer ka sahi anupaat, mismatched style band.
- Kapde asal Indian roz-marra: shirt, pant, kurta, saree/salwar jahan sahi, jute/chappal.
- Animation: chalna, daudna, khada hona natural; haath-pair swing santulit, slide/float nahi.

## 7. Roshni aur Material
- Din ki natural roshni default; sunset sirf din-raat cycle ka ek hissa, hamesha ka drama nahi.
- Shadow naram aur sahi disha me; raat me street light ka asar, poora sheher ek rang me ranga nahi.
- Material believable: diwaar khurduri, sadak matte, sheesha halka reflective, dhaatu par halki chamak. Har cheez plastic jaisi chamke to galat hai.

## 8. HUD — Professional Minimal
- Chhota, saaf, kinare par. Ek rang system: charcoal panel + safed text + ek accent.
- **Band:** bade gulabi/neon button, beech screen par bade floating dialogue box, hawa me floating label, ek dusre par chadhe element.
- Dialogue/chat neeche kinare par chhota panel; mission ek kone me ek line; popup chhota upar-kinare par, beech me bada text nahi.
- Button angutha-friendly par dikhne me shaant; icon + chhota label.

## 9. Quality Profile — Android / Windows alag
| | Android | Windows |
|---|---|---|
| Resolution | device ke hisaab se, pixel ratio cap | 1080p target |
| Shadow | chhota map, sirf paas | bada map |
| Texture | compressed, chhota size | bada size |
| Effects | halka fog, kam particle | zyada detail, post-processing |
| FPS target | 30 stable | 60 stable |
| LOD/culling | sakht, draw call budget | santulit |

Dono par ek hi art direction; sirf detail ka star alag. Kamzor phone par auto quality girna theek hai, style badalna nahi.

## 10. Asset Licence Niyam
- Sirf original (khud banaya procedural/code) ya sahi licence wala asset. Har bahari asset ka licence record docs me.
- Asal brand, film, gaana, GTA asset kabhi nahi. Screenshot se "realistic" daava nahi — asal gameplay screenshot hi saboot hai, promotional mockup nahi.

## 11. Visual Approval Gate
1. Pehle ek high-quality representative street (benchmark) bane, poora sheher baad me.
2. Asal gameplay screenshot mobile + desktop size par.
3. Abhishek review kare — pass bole tabhi wahi style aage badhe.
4. Fail ho to street sudhre, sheher nahi bade.
5. Report me status TESTING / review pending rahega; "APPROVED" shabd sirf Abhishek ke bolne par.
