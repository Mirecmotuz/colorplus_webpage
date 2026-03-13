# Fáza 6: Dynamické Služby a FAQ

## 🎯 Cieľ fázy
Vytvoriť prehľadnú stránku Služieb (`/sluzby`), ktorá dynamicky naťahuje dáta zo súboru `lib/data.ts`. Na spodnú časť stránky implementovať sekciu FAQ pomocou `shadcn/ui` komponentu Accordion.
**Striktné pravidlo:** Mobile-First dizajn. Dáta sa nesmú "hardcodovať" do `.tsx` súboru, musia sa mapovať z importovaného poľa.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 6.1: Vytvorenie štruktúry stránky Služieb**
  - Vytvor priečinok `app/sluzby/` a v ňom súbor `page.tsx`.
  - Importuj pole `SERVICES` a `FAQ_ITEMS` z `@/lib/data`.
  - Vytvor základnú kostru stránky s hlavným nadpisom (H1): "Naše B2B maliarske služby" a krátkym úvodným textom.

- [x] **Krok 6.2: Vykreslenie zoznamu Služieb (Grid)**
  - Pod úvodný text vytvor CSS Grid kontajner. 
  - **Responzivita:** Na mobile 1 stĺpec (`grid grid-cols-1`), na tablete 2 stĺpce (`md:grid-cols-2`), na veľkom desktope 3 stĺpce (`lg:grid-cols-3`), s medzerami `gap-6` alebo `gap-8`.
  - Pomocou funkcie `.map()` preiteruj pole `SERVICES`.
  - Pre každú službu použi komponent `Card` zo `shadcn/ui` (`Card`, `CardHeader`, `CardTitle`, `CardContent`).
  - Zobraz názov služby, ikonu (ak je v dátach definovaná, použi `lucide-react`) a podrobný popis (`longDescription` alebo `description`).

- [x] **Krok 6.3: Implementácia FAQ sekcie**
  - V spodnej časti stránky `/sluzby` vytvor novú sekciu s nadpisom (H2): "Často kladené otázky (FAQ)".
  - Importuj a použi komponent `Accordion` zo `shadcn/ui` (`Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`).
  - Pomocou funkcie `.map()` preiteruj pole `FAQ_ITEMS` a vygeneruj pre každú otázku jeden `AccordionItem`.

- [x] **Krok 6.4: Kontrola a ukončenie fázy**
  - Otvor stránku `/sluzby` v prehliadači a otestuj:
    - Zalamovanie kariet služieb pri zmene šírky okna (mobil vs. desktop).
    - Funkčnosť rozbaľovania a zbaľovania FAQ otázok (Accordion).
  - Skontroluj, či sa v konzoli neobjavujú React "key" warningy pri mapovaní (každý mapovaný element musí mať unikátny `key={item.id}`).
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 7.