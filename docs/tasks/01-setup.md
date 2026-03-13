# Fáza 1: Inicializácia a Setup prostredia

## 🎯 Cieľ fázy
Vytvoriť základ aplikácie Colorplus pomocou Next.js, odstrániť predvolený balast, nastaviť globálne B2B farby a nakonfigurovať font Inter.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 1.0: Inicializácia Next.js**
  - Ak je priečinok prázdny, spusti v termináli: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir false --import-alias "@/*"`
  - Pri inštalácii použi `npm` ako package manager a zvoľ predvolené nastavenia podľa parametrov vyššie.

- [x] **Krok 1.1: Čistenie Next.js inštalácie**
  - Otvor súbor `app/page.tsx`, zmaž všetok predvolený kód a nahraď ho minimalistickým komponentom: 
    ```tsx
    export default function Home() { 
      return (
        <main className="p-8">
          <h1 className="text-2xl font-bold">Colorplus B2B Web</h1>
        </main>
      ); 
    }
    ```
  - Otvor `app/globals.css`, zmaž všetko okrem základných Tailwind direktív:
    ```css
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ```
  - V zložke `public/` vymaž súbory: `vercel.svg`, `next.svg`, `globe.svg`, `file.svg` (ak existujú).

- [x] **Krok 1.2: Konfigurácia B2B Tailwind farieb**
  - Uprav `app/globals.css` a pridaj definíciu premenných do `:root`:
    - `--brand-primary: 222.2 47.4% 11.2%;` (Tmavomodrá HEX #0f172a)
    - `--brand-secondary: 215.4 16.3% 46.9%;` (Sivá HEX #64748b)
  - Uprav `tailwind.config.ts`. V sekcii `theme.extend.colors` pridaj objekt `brand`:
    ```ts
    brand: {
      primary: "hsl(var(--brand-primary))",
      secondary: "hsl(var(--brand-secondary))",
    }
    ```

- [x] **Krok 1.3: Nastavenie fontu a metadát**
  - Otvor `app/layout.tsx`.
  - Uisti sa, že importuješ font `Inter` z `next/font/google` a je aplikovaný na `<body>` tag.
  - V objekte `metadata` nastav:
    - `title`: "Colorplus | Profesionálne maliarske práce pre B2B"
    - `description`: "Spoľahlivý partner pre developerov, správcov budov a logistické parky."

- [x] **Krok 1.4: Kontrola a ukončenie fázy**
  - Spusti `npm run dev` (ak ešte nebeží) a over, či sa stránka zobrazí bez chýb.
  - Zaškrtni túto úlohu v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 2.