# Fáza 5: Statické podstránky (Domov, O nás, Kontakt)

## 🎯 Cieľ fázy
Zostaviť hlavné statické stránky webu s využitím nainštalovaných `shadcn/ui` komponentov. 
**Striktné pravidlo:** Aplikovať prístup "Mobile-First". Každá sekcia musí byť perfektne použiteľná na mobiloch (prvky pod sebou) a logicky rozložená na desktope.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 5.1: Úprava Domovskej stránky (`app/page.tsx`)**
  - Otvor `app/page.tsx` a nahraď dočasný obsah plnohodnotnou B2B Hero sekciou.
  - **Hero Sekcia:**
    - Hlavný nadpis (H1): "Profesionálne maliarske práce pre komerčné a priemyselné objekty" (veľký, tučný text, farba `text-brand-primary`).
    - Podnadpis (p): "Sme Colorplus. Spoľahlivý partner pre developerov, správcov budov a logistické centrá."
    - **Call-to-Action (CTA) tlačidlá:** Pridaj dve tlačidlá zo `shadcn/ui`.
      - 1. "Nezáväzná cenová ponuka" (primárny variant).
      - 2. "Naše referencie" (outline alebo sekundárny variant).
      - **Responzivita tlačidiel:** Na mobile pod sebou na celú šírku (`flex flex-col w-full gap-4`), na desktope vedľa seba (`sm:flex-row sm:w-auto`).
  - **Rýchle výhody (Benefits):** Pod Hero sekciu pridaj 3 stĺpce s ikonami (z `lucide-react`), napr. Rýchlosť, Kvalita, Kapacity. Na mobile 1 stĺpec (`grid-cols-1`), na desktope 3 stĺpce (`md:grid-cols-3`).

- [x] **Krok 5.2: Vytvorenie stránky O nás (`app/o-nas/page.tsx`)**
  - Vytvor priečinok `app/o-nas/` a súbor `page.tsx`.
  - Vytvor jednoduchú, dobre čitateľnú obsahovú stránku s nadpisom "O spoločnosti Colorplus".
  - Rozdeľ text do logických odsekov (História, Naše hodnoty, Prečo si vybrať nás pre veľké projekty). 
  - Použi úzky, na stred zarovnaný kontajner pre lepšiu čitateľnosť textu (napr. `max-w-3xl mx-auto`).

- [x] **Krok 5.3: Vytvorenie stránky Kontakt (`app/kontakt/page.tsx`)**
  - Vytvor priečinok `app/kontakt/` a súbor `page.tsx`.
  - Vytvor grid layout: na mobile 1 stĺpec (`grid-cols-1`), na desktope 2 stĺpce (`md:grid-cols-2`, `gap-8`).
  - **Poradie v DOM (Dôležité pre mobil):**
    - **1. Firemná vizitka (Informácie):** Umiestni ju v kóde ako prvú, aby ju mobilní používatelia videli hneď. Obsahuje: Názov firmy, Dummy IČO/DIČ, Adresa, Email, Telefón. Použi komponent `Card` zo `shadcn/ui`.
    - **2. Kontaktný formulár:** Umiestni ho ako druhý. Použi `shadcn/ui` komponenty (`Input`, `Textarea`, `Button`). Formulár bude obsahovať polia: Meno/Firma, Email, Telefón a Správa.
  
- [x] **Krok 5.4: Kontrola a ukončenie fázy**
  - Preklikaj sa v prehliadači cez menu na všetky tri stránky (`/`, `/o-nas`, `/kontakt`).
  - Zmenši okno prehliadača a over, či sa prvky správne zalamujú (najmä vizitka vs. formulár na Kontakt stránke a tlačidlá na Domovskej stránke).
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md`.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 6.