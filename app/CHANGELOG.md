# Implementace výběru cílové skupiny

## Přehled změn

Implementace systému výběru cílové skupiny před vyplněním dotazníku. Uživatel nyní musí nejprve vybrat, zda je běžný občan, učitel nebo obchodník, a poté se mu zobrazí dotazník příslušný jeho skupině.

## Struktura cílových skupin

### Datové soubory

-   `data/sections_common.json` - Společná sekce "Blackout" zobrazovaná v každých výsledcích
-   `data/sections_obcan.json` - Dotazník pro běžné občany
-   `data/sections_ucitel.json` - Dotazník pro učitele
-   `data/sections_obchodnik.json` - Dotazník pro obchodníky

### Nové komponenty

#### `src/types/targetGroups.d.ts`

Definice typů a konstant pro cílové skupiny:

-   `TargetGroupId`: "obcan" | "ucitel" | "obchodnik"
-   `TARGET_GROUPS`: Pole obsahující všechny dostupné cílové skupiny s ID, názvem a popisem

#### `src/pages/TargetGroupSelection.tsx`

Nová stránka pro výběr cílové skupiny. Zobrazuje tři tlačítka pro výběr mezi běžným občanem, učitelem a obchodníkem.

### Upravené komponenty

#### `src/App.tsx`

Aktualizované routy:

-   `/questionnaire` - Výběr cílové skupiny (TargetGroupSelection)
-   `/questionnaire/:targetGroupId` - Konkrétní dotazník podle zvolené skupiny
-   `/results` - Výsledky dotazníku

#### `src/pages/Questionnaire.tsx`

-   Dynamické načítání dat podle zvoleného `targetGroupId` z URL parametrů
-   Zobrazení názvu zvolené cílové skupiny jako podnadpisu
-   Automatické přesměrování na výběr skupiny, pokud není ID validní

#### `src/components/Form.tsx`

-   Změna z přímého importu `sections.json` na přijímání dat pomocí props
-   Props `sectionsData` obsahuje data specifická pro danou cílovou skupinu

#### `src/pages/Results.tsx`

-   Import a zobrazení společných sekcí ze `sections_common.json`
-   Společné sekce se zobrazují vždy na začátku výsledků
-   Následují sekce vybrané na základě odpovědí v dotazníku

## Tok aplikace

1. Uživatel klikne na "Začít" na hlavní stránce
2. Je přesměrován na `/questionnaire` (výběr cílové skupiny)
3. Vybere svou cílovou skupinu (např. "Běžný občan")
4. Je přesměrován na `/questionnaire/obcan`
5. Vyplní dotazník specifický pro svou skupinu
6. Zobrazí se nadpis "Běžný občan" jako podnadpis
7. Po dokončení dotazníku vidí výsledky s:
    - Společnými sekcemi (Co je blackout, Proč se připravit, atd.)
    - Sekcemi vybranými na základě jeho odpovědí

## Generické řešení

Systém je navržen tak, aby bylo snadné přidat další cílové skupiny:

1. Vytvořte nový soubor `data/sections_nova_skupina.json`
2. Přidejte novou skupinu do `TARGET_GROUPS` v `src/types/targetGroups.d.ts`
3. Systém automaticky začne podporovat novou skupinu

## Design

Design zůstal nezměněn, pouze byl přidán:

-   Nová stránka pro výběr cílové skupiny se stejným stylem jako dotazník
-   Podnadpis s názvem zvolené cílové skupiny v Questionnaire komponentě
