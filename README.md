# Generátor návodu ve formátu PDF pro přípravu na dlouhodobý výpadek elektrického proudu
Tento projekt byl vytvořen jako součást semestrální práce předmětu KIV/ZIM FAV ZČU.
Jeho cílem je vytvořit webovou stránku, která seznámí čtenáře s problémem blackoutu. 

Pracuje nad velkou množinou dat, na základě dotazníku z těchto dat vybírá informace důležité pro daného čtenáře. Tyto informace mu poté ve vhodné podobě představuje, také umožňuje stažení výsledku (PDF). 

Cílem projektu není předat hotový produkt, ale poskytnout inspiraci a možný základ dalšího vývoje.

## Autoři
- Martin Vacek -- vedoucí, řízení projektu, dokumentace
- Daniel Sibolerski -- implementace, rešerše, brainstorming
- Jan Gabriel Feřstek -- implementace, rešerše, brainstorming
- Jáchym Holeček -- tvorba dotazníků, rešerše, brainstorming, myšlenková mapa
- Eliška Hosteková -- tvorba dotazníků, rešerše, brainstorming, myšlenková mapa
- Jindřich Reichl -- rešerše, brainstorming
- Marek Ondriáš -- rešerše, brainstorming
- Martin Opelka -- dokumentace, rešerše, brainstorming
- Miroslav Brož -- rešerše, brainstorming
- Vadim Vladov -- rešerše, brainstorming

## Základní popis funkčnosti

**Hlavní stránka**
Po příchodu na web se uživatel dostane na domovskou stránku, která ho seznámí s projektem a umožní mu začít dotazník.

**Rozdělení podle profesí**
Uživatel se dostane na stránku, kde vybere svou profesi. Poté je přesměrován na příslušný dotazník.

**Dotazník**
Zobrazí se první otázka. Po zvolení odpovědí na všechny otázky uživatel klikne na tlačítko "Dokončit dotazník".

**Výsledky**
Personalizovaný text s doporučeními, jak se chovat během blackoutu (na základě uživatelových odpovědí)
Seznam věcí k přípravě (checklist)
Možnost tisku nebo stažení výsledku jako PDF

## Spuštění projektu

Projekt je tvořen v React frameworku (Vite).

Všechny příkazy se spouští ve složce `app/`:

    cd app

**Instalace závislostí:**
    `npm install`

**Vývojářský režim:**
    `npm run dev`

**Produkční build:**
    `npm run build`

**Náhled produkční verze:**
    `npm run preview`

**Backend pro generování PDF:**
Stažení výsledku jako PDF vyžaduje běžící server (výchozí adresa `http://localhost:3001`, Vite na něj přesměrovává požadavky `/api`). Spouští se v samostatném terminálu:

    cd app/server
    npm install
    npm start

Podrobnosti v [app/server/README.md](app/server/README.md).

## Struktura projektu

Kód aplikace je ve složce `app/`, dokumentace semestrální práce (LaTeX) ve složce `doc/`.

- **`app/data/`** - Data pro jednotlivé dotazníky (json)

- **`app/dist/`** - Produkční build (generuje se při `npm run build`)

- **`app/node_modules/`** - Nainstalované npm balíčky

- **`app/public/`** - Statické soubory (obrázky, fonty, atd.)

- **`app/server/`** - Backend server pro generování PDF

- **`app/frontend/`** - Hlavní zdrojový kód aplikace
    - **`atoms/`** - Atomické komponenty (button, select, atd.)
    - **`components/`** - React komponenty (formuláře, atd.)
    - **`css/`** - CSS/styling soubory
    - **`pages/`** - Stránky aplikace
    - **`types/`** - TypeScript typy

- **`app/package.json`** - Konfigurace projektu a seznam závislostí

- **`app/vite.config.ts`** - Konfigurace Vite build tool

## Struktura dat

Z popisu projektu i způsobu práce uživatele na webu je patrné, že bylo nutné technicky propojit obsah výsledného dokumentu s otázkami dotazníku. To je zajištěno pomocí jednotné JSON struktury. Tento formát umožňuje navázat jednotlivé odstavce textu na konkrétní otázky prostřednictvím jejich ID. Každá otázka obsahuje nabídku odpovědí a každá odpověď odkazuje na jeden či více odstavců, které se mají zobrazit ve výsledném dokumentu, pokud si uživatel danou odpověď zvolí. Díky tomu dochází k personalizaci výsledného obsahu.

JSON struktura navíc umožňuje definovat i odstavce, které se ve výsledném dokumentu zobrazí vždy – ty jsou označeny atributem "default". Lze tak nezávisle na konkrétním obsahu vytvářet libovolnou množinu textových odstavců, otázek i jejich propojení. Je však nutné, aby byla vazba přes ID nastavena správně, protože aplikace její správnost nekontroluje.

Data jsou organizována v JSON formátu, kde každý soubor představuje jeden dotazník a zároveň odpovídající obsah výsledného dokumentu (podle jednotlivých profesí). JSON se skládá ze dvou hlavních částí:

- **`sections`** – obsahují text výsledného dokumentu i otázky dotazníku
- **`checklists`** – představují seznam položek či pomůcek, které by si měl čtenář předem připravit

Níže je uveden popis struktury JSON a jejího použití:
```JSON
{
  "sections": [         - pole sekcí 
    {
      "id": 1000,       - id sekcí, začíná se na 1000, každá další je o tisíc více (1000, 2000, 3000 ...)
      "title": "",      - název sekce
      "keywords": [],   - klíčová slova pro danou sekci
      "text": "",       
      "subsections": [  - pole odstavců uvnitř sekce
        {
          "id": 1001,       - každý odstavec musí mít své id, to se rovná id celé sekce + počtu odstavců (1001, 1002, 1003 ...)
          "default": false, - true/false, zda se má sekce zobrazit vždy bez ohledu na odpovědi v dotazníku
          "title": "",      - nadpis odstavce
          "text": []        - pole textu odstavce, mezi jednotlivými prvky bude vloženo odřádkování
        }
      ],
      "questions": [    - pole otázek
        {
          "id": 1,      - id otázky (1, 2, 3 ...)
          "text": "",   - text otázky v dotazníku
          "answers": [  - pole odpovědí
            {   
              "text": "",   - text odpovědi
              "corSubsections": []  - pole id odstavců, které se mají zobrazit pokud je zvolena tato odpověď (1001 ...)
            }
          ]
        }
      ]
    }
  ],
  "checklists": [   - pole seznamů
    {
      "id": 1,      - id seznamu (1, 2, 3 ...)
      "title": "",  - nadpis seznamu
      "items": [""] - pole bodů seznamu
    }
  ]
}
```
