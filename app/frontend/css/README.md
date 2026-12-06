# Přehled Design Systému

---

## Design Systém - BLACKOUT PDF GENERATOR

Tento design systém poskytuje **konzistentní a přístupné světlé téma** pro celou aplikaci.

---

## Barevná Paleta (5 Barev)

| CSS Proměnná         | Hodnota   | Název a Použití                         |
| :------------------- | :-------- | :-------------------------------------- |
| `--primary-color`    | `#4A90E2` | **Jemná Modrá** - Primární akce, odkazy |
| `--secondary-color`  | `#6B7280` | **Neutrální Šedá** - Sekundární prvky   |
| `--accent-color`     | `#10B981` | **Svěží Zelená** - Stavy úspěchu        |
| `--background-color` | `#F9FAFB` | **Světle Šedá** - Pozadí stránky        |
| `--surface-color`    | `#FFFFFF` | **Bílá** - Karty, plochy                |

### Použití Barev

-   **Primární Barva:** Hlavní výzvy k akci (CTA), primární tlačítka, důležité odkazy
-   **Sekundární Barva:** Tlačítka navigace, sekundární akce
-   **Akcentní Barva:** Zprávy o úspěchu, stavy dokončení
-   **Pozadí:** Pozadí stránky, oblasti s nízkým kontrastem
-   **Surface:** Karty, zvýšený obsah

---

## Struktura Souborů

-   **`index.css`:** Globální proměnné, základní styly, animace
-   **`App.css`:** Sdílená rozvržení, společné komponenty napříč stránkami
-   **`Home.css`:** Styly specifické pro domovskou stránku
-   **`Form.css`:** Styly pro stránku dotazníku/formuláře
-   **`Results.css`:** Styly pro stránku výsledků
-   **`Utilities.css`:** Další utilitární komponenty (karty, odznaky, upozornění, mřížka)
-   **`Atoms.css`:** Pomocné utilitární třídy (mezery apod.)
-   **`Nav.css`:** Styly navigace na stránce výsledků (`ResultsNav`)
-   **`../atoms/AtomsSx.js`:** Styly `sx` komponent MUI (ne CSS, používá `sx` props s povědomím o tématu)

---

## Principy Designu

-   Světlé téma s **jemnými barvami**
-   **Konzistentní mezery** pomocí CSS proměnných
-   **Plynulé přechody** a decentní animace
-   **Jasná vizuální hierarchie**
-   **Responzivní** design
-   **Přístupné kontrastní poměry**
-   **Zaoblení rohů** (`border-radius`) a stíny
-   Komponenty **MUI stylované přes `SX` props**, nikoli globální CSS

---

## Systém Tlačítek

-   **Primární Tlačítko:** Modré pozadí (`--primary-color`), bílý text, **hover** šedá
-   **Sekundární Tlačítko:** Bílé pozadí, šedý text, **hover** šedé pozadí
-   **Navigační Tlačítka:** Decentní okraje, žádné okraje v aktivním stavu
-   **Všechna tlačítka:** Konzistentní efekty při najetí myší (posun $translateY(-2\text{px})$ + stín)
-   Přístupné kontrastní poměry
-   Moderní zaoblení rohů a stíny

---

## Měřítko Mezery

| CSS Proměnná    | Hodnota (rem)   | Hodnota (px)  |
| :-------------- | :-------------- | :------------ |
| `--spacing-xs`  | $0.5\text{rem}$ | $8\text{px}$  |
| `--spacing-sm`  | $1\text{rem}$   | $16\text{px}$ |
| `--spacing-md`  | $1.5\text{rem}$ | $24\text{px}$ |
| `--spacing-lg`  | $2\text{rem}$   | $32\text{px}$ |
| `--spacing-xl`  | $3\text{rem}$   | $48\text{px}$ |
| `--spacing-2xl` | $4\text{rem}$   | $64\text{px}$ |

---

## Typografie

-   **Font Family:** Roboto, systémové fonty
-   **H1:** $2.5\text{rem}$ ($40\text{px}$), tloušťka $700$
-   **H2:** $2\text{rem}$ ($32\text{px}$), tloušťka $600$
-   **H3:** $1.5\text{rem}$ ($24\text{px}$), tloušťka $600$
-   **Tělo (Body):** $1\text{rem}$ ($16\text{px}$), výška řádku $1.6$

---

## Komponenty

-   **Tlačítka:** Zaoblená, se stavy najetí myší a plynulými přechody
-   **Karty:** Zvýšené plochy s decentními stíny
-   **Formuláře:** Čisté vstupy se stavy zaměření (`focus`)
-   **Seznamy:** Přístupná zaškrtávací políčka s efekty při najetí myší

---

## Responzivní Zlomové Body

-   **Mobilní:** $\text{max-width}\ 480\text{px}$
-   **Tablet:** $\text{max-width}\ 768\text{px}$
-   **Desktop:** $769\text{px}$ a více
