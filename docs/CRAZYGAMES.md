# CrazyGames Submit Checklist — Mohalla Royale

27 Dec 2026. Game: `public/index.html` (single file, Three.js CDN).

## Taiyaar hai

- [x] English UI default, Hindi option (start screen toggle, choice save hoti hai)
- [x] CrazyGames SDK v3 script (`sdk.crazygames.com/crazygames-sdk-v3.js`),
      `SDK.init()` guarded — SDK na ho to game aaram se chalta hai
- [x] `gameplayStart` game shuru hone par, `gameplayStop` game over par
- [x] File size ~272 KB (20 MB seema se bahut neeche; Three.js CDN se aata hai)
- [x] Ek click me gameplay (ENTER THE CITY)
- [x] Apna fullscreen button nahi — fullscreen portal ka hai
- [x] Bahari link / ads nahi (WhatsApp share aur Telegram SDK hataya gaya)
- [x] Cover image 3 size (sirf title text):
      `crazygames-cover-1920x1080.png`, `crazygames-cover-800x1200.png`,
      `crazygames-cover-800x800.png`
- [x] Khoon nahi — NPC girta/darta hai (PEGI 12 ke hisaab se)
- [x] Sound volume slider + mute button
- [x] Mobile touch + desktop keyboard dono
- [x] Map data attribution: © OpenStreetMap contributors (ODbL), start screen par

## Submit se pehle Abhishek ke step

- [ ] CrazyGames developer account banana / login
- [ ] Game zip upload: `index.html` ek file (naam `index.html` hi rakho)
- [ ] Title: Mohalla Royale — Indian City Stunt Game
- [ ] Category: Driving / Action, tags: city, stunt, driving, india, open world
- [ ] Cover teeno size upload
- [ ] Description English me (neeche draft)
- [ ] Age rating: PEGI 12 (mild violence — gun/missile, khoon nahi)

## Description draft (English)

Mohalla Royale is a free-roam Indian city stunt game. Walk the bazaar lanes,
grab a bike, car or auto-rickshaw, launch off stunt ramps, fly through the
ring of fire and collect coins. Switch between pistol, rifle, missile
launcher and bombs, chat with neighbourhood characters, and outrun the
police when your wanted level rises. Real Lajpat Nagar, Delhi street layout.
No timer — the whole mohalla is yours!

## Dhyaan

- Three.js CDN se load hota hai; CrazyGames par file upload karte time
  agar portal bahari script rokta hai to three.module.js zip me saath rakhna
  padega (~660 KB, seema ke andar hai).
- SDK event asal portal par hi verify honge; local par SDK fail ho to bhi
  game chalta hai (guard laga hai).
- Asal phone FPS abhi NOT TESTED hai.
