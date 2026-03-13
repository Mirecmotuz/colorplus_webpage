# Fáza 7: Portfólio a Referencie (Dynamické trasy)

## 🎯 Cieľ fázy
Vytvoriť prehľadnú stránku všetkých referencií (`/referencie`) a nastaviť dynamické routovanie v Next.js pre detail každého projektu (`/referencie/[slug]`).
**Striktné pravidlo:** Využi dáta z `lib/data.ts`. Zabezpeč, aby sa pri kliknutí na projekt otvorila jeho vlastná, plnohodnotná podstránka.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 7.1: Prehľadová stránka Referencií (`/referencie`)**
  - Vytvor priečinok `app/referencie/` a v ňom súbor `page.tsx`.
  - Importuj pole `PROJECTS` z `@/lib/data`.
  - Vytvor hlavný nadpis (H1) "Naše realizované B2B projekty".
  - Zobraz zoznam projektov pomocou `Card` komponentov v responzívnej CSS Grid mriežke (1 stĺpec mobil, 2-3 stĺpce desktop).
  - Každá karta projektu musí obsahovať:
    - Zástupný obrázok (použi šedý obdĺžnik s textom alebo Next.js `<Image>` s placeholderom).
    - Nadpis projektu (`title`).
    - Klienta (`client`) a Rok (`year`) zobrazené napríklad pomocou komponentu `Badge`.
    - Tlačidlo alebo odkaz (použi komponent `<Link>` z `next/link`): "Zobraziť detail projektu", ktoré smeruje na `/referencie/${project.slug}`.

- [x] **Krok 7.2: Dynamická podstránka Projektu (`/referencie/[slug]`)**
  - Vytvor podpriečinok `app/referencie/[slug]/` a v ňom súbor `page.tsx`.
  - **Dôležité pre Next.js App Router:** Táto stránka prijíma `params` (kde sa nachádza `slug`).
  - V komponente vyhľadaj konkrétny projekt v poli `PROJECTS` na základe `params.slug` (`PROJECTS.find(p => p.slug === params.slug)`).
  - Ak projekt neexistuje, použi funkciu `notFound()` z `next/navigation`.
  - Ak projekt existuje, nakóduj jeho detailnú stránku:
    - Veľký nadpis (H1) s názvom projektu.
    - Sekciu "Detaily realizácie" (Klient, Rok, Kategória).
    - Dlhý popisný text (`description`).
    - Tlačidlo "Späť na všetky referencie" (smerujúce na `/referencie`).

- [ ] **Krok 7.3: Statické generovanie trás (generateStaticParams)**
  - Aby bola aplikácia rýchla a SEO friendly, do súboru `app/referencie/[slug]/page.tsx` pridaj a exportuj funkciu `generateStaticParams()`.
  - Táto funkcia musí vrátiť pole objektov so všetkými dostupnými slugmi: `return PROJECTS.map((project) => ({ slug: project.slug }));`.

- [x] **Krok 7.4: Kontrola a ukončenie fázy**
  - Otvor stránku `/referencie` a skontroluj, či sa karty projektov správne zobrazujú a zalamujú na mobile.
  - Klikni na "Zobraziť detail projektu" pri ľubovoľnej referencii a over, či ťa to presmeruje na správnu URL (napr. `/referencie/logisticke-centrum-alfa`) a či sa zobrazia detaily.
  - Otestuj aj neexistujúcu URL (napr. `/referencie/neexistuje`), aby si overil, že zafunguje `notFound()`.
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Čakaj na pokyn od používateľa pre štart finálnej Fázy 8.