# FrigoChef
"Wat kan ik koken met wat ik nog in huis heb?"

## Lokaal openen
1. Installeer Node.js (LTS) van https://nodejs.org
2. Download deze repository en open een terminal in de map.
3. `npm install`
4. `npm run dev` en open http://localhost:5173

## Ontwikkelen
- `npm test` automatische tests
- `npm run typecheck` controle op typefouten
- `npm run build` maakt de publiceerbare versie in `dist/` (voor bv. Netlify of Vercel)

## Structuur
- `src/ui` schermen en componenten
- `src/logic` applicatielogica
- `src/domain` receptenmotor en allergenencontrole
- `src/data` recepten en ingrediënten (voorbeeldset, allergenen nog na te kijken)
- `src/storage` opslag (nu localStorage)
- `public` logo, iconen, manifest

## Status
Klaar: basis, huisstijl, navigatie, startpagina, eerste koelkastscherm.
Ook klaar: 16 recepten, filters en favorieten.
Ook klaar: allergieën, intoleranties en voorkeuren (gegevens per ingrediënt nog te laten nakijken).
Ook klaar: receptdetails, personen aanpassen, boodschappenlijst, 'bereid' markeren.
Ook klaar: offline werking (alleen op een website, niet in het voorbeeldbestand) en een reservekopie.
Nog niet: foodfoto's, offline werking.
