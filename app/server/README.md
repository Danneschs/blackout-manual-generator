# Server pro generaci PDF z HTML

Tento server používá knihovnu **Playwright** pro generaci PDF z HTML.

## Instalace

```bash
npm install
```

This will install Express, Playwright, and CORS dependencies. Playwright will automatically download the necessary browser binaries.

Toto nainstaluje Express, Playwright a CORS závislosti. Playwright sám nainstaluje potřebné závislosti, ale lze to vynutit příkazem

```bash
npx playwright install-deps chromium
```

## Spuštění

### Vývoj:

```bash
npm run dev
```

### V produkci:

```bash
npm start
```

Server základně běží na adrese `http://localhost:3001`.

## API

### POST `/api/generate-pdf`

Generuje PDF z HTML stránky.

**Tělo požadavku:**

```json
{
	"html": "<html>...</html>"
}
```

**Odpověď:**

-   Content-Type: `application/pdf`
-   Výsledná PDF

### GET `/health`

Zjistí stav serveru.

**Odpověď:**

```json
{
	"status": "ok",
	"message": "PDF server is running"
}
```

## Spuštění backendu a frontendu

1. Zapnutí serveru

    ```bash
    cd server
    npm start
    ```

2. Zapnutí frontendu (pro vývoj)
    ```bash
    cd ..
    npm run dev
    ```

Vite dev server odesílá `/api` požadavky na `http://localhost:3001`.

## Produkce

Pro nasazení řešení je potřeba:

1. Sestavení frontendu: `npm run build`
2. Nasadit statické soubory
3. Spustit server: `cd server && npm start`
4. Nastavit, aby frontend posílal požadavky na server
