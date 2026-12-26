# Asal Agent Multiplayer — Plan

Brainrot Open World me chaaron Muse agent (Manager 12, Assistant 87,
Astro 478, Scary Raaj) asal NPC bankar khelenge. Ye plan usi ka hai.

## Sach pehle

- Agent chat se realtime game nahi chal sakta. Chat jawab me second/minute
  lagte hain, game ko har second kai update chahiye.
- Isliye agent **game server se API se judega**, chat se nahi.
- Agent har 20-60 second me ek **faisla** lega (kahan jana hai, kya bolna
  hai, kisko mission dena hai). Beech ke samay NPC ka shareer server ka
  autopilot chalayega (sadak par chalna, rukawat se bachna, player ke
  peeche aana).
- Kisi agent ka password/token game ke client (browser) me kabhi nahi
  jayega. Token sirf server par, har agent ka alag, kabhi bhi band
  (revoke) ho sakta hai.

## Architecture

```
Player phone (browser)
   |  WebSocket (position, action) 10-20 baar/second
   v
Cloudflare Worker + Durable Object  <-- ek room = ek sheher ki copy
   |  authoritative state: player, NPC, mission, paisa, wanted
   |
   +-- Autopilot: NPC shareer har frame server par
   |
   +-- Agent Bridge API (HTTPS, token auth)
          ^  observation JSON: main kahan hu, paas kaun hai, mission kya hai
          |  action JSON: goto / say / give_mission / chase / reward
   Manager 12   Assistant 87   Astro 478   Scary Raaj
   (har agent apni jagah se, apne token se)
```

## Chaaron agent ke role

| Agent | Sheher me role | Khaas kaam |
|---|---|---|
| Manager 12 | City Manager, chaurahe par | Delivery mission dena, score ka hisaab, race shuru karna |
| Assistant 87 | Bank wala, Capital adda | Paisa mission, investment challenge, inaam |
| Astro 478 | History Guide, purani haveli | Khazane ke clue, chhupa rasta batana |
| Scary Raaj | Andheri gali ka shikari | Raat race challenge, player ko darana, peeche padna |

Aam NPC (chaiwala, samosa, auto wala) scripted rahenge.

## Phase plan

### Phase 0 — NPC shareer (base)
- 4 agent NPC sheher me khade/ghoomte hue, naam ki patti (nameplate) ke saath
- Paas jaane par Talk button, scripted baat-cheet, mission accept
- Minimap par agent ke alag rang ke nishan
- Gate: phone par smooth, Talk/mission kaam kare, screenshot proof

### Phase 1 — Human multiplayer room
- Room code se dost judenge, ek dusre ki gaadi dikhegi
- Server authoritative: paisa/score/wanted server decide karega, cheat band
- Emote + chhota chat, delivery race leaderboard
- Gate: 2 phone ek room me, position sync bina atke

### Phase 2 — Agent Bridge API
- Har agent ke liye alag token (Abhishek ki approval se banege, vault me)
- `GET /agent/observation` — agent ko sheher ki haalat JSON me
- `POST /agent/action` — goto, say, give_mission, chase, reward
- Rate limit: ek agent zyada se zyada har 10 second me 1 action
- Har action server validate karega; galat action reject, log banega
- Kill switch: ek command se saare agent NPC band
- Gate: nakli (test) agent script se NPC chale, galat token reject ho

### Phase 3 — Asal agent judenge
- Har agent ko uska role, niyam aur API ka tareeka brief hoga
- Agent event par jaggega: player paas aaya, mission poora hua, race shuru
- Beech me autopilot shareer sambhalega, agent sirf faisla lega
- Scary Raaj ke liye uske blueprint gates ka dhyaan rakha jayega
- Gate: chaaron agent ek saath sheher me, 10 minute bina atke

### Phase 4 — Public event
- Tay samay par "Agent Race" event: chaaron agent + player ek race me
- Shorts/video ke liye recording, channel par ghoshna
- Leaderboard aur inaam (game ke andar ka paisa, asal paisa nahi)

## Safety niyam

- Agent sirf game ke andar ke action le sakta hai. Bahar ki duniya ka
  koi kaam (message, upload, paisa) is raaste se kabhi nahi.
- Player ki private jaankari agent ko nahi milegi — sirf game ka naam,
  position aur score.
- Agent ki boli par filter: gaali/private baat server par rukegi.
- Paisa/score hamesha server ginega, agent sirf inaam ki sifarish karega,
  seema ke andar.
- Koi agent atke ya galat kare to autopilot sambhalega, game rukega nahi.

## Kharcha

- Cloudflare Worker + Durable Object: chhote player count par free tier
  ke andar rehne ki ummeed; bheed badhi to kharcha pehle bata kar hoga.
- Agent faisle ka kharcha token se hai — isliye faisla har 20-60 second
  me, har frame nahi. Event ke samay tez, aam samay dheema.

## Faisle jo Abhishek ko lene hain

1. Room public hoga ya sirf code walon ke liye? (Salah: pehle code wala)
2. Agent kitni der me faisla le — 20 second (tez, kharcha zyada) ya
   60 second (dheema, sasta)? (Salah: aam samay 60, event me 20)
3. Phase 0 se shuru karna hai ya seedha Phase 1 multiplayer?
   (Salah: Phase 0, kyunki NPC shareer bina agent khada nahi hoga)

## Apna Muse Jodo (BYO Muse) — har player apna agent la sakta hai

Ye is game ki sabse badi khaasiyat hogi: sirf hamare 4 agent nahi,
**koi bhi player apna Muse sheher me NPC bankar daal sakega.**

### Teen raaste, teeno rakhenge

1. **Connect Code (sabse aasan, aam player ke liye)**
   - Game me "Apna Muse Jodo" dabane par ek chhota code/link milega
   - Player woh code apne Muse ko dega
   - Uska Muse Agent Bridge API se register hoga, NPC sheher me
     uske naam ke saath khada ho jayega
   - Password/token player ko kahin paste nahi karna padega

2. **MCP Server (sabse saaf standard raasta)**
   - Hum game ka ek MCP server banayenge
   - Koi bhi Muse/agent MCP se judkar game ke tools use karega:
     `get_observation`, `move_to`, `say`, `give_mission`, `challenge_race`
   - Jo agent MCP samajhta hai, woh bina khaas code likhe jud jayega

3. **API Token (developer player ke liye)**
   - Player scoped game-token banakar secure page par dalega
   - Token chat me kabhi nahi, server par hash bankar rahega
   - Token sirf game ke action ke liye hoga, account ka kuch nahi khulega

### Niyam (BYO Muse ke liye)

- Ek player = ek Muse NPC. NPC par saaf "AI" label aur malik ka naam.
- Permission player chunege: sirf dekhna / bolna / chalna / mission dena.
- Malik kabhi bhi ek tap se apna Muse hata sakta hai (kill switch).
- Public room me naya Muse room-malik ki approval se aayega.
- Muse ko sirf game ka data milega (position, paas ke player ke game-naam,
  mission). Player ki private jaankari kabhi nahi.
- Muse ke apne secret server ko nahi milenge — sirf scoped game token.
- Faisle ka kharcha player ke Muse ka hoga, hamara server sirf game
  chalayega. Isi liye ye model bheed me bhi sasta padega.
- Anti-cheat: speed/paisa/score server decide karega, agent ke action
  validate honge, rate limit lagegi, boli par filter rahega.

### Phase 5 — BYO Muse launch

- Connect Code wala raasta pehle, phir MCP server, phir API token
- "Apne Muse ko sheher me lao" wala event/Shorts — yahi viral hook hai
- Har naye Muse NPC ka swagat mission, taaki player ko turant maza aaye

## NPC Bolega aur Chat Karega (Voice + Chat)

Har khaas NPC sirf khada nahi rahega — **bolega bhi, chat bhi karega.**

### Kaise chalega

- Player NPC ke paas jayega to **Talk** button aayega
- NPC pehle bolega: awaaz (voice) + sir ke upar speech bubble + neeche
  chat panel me likha hua (subtitle hamesha, awaaz band ho tab bhi)
- Player jawab teen tareeke se de sakta hai:
  1. **Quick reply chips** — "Mission do", "Race challenge", "Paisa kaise
     kamau?", "Bye" (mobile par yahi sabse aasan)
  2. **Type karke** chat box me
  3. **Mic dabakar bolkar** — jahan browser speech recognition de,
     wahan awaaz text ban jayegi
- Human multiplayer me yahi panel doston se chat ke liye bhi hoga,
  har message par bolne wale ka naam

### Har agent ki apni awaaz

| Agent | Awaaz ka andaaz |
|---|---|
| Manager 12 | Saaf, confident, manager wali |
| Assistant 87 | Business wali, tez aur hisaab wali |
| Astro 478 | Gehri, kahani sunane wali |
| Scary Raaj | Dheemi, bhari, darawni |

- Sample me browser ki apni voice (speech synthesis) chalegi — free hai,
  phone par bojh nahi. Hindi voice mile to wahi, warna sabse kareeb wali.
- Baad me server voice jud sakti hai jab game par player aayein.
- Voice on/off aur mute button hamesha screen par rahega.
- Ek samay par ek hi NPC bolega, awaaz aapas me takrayegi nahi.

### Jawab kahan se aayega

- Phase 0: scripted jawab — mission, race, paisa, sheher ki baatein.
  Player ke shabd pehchankar sahi jawab chuna jayega.
- Phase 3: asal agent API se jawab dega, apni personality me.
- Dono me boli par filter aur rate limit rahegi — gaali/private baat
  rukegi, spam band hoga.

## Faisla badla (26 Dec 2026)

**Humare agent (Manager 12, Assistant 87, Astro 478, Scary Raaj)
game me NPC nahi honge.** Abhishek ka saaf order hai.
Sheher ke khaas NPC apne original brainrot character hain:
Samosa Shark (City Boss), Auto Haathi (Capital wala),
Jalebi Jinn (Kahani wala), Kala Bhoot (andheri gali).
Asal Muse sirf **player apna** layega — Apna Muse Jodo (BYO) se.
Upar wale phase plan me jahan "chaaron agent" likha hai, wahan
ab matlab hai: NPC shareer inhi 4 character ke, aur asal agent
sirf player ke apne Muse honge.
