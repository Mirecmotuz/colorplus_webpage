# Fáza 3: UI Knižnica a shadcn/ui

## 🎯 Cieľ fázy
Nainštalovať a nakonfigurovať `shadcn/ui` v ostrejšom štýle New York (vhodnom pre B2B) a pripraviť základnú sadu komponentov vrátane formulárových a loading prvkov pre výstavbu webu Colorplus.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 3.1: Inicializácia shadcn/ui**
  - Spusti v termináli: `npx shadcn@latest init`
  - Pri konfigurácii zvoľ tieto hodnoty:
    - Style: **New York**
    - Base color: **Slate**
    - CSS variables: **Yes**

- [x] **Krok 3.2: Inštalácia potrebných B2B komponentov**
  - Nainštaluj naraz nasledujúcu sadu komponentov spustením príkazu:
  - `npx shadcn@latest add button card accordion badge skeleton form input textarea label`
  - *(Poznámka: `label` sa väčšinou inštaluje automaticky s formulármi, ale pre istotu ho uvádzame explicitne).*

- [ ] **Krok 3.3: Ochrana a integrácia B2B farieb**
  - Skontroluj súbor `app/globals.css`. Inicializácia shadcn/ui pravdepodobne prepísala alebo pridala nové CSS premenné (napr. `--primary`).
  - Uisti sa, že tvoje premenné `--brand-primary` a `--brand-secondary` z Fázy 1 zostali zachované.
  - Namapuj hlavnú farbu shadcn komponentov na našu brandovú farbu (napríklad zmeň hodnotu shadcn premennej `--primary` na hodnotu `--brand-primary`, aby tlačidlá automaticky chytili tmavomodrú farbu Colorplus).

- [x] **Krok 3.4: Kontrola a ukončenie fázy**
  - Skontroluj, či sa v zložke `components/ui/` úspešne vygenerovali `.tsx` súbory pre všetky inštalované komponenty.
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md` v koreňovom adresári.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 4.