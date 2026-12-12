---
project: kawiarnia-pod-lipa
agent_readiness: ready-with-compensation
---

## Stack Components

- Język i środowisko: JavaScript (moduły ES, `"type": "module"`) na Node 22 (`.github/workflows/*.yml`: `node-version: 22`; `package.json` nie ma pola `engines`, nie ma `.nvmrc`)
- Środowisko uruchomienia: Cloudflare Workers, `compatibility_date = "2026-12-01"` (`wrangler.toml`); Worker `src/index.js` bez frameworka (goły `export default { fetch }`)
- Pliki strony: statyczny dokument HTML + arkusz CSS w `strona/` (`index.html`, `styl.css`), bez skryptów w przeglądarce, serwowane przez wiązanie `ASSETS` (`wrangler.toml`, `[assets]`)
- Konfiguracja: zmienna `ADRES_ZAMOWIEN` w `[vars]`, inna w `[previews.vars]` (`wrangler.toml`)
- Baza danych: brak (Worker bez stanu; żaden plik nie łączy się z bazą)
- Narzędzie budowania: brak (nie ma kroku budowania; pliki idą do wdrożenia wprost)
- Narzędzie wdrożenia: Wrangler 4 uruchamiany przez `npx --yes wrangler@4` (`.github/workflows/start.yml`, `podglad.yml`); nie jest w `package.json`
- Test runner: wbudowany `node --test`, polecenie `npm test` (`package.json`); jeden plik `test/strona.test.js` z trzema testami, bez przeglądarki
- Test w przeglądarce: brak w projekcie
- Menedżer pakietów: npm (`package.json`); brak pliku blokady (`package-lock.json`) i brak zależności
- CI: GitHub Actions: `testy.yml` (pull request i `main`: `npm test`), `start.yml` (wysłanie na `main` lub ręcznie: testy, potem `wrangler deploy`), `podglad.yml` (każda gałąź poza `main`: `wrangler preview`, status wdrożenia w GitHubie)
- Wdrożenie: Cloudflare Workers przez Wrangler, na konto z sekretów repozytorium `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID` (wartości nie są odczytywane)
- Usługi zewnętrzne: system zamówień pod adresem `ADRES_ZAMOWIEN` (poza repozytorium, tylko przekierowanie 302, bez klucza); konto Cloudflare i GitHub właściciela

## Quality Gate Assessment

| Gate | Result | Evidence |
|---|---|---|
| Typed | fail | JavaScript bez TypeScript: brak `tsconfig.json`, brak `// @ts-check` i `jsconfig.json`, brak `typescript` w `package.json` (`src/index.js`, `test/strona.test.js`) |
| Convention-based | fail | Worker to goły `fetch` bez frameworka: trasy to `if` na `url.pathname` w `src/index.js`; układ plików nie jest narzucony, a `CLAUDE.md` i `README.md` go nie opisują (README podaje tylko, gdzie leżą `strona/` i `src/index.js`) |
| Popular in training data | pass | Cloudflare Workers w JavaScript z modułami ES i `node:test` to rozpowszechniony wzorzec w rodzinie JS; kod to standardowy `Request`/`Response` z Web API |
| Well-documented | pass | Cloudflare Workers i Wrangler 4 mają aktualną, wersjonowaną dokumentację (developers.cloudflare.com/workers), a `node:test` dokumentację Node 22; wersje są przypięte: `wrangler@4`, Node 22, `compatibility_date` |

## Recommended Rule Files

Typed: kod jest w JavaScript bez sprawdzania typów, więc agent nie dostanie od narzędzia sygnału o złym kształcie `env`, `request` czy odpowiedzi; błąd wyjdzie dopiero w teście albo na produkcji.

Ścieżka `.claude/rules/typy-worker.md`:

```markdown
---
paths:
  - "src/**/*.js"
  - "test/**/*.js"
---

# Typy w Workerze (JavaScript bez TypeScript)

- Projekt nie ma sprawdzania typów i nie dodajemy go przy okazji zmian: nie zmieniaj plików `.js` na `.ts` i nie dopisuj `typescript` bez osobnej zmiany o to.
- Nad każdą nową funkcją w `src/` dopisz komentarz JSDoc z typami parametrów i wyniku (`@param {Request} request`, `@param {{ ADRES_ZAMOWIEN: string, ASSETS: { fetch: (r: Request) => Promise<Response> } }} env`, `@returns {Promise<Response>}`).
- `env` ma dokładnie dwa pola: `ADRES_ZAMOWIEN` (tekst, adres zamówień) i `ASSETS` (wiązanie plików strony z `wrangler.toml`). Nowe pole w `env` wymaga wpisu w `wrangler.toml` (`[vars]` i `[previews.vars]`) i testu, który podaje je w atrapie.
- Wejście z żądania (ścieżka, nagłówki, parametry) traktuj jako tekst do sprawdzenia: porównuj `url.pathname` wprost i nie buduj adresów przekierowania z danych od gościa; `/zamow` przekierowuje wyłącznie na `env.ADRES_ZAMOWIEN`.
- Test Workera wywołuje `worker.fetch(new Request("https://przyklad.invalid/<ścieżka>"), env)` z atrapą `env`; sprawdzaj status, nagłówek `location` i treść, nie tylko to, że nic nie rzuciło.
```

Convention-based: Worker nie ma frameworka, który narzuca, gdzie leżą trasy i konfiguracja, więc agent musi sam zgadywać, gdzie dopisać nową trasę albo plik strony.

Ścieżka `.claude/rules/uklad-projektu.md`:

```markdown
---
paths:
  - "src/**"
  - "strona/**"
  - "test/**"
  - "wrangler.toml"
  - ".github/workflows/**"
---

# Układ projektu (Cloudflare Workers, bez frameworka)

- `src/index.js` to jedyny Worker: `export default { async fetch(request, env) }`. Trasy to kolejne `if (url.pathname === "...")` przed ostatnim `return env.ASSETS.fetch(request)`; nowa trasa idzie przed tym ostatnim wierszem, każda zwraca `Response`. Istniejące trasy: `/zdrowie` (tekst `ok`, 200) i `/zamow` (przekierowanie 302 na `env.ADRES_ZAMOWIEN`).
- Pliki strony leżą w `strona/` (`index.html`, `styl.css`) i są serwowane wprost, bez budowania; adresy w HTML są bezwzględne od korzenia (`/styl.css`, `/zamow`). Nowa podstrona to nowy plik `.html` w `strona/`.
- Konfiguracja jest w `wrangler.toml`: `[vars]` dla publikacji i `[previews.vars]` dla podglądów; każda zmienna musi być w obu blokach. Nie wpisuj w kodzie ani w repozytorium kluczy ani sekretów; `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID` są tylko w sekretach GitHuba właściciela.
- Testy są w `test/*.test.js` (`node:test`, `node:assert/strict`), uruchamia je `npm test` (`node --test`); plik testu nazywaj `<temat>.test.js`. Test Workera importuje `../src/index.js`, test strony czyta pliki z `strona/` przez `readFileSync`.
- Przepływy GitHub Actions w `.github/workflows/` (`testy.yml`, `start.yml`, `podglad.yml`) to publikacja i podglądy; nie zmieniaj ich bez zmiany, która o to prosi, i nigdy nie uruchamiaj `wrangler deploy` ani `wrangler preview` z komputera.
- Błędy: Worker nie łapie wyjątków sam; nowa trasa, która może rzucić, zwraca `new Response("...", { status: 500 })` zamiast rzucać.
```

## Summary

Werdykt: `ready-with-compensation`. Mocne strony: mały, czytelny kod na standardowym Web API, popularne i dobrze udokumentowane środowisko (Cloudflare Workers, Wrangler 4, Node 22), działające CI z testami i publikacją. Braki: JavaScript bez sprawdzania typów oraz brak frameworka narzucającego układ plików; oba kompensują dwa pliki reguł wyżej, a technologia właściciela zostaje bez zmian.
