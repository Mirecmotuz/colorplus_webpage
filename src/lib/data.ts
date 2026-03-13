import type { Service, Project, FAQ } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "1",
    slug: "malovanie-priemyselnych-hal",
    title: "Maľovanie priemyselných hál",
    description:
      "Komplexné maľovacie práce v priemyselných priestoroch vrátane vysokých hál a skladov.",
    iconName: "Warehouse",
    longDescription:
      "Ponúkame kompletné maľovacie práce pre priemyselné haly a skladové priestory. Máme skúsenosti s realizáciou projektov vo výškach až 15 m, používame vysokoefektívne systémy a dodržiavame termíny aj pri rozsiahlych zakázkach.",
  },
  {
    id: "2",
    slug: "natery-ocelovych-konstrukcii",
    title: "Nátery oceľových konštrukcií",
    description:
      "Protektívne a estetické nátery oceľových konštrukcií s dôrazom na dlhodobú odolnosť.",
    iconName: "Settings",
    longDescription:
      "Špecializujeme sa na povrchové úpravy oceľových konštrukcií v logistických parkoch, výrobných halách a administratívnych budovách. Aplikujeme antikorózné podklady, interiérové aj exteriérové systémy s certifikovanými materiálmi.",
  },
  {
    id: "3",
    slug: "fasadne-systemy-pre-administrativne-budovy",
    title: "Fasádne systémy pre administratívne budovy",
    description:
      "Profesionálne fasádne nátory a úpravy pre komerčné a administratívne objekty.",
    iconName: "Building2",
    longDescription:
      "Realizujeme fasádne systémy pre developerov a správcov budov. Ponúkame tepelnoizolačné omítkové systémy, silikátové a akrylátové nátery s garanciou kvality a dlhej životnosti.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    slug: "logisticky-park-bratislava",
    title: "Logistický park Bratislava – D3",
    client: "Súkromný developer",
    year: 2024,
    description:
      "Kompletné maľovacie práce v novostavbe logistickej haly s rozlohou 12 000 m². Vykonávali sme interiérové nátory stien, stropov a oceľových konštrukcií v termíne 6 týždňov.",
    imagePath: "/projects/logisticky-park-bratislava.svg",
    category: "logistika",
    longDescription:
      "Projekt realizovaný v novej logistickej hale v areáli D3. Maliarske práce prebehli v koordinácii s inými profesiami po dokončení hrubej stavby. Pokryli sme interiérové nátory stien, stropov a oceľových nosníkov v celom objekte. Termín bol dodržaný v plnom rozsahu.",
    scope: [
      "Interiérové nátory stien",
      "Nátory stropov",
      "Antikorózne nátery oceľových konštrukcií",
      "Príprava povrchov",
    ],
    specs: { area: "12 000 m²", duration: "6 týždňov", buildings: 1 },
    images: [
      "/projects/galeria/logisticky-park-1.svg",
      "/projects/galeria/logisticky-park-2.svg",
      "/projects/galeria/logisticky-park-3.svg",
    ],
    challenges: [
      {
        challenge:
          "Koordinácia s paralelnými profesiami a dodržanie termínu 6 týždňov.",
        solution:
          "Vytvorili sme detailný harmonogram fáz a pravidelne konzultovali postupy s investítorom. Presunuli sme tímy podľa uvoľnených zón.",
      },
      {
        challenge:
          "Maľovanie vo výškach v priestore haly s výškou stropu až 12 m.",
        solution:
          "Použili sme certifikované výškove plošiny a mobilné lešenia. Všetci pracovníci absolvovali BOZP kontrolu pred začiatkom prác.",
      },
    ],
  },
  {
    id: "2",
    slug: "skladovy-komplex-nitra",
    title: "Skladový komplex Nitra – Phase 2",
    client: "Správca komerčných nehnuteľností",
    year: 2023,
    description:
      "Exteriérové a interiérové nátory troch skladových budov s celkovou plochou 8 500 m². Zahŕňalo antikorózne ošetrenie oceľových konštrukcií a fasádne úpravy.",
    imagePath: "/projects/skladovy-komplex-nitra.svg",
    category: "logistika",
    longDescription:
      "Projekt Phase 2 zahŕňal tri samostatné skladové budovy v logistickom parku Nitra. Práce prebiehali súčasne s inými profesiami, čo vyžadovalo presnú koordináciu. Realizovali sme exteriérové nátery fasád, interiérové nátory priestorov a antikorózne ošetrenie oceľových konštrukcií vrátane nosníkov a stĺpov.",
    scope: [
      "Exteriérové nátery fasád",
      "Interiérové nátory priestorov",
      "Antikorózne ošetrenie oceľových konštrukcií",
    ],
    specs: { area: "8 500 m²", duration: "5 týždňov", buildings: 3 },
    images: [
      "/projects/galeria/skladovy-komplex-1.svg",
      "/projects/galeria/skladovy-komplex-2.svg",
      "/projects/galeria/skladovy-komplex-3.svg",
    ],
    challenges: [
      {
        challenge:
          "Súčasná realizácia troch budov s rôznym stupňom dokončenia.",
        solution:
          "Rozdelili sme projekt na tri fázy podľa pripravenosti jednotlivých objektov. Jeden hlavný koordinátor riadil všetky tri staveniská.",
      },
      {
        challenge:
          "Exteriérové nátery v jesennom období – nižšie teploty a vlhkosť.",
        solution:
          "Použili sme materiály schválené pre nízke teploty (min. 5 °C) a sledovali sme meteorologickú predpoveď. Prioritizovali sme interiérové práce pri nepriaznivom počasí.",
      },
    ],
  },
];

export const FAQ_ITEMS: FAQ[] = [
  {
    id: "1",
    question:
      "Aké certifikácie a overenia kvality má firma Colorplus pre B2B projekty?",
    answer:
      "Disponujeme certifikáciami ISO 9001 pre management kvality a dodržiavame normy pre maľovacie a natieračské práce. Pri väčších zakázkach poskytujeme dokumentáciu o materiáloch, protokoly o skúškach a záručné listy podľa požiadaviek investorov.",
  },
  {
    id: "2",
    question:
      "Ako riešite bezpečnosť práce (BOZP) na stavbách a pri práci vo výškach?",
    answer:
      "BOZP má u nás najvyššiu prioritu. Všetci pracovníci absolvujú pravidelný výcvik, používame certifikované zariadenia pre prácu vo výškach a pri každom projekte vystavujeme bezpečnostný plán. Kooperujeme so zdravotne zameranými firmami a dodržiavame všetky platné predpisy.",
  },
  {
    id: "3",
    question:
      "Aký je typický časový rámec pre veľké maľovacie projekty (logistické haly, priemysel)?",
    answer:
      "Pri väčších projektoch spravidla plánujeme 4–8 týždňov podľa rozsahu a podmienok na stavenisku. Termíny koordinujeme s hlavným zhotoviteľom a investorom, aby sme minimalizovali kolízie s inými profesiami. Pri urgentných zakázkách dokážeme mobilizovať viac tímov.",
  },
];
