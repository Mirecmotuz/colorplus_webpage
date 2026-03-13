# Fáza 4: Globálny Layout (Navbar a Footer)

## 🎯 Cieľ fázy
Vytvoriť základnú navigačnú a informačnú kostru webu Colorplus. Zahrnieme responzívny lepkavý (sticky) Navbar a profesionálny B2B Footer. 
**Striktné pravidlo pre túto fázu:** Všetok dizajn musí byť "Mobile-First". Základné Tailwind triedy musia definovať mobilné zobrazenie a až prefixy (`md:`, `lg:`) definujú desktop.

## 📋 Úlohy pre agenta (postupne odškrtávaj `[x]`)

- [x] **Krok 4.1: Vytvorenie zložky pre Layout komponenty**
  - Vytvor v projekte priečinok `components/layout/`.
  - V tomto priečinku vytvor dva súbory: `Navbar.tsx` a `Footer.tsx`.

- [x] **Krok 4.2: Kódovanie Mobile-First Navbaru**
  - Otvor `Navbar.tsx` a nakóduj navigačný panel.
  - **Rozloženie:** Musí byť prilepený k hornému okraju (`sticky top-0 z-50 w-full bg-white border-b`).
  - **Logo (vľavo):** Vytvor dočasný zástupný znak: `<Link href="/"><span className="text-xl font-bold text-brand-primary">Colorplus</span></Link>`.
  - **Desktop Menu (skryté na mobile):** Vytvor odkazy (`/`, `/sluzby`, `/referencie`, `/o-nas`, `/kontakt`). Použi triedy `hidden md:flex md:gap-6` aby sa zobrazili len na väčších obrazovkách.
  - **Mobilné Menu (viditeľné len na mobile):** Použi ikonu "Menu" (z `lucide-react`) zobrazenú cez `md:hidden`. Po kliknutí na ikonu sa musí rozbaliť mobilné menu (môžeš použiť jednoduchý state alebo shadcn `Sheet` komponent, ak je nainštalovaný).

- [x] **Krok 4.3: Kódovanie B2B Footera s responzivitou**
  - Otvor `Footer.tsx` a nakóduj tmavú pätičku (pozadie `bg-brand-primary` a biely text).
  - **Mobilný layout (základ):** Nastav stĺpce tak, aby sa na mobile ukladali pod seba (`flex flex-col gap-8`).
  - **Desktop layout:** Pridaj prefix pre zobrazenie vedľa seba (`md:flex-row md:justify-between`).
  - Rozdeľ obsah do 3 logických blokov:
    - **Blok 1 (O nás):** Krátky popis Colorplus a logo.
    - **Blok 2 (Rýchle odkazy):** Linky na Služby a Referencie.
    - **Blok 3 (Kontakt):** Dummy adresa (napr. "Priemyselná zóna, Bratislava"), dummy email a dummy telefón. Na mobile daj tento blok na viditeľnejšie miesto.

- [x] **Krok 4.4: Integrácia do globálneho rozloženia**
  - Otvor súbor `app/layout.tsx`.
  - Importuj vytvorený `Navbar` a `Footer`.
  - Obaľ `children` v `<body>` tagu takto, aby bol obsah roztiahnutý na celú výšku: 
    `<div className="flex min-h-screen flex-col"><Navbar /> <main className="flex-1">{children}</main> <Footer /></div>`

- [x] **Krok 4.5: Kontrola a ukončenie fázy**
  - Zaškrtni túto úlohu `[x]` v tomto súbore aj v hlavnom `README.md` v roote projektu.
  - **STOP.** Čakaj na pokyn od používateľa pre štart Fázy 5.