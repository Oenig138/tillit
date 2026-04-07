# tillit.se

En svensk webbresurs om informerad tillit i det digitala samhället — personlig cybersäkerhet, mediepåverkan och AI-litteracitet. Ägd och skriven av Mattias Irving.

## Lokal utveckling

```bash
npm install
npm run dev
```

Öppna `http://localhost:4321` i webbläsaren.

## Bygga för produktion

```bash
npm run build
npm run preview   # förhandsgranska bygget lokalt
```

## Struktur

- `content/` — Markdown-filer för alla artiklar (Astro Content Collections)
- `src/pages/` — Sidor och sektionsindex
- `src/layouts/` — Bas- och artikellayouter
- `src/components/` — Nav, SectionCard
- `src/styles/global.css` — All CSS, inga ramverk
- `public/infografik/` — Infografiker (läggs till löpande)

## Publicering

Netlify auto-deployar vid push till `main`. Alla ändringar i `content/` publiceras direkt — sätt `draft: false` i frontmattern för att en artikel ska synas för läsare.

## Öppna uppgifter

- [ ] Registrera domän tillit.se och peka den mot Netlify
- [ ] Skriv färdigt copy för Ben 1 (8 artiklar)
- [ ] Skriv färdigt copy för Ben 2 (7 artiklar + retoriskt referensblad)
- [ ] Skriv färdigt copy för Ben 3 (6 artiklar)
- [ ] Producera infografiker (21 stycken)
- [ ] Uppdatera QR-koden på affischen med `https://tillit.se/skydda-dig/qr-koder` när sidan publiceras
- [ ] Granska och godkänn alla resurser i Verktygslådan innan publicering
