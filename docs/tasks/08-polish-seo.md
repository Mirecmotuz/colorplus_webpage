# Fáza 8: Finálne úpravy, SEO a Error/Loading stavy

## 🎯 Cieľ fázy
Zabezpečiť technickú dokonalosť webu. Pridať statické aj dynamické SEO metadáta pre lepšiu viditeľnosť v Google, ošetriť chybové a načítavacie stavy podľa našich B2B pravidiel a vytvoriť reprezentatívnu 404 stránku.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 8.1: Statické a Dynamické SEO Metadáta**
  - Otvor `app/o-nas/page.tsx`, `app/kontakt/page.tsx`, `app/sluzby/page.tsx` a `app/referencie/page.tsx`.
  - Do každého z týchto súborov pridaj a exportuj konštantu `metadata` (typu `Metadata` z `next`). Nastav relevantný `title` (napr. "Naše služby | Colorplus") a `description`.
  - Otvor `app/referencie/[slug]/page.tsx`. Tu odstráň statické metadáta (ak sú) a nahraď ich exportovaním asynchrónnej funkcie `generateMetadata({ params })`. Táto funkcia musí vyhľadať projekt v `PROJECTS` a vrátiť objekt, kde `title` bude obsahovať názov projektu a `description` jeho krátky popis.

- [x] **Krok 8.2: Implementácia Loading stavov (Skelety)**
  - Vytvor súbor `app/referencie/loading.tsx`.
  - Využi v ňom komponent `<Skeleton />` zo `shadcn/ui`. Vytvor grid (zodpovedajúci dizajnu z Fázy 7) a do neho umiestni 6 `Skeleton` kariet, ktoré budú reprezentovať načítavanie referencií.
  - Vytvor súbor `app/sluzby/loading.tsx` s podobným skeletovým layoutom prispôsobeným pre zoznam služieb.

- [ ] **Krok 8.3: Globálny Error handling (B2B štandard)**
  - Vytvor súbor `app/error.tsx`. Na prvý riadok musíš pridať `"use client";`.
  - Komponent musí prijímať props `{ error, reset }`.
  - Dodržuj striktné pravidlo z `.cursor/rules`: Zobraz formálnu hlášku: *"Nepodarilo sa načítať dáta. Prosím, skúste stránku obnoviť alebo nás kontaktujte priamo."*
  - Pridaj tlačidlo zo `shadcn/ui` (Button), ktoré po kliknutí zavolá funkciu `reset()`.

- [x] **Krok 8.4: Vlastná 404 stránka (Not Found)**
  - Vytvor súbor `app/not-found.tsx`.
  - Nakóduj čistú stránku vycentrovanú na stred obrazovky (`min-h-[60vh] flex flex-col items-center justify-center`).
  - Pridaj veľký nadpis "404 - Stránka nebola nájdená", text "Hľadaný obsah už pravdepodobne neexistuje alebo bola zadaná zlá adresa." a primárne tlačidlo s odkazom (`<Link href="/">`) "Späť na hlavnú stránku".

- [x] **Krok 8.5: Finálny Build test**
  - Spusti v termináli príkaz `npm run build`.
  - Skontroluj, či build prebehne bez TypeScript chýb, bez linting chýb a či sa statické cesty (najmä dynamické referencie z Fázy 7) vygenerovali správne.
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Vypíš do chatu: "Projekt Colorplus je kompletne inicializovaný a pripravený na nasadenie."