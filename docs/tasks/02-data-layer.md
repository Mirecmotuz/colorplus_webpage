# Fáza 2: Dátová vrstva a Typy

## 🎯 Cieľ fázy
Definovať striktnú TypeScript štruktúru pre obsah webu a pripraviť súbor `lib/data.ts`, ktorý bude slúžiť ako jediný zdroj pravdy (SSOT) pre služby, referencie a FAQ.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 2.1: Vytvorenie TypeScript typov**
  - Vytvor priečinok `types/` a v ňom súbor `index.ts`.
  - Definuj a exportuj nasledujúce rozhrania (interfaces):
    - `Service`: (id, slug, title, description, iconName, longDescription)
    - `Project`: (id, slug, title, client, year, description, imagePath, category)
    - `FAQ`: (id, question, answer)

- [ ] **Krok 2.2: Inicializácia dátového úložiska**
  - Vytvor priečinok `lib/` a v ňom súbor `data.ts`.
  - Importuj typy z `@/types`.
  - Vytvor a exportuj konštanty: `SERVICES`, `PROJECTS`, `FAQ_ITEMS`.

- [x] **Krok 2.3: Naplnenie ukážkovými B2B dátami**
  - Do `SERVICES` pridaj aspoň 3 položky (napr. "Maľovanie priemyselných hál", "Nátery oceľových konštrukcií", "Fasádne systémy pre administratívne budovy").
  - Do `PROJECTS` pridaj aspoň 2 ukážkové referencie s logistickým kontextom.
  - Do `FAQ_ITEMS` pridaj 3 otázky zamerané na B2B (napr. o certifikácii, bezpečnosti práce BOZP a časových rámcoch veľkých projektov).
  - Použi profesionálny, vecný tón vhodný pre firmu Colorplus.

- [x] **Krok 2.4: Kontrola typovej bezpečnosti**
  - Uisti sa, že všetky exportované konštanty striktne dodržiavajú definované interface.
  - Skontroluj, či sú importy v `lib/data.ts` správne nasmerované na `@/types`.
  - Zaškrtni túto úlohu v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 3.