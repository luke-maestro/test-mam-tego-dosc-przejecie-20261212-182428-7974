---
project: kawiarnia-pod-lipa
health_status: needs-attention
---

## Dependency Health

### Lockfile

missing (brak `package-lock.json` i innych plików blokady), package manager npm. Projekt nie ma żadnych zależności (`package.json` nie ma `dependencies` ani `devDependencies`), więc brak pliku blokady nie wpływa dziś na powtarzalność instalacji. Zgodnie z prośbą kroku niczego nie zainstalowano.

### Security Audit

`npm audit --json`: pominięty, bo polecenie wymaga pliku blokady (kod ENOLOCK); pliku blokady nie tworzono, bo krok nie zmienia plików projektu. 0 CRITICAL, 0 HIGH, 0 MODERATE, 0 LOW z natury projektu: nie ma żadnych zależności, więc nie ma czego sprawdzać. Wrangler 4 jest uruchamiany tylko w CI przez `npx --yes wrangler@4` i nie jest zależnością projektu, więc ten audyt go nie obejmuje.

## Test Suite

Test runner: wbudowany `node --test` (`node:test`), skrypt `test` w `package.json`; bez osobnego pliku konfiguracji
Tests found: 3 (`test/strona.test.js`: godziny otwarcia, menu, punkt zdrowia `/zdrowie`), wszystkie przechodzą (`npm test`, 3 pass, 0 fail, ok. 0,1 s)
Uruchomienie: `npm test` (bez instalacji; Node 22 z `mise.toml`, lokalnie sprawdzono też na Node 26). Testów w przeglądarce projekt nie ma, a trasa `/zamow` nie ma testu.

## CI/CD

GitHub Actions: `.github/workflows/testy.yml` (pull request i `main`), `.github/workflows/start.yml` (wysłanie na `main`: testy, potem `wrangler deploy`), `.github/workflows/podglad.yml` (gałęzie poza `main`: podgląd).
Stages: lint — no; test — yes (`npm test` w `testy.yml` i `start.yml`; `podglad.yml` bez testów); build — no (projekt nie ma kroku budowania); type check — no; security — no.

## Recommended Fixes

### 1. Brak pliku blokady zależności

**Impact**: Audyt zależności (`npm audit`) nie może biec, a po dodaniu pierwszej zależności (np. narzędzia testów w przeglądarce) instalacja nie byłaby powtarzalna; polecenie `npm ci` też wymaga pliku blokady.
**Severity**: medium (dziś bez skutku, bo projekt nie ma zależności)
**Fix**: przy dodaniu pierwszej zależności zrobić `npm install --save-dev <pakiet>` (powstaje `package-lock.json`, który trafia do repozytorium) i wtedy zmienić polecenie w `## Verify` w `CLAUDE.md` na `npm ci && npm test`.

### 2. Brak formatera i lintera

**Impact**: Agent nie ma automatycznego sygnału o stylu i prostych błędach w `src/index.js` i `test/`; styl zależy od zgadywania na podstawie istniejącego kodu.
**Severity**: medium
**Fix**: w osobnej zmianie dodać `npm install --save-dev eslint prettier` (albo `@biomejs/biome`), skrypt `lint` w `package.json` i dopisać go do polecenia testów w `## Verify`.

### 3. Brak sprawdzania typów (wzmacnia lukę „Typed” z oceny stosu)

**Impact**: Kod to JavaScript bez `tsconfig.json` ani `// @ts-check`, a CI nie ma kroku sprawdzania typów, więc zły kształt `env` albo odpowiedzi wyjdzie dopiero w teście lub na produkcji. Ocena stosu kompensuje to regułami `.claude/rules/typy-worker.md`.
**Severity**: medium
**Fix**: bez przepisywania na TypeScript: w osobnej zmianie dodać `jsconfig.json` z `"checkJs": true` i `typescript` jako zależność deweloperską, skrypt `npm run typecheck` (`tsc --noEmit`) i dopisać go do `## Verify`.

### 4. Brak `.editorconfig` i `.env.example`

**Impact**: Drobna: edytory i agent nie mają wspólnych ustawień wcięć i końców linii. `.env.example` nie jest potrzebny, bo jedyna zmienna (`ADRES_ZAMOWIEN`) jest w `wrangler.toml`.
**Severity**: low
**Fix**: dodać `.editorconfig` (UTF-8, LF, wcięcie 2 spacje) przy okazji zmiany, która dodaje linter.

### 5. Podgląd gałęzi publikuje bez testów, a w CI nie ma skanu bezpieczeństwa

**Impact**: `podglad.yml` wysyła każdą gałąź poza `main` bez uruchomienia `npm test`; testy biegną dopiero na pull requeście (`testy.yml`). Skan bezpieczeństwa w CI nie jest potrzebny, dopóki nie ma zależności.
**Severity**: low
**Fix**: nic w tym kroku (workflow projektu nie są zmieniane); gdy projekt dostanie zależności, dodać krok `npm audit --audit-level=high` do `testy.yml`.

## Summary

Werdykt: `needs-attention`. Działa: jest runner testów (`node --test`, 3 testy przechodzą), CI z testami na pull requeście i przed publikacją z `main`, `.gitignore`, a projekt nie ma żadnych zależności, więc nie ma luk do załatania. Brakuje: pliku blokady (audyt się nie wykonał, ale też nie ma czego badać), formatera i lintera, sprawdzania typów oraz `.editorconfig`; żaden z braków nie blokuje pracy.

Polecenie w `## Verify` w `CLAUDE.md` to samo `npm test`: projekt nie ma zależności ani pliku blokady, więc nie ma czego instalować, a `npm ci` bez pliku blokady kończyłby się błędem.

Akceptacja przejęcia to „przejęcie bez przystosowania” (w `## Akceptacja` w `start.md`; `## Przystosowanie` mówi, że gałąź główna wymaga zatwierdzenia przez inną osobę). Dlatego w tym kroku nie dodano workflow publikacji, folderu `dane-testowe/` ani sekcji `## Uruchomienie lokalne` w `CLAUDE.md`: to zmiany z listy przystosowania, a lista jest pusta. Przy okazji punkt zdrowia z listy przystosowania nie dotyczył tego kroku, bo `/zdrowie` już istnieje w Workerze i ma test.
