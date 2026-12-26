# FrigoChef
"Wat kan ik koken met wat ik nog in huis heb?"

## Online zetten (Vercel)
1. Ga naar https://vercel.com/signup, kies **Hobby** en **Continue with GitHub**.
2. **Add New… → Project**, klik bij `appAaron` op **Import**.
3. Verander niets en klik op **Deploy**.

Elke nieuwe versie op GitHub (branch `main`) wordt daarna vanzelf online gezet.
Op je smartphone: open het webadres en kies "Zet op beginscherm".

## Op je eigen computer
1. Installeer Node.js (LTS) van https://nodejs.org
2. Haal de code op: `git clone https://github.com/jofranckx/appAaron.git`
   (of op GitHub: **Code → Download ZIP**).
3. In die map: `npm install` en `npm run dev`, open daarna http://localhost:5173

Werk je met een eigen kopie van de map en wil je die koppelen aan GitHub:
`git remote add origin https://github.com/jofranckx/appAaron.git`

## Ontwikkelen
- `npm test` automatische tests
- `npm run typecheck` controle op typefouten
- `npm run build` publiceerbare versie in `dist/`
- `npm run preview` die versie lokaal bekijken

Er zijn geen API-sleutels of `.env`-bestanden nodig.

## Structuur
| Map | Inhoud |
|---|---|
| `src/ui` | schermen en componenten |
| `src/logic` | applicatielogica |
| `src/domain` | receptenmotor en allergenencontrole |
| `src/data` | recepten en ingrediënten |
| `src/storage` | opslag (localStorage) en reservekopie |
| `public` | logo, iconen, manifest, offline werking |
| `tests` | automatische tests |

## Nieuwe recepten
Voeg eerst onbekende ingrediënten toe in `src/data/ingredienten.ts` (met allergenen) en daarna het recept in `src/data/recepten.ts`. `npm test` controleert of alles bekend is.
Elk recept, ook een later AI-recept, moet via `controleer` in `src/domain/allergenen.ts`.

## Bekende beperkingen
- De allergeneninformatie is **niet door een deskundige nagekeken**. Controleer altijd de verpakking.
- Geen foto's van gerechten.
- 16 recepten.
- `npm run dev` en `npm run build` zijn nog niet getest; de schermcode is nog niet op typefouten gecontroleerd.
