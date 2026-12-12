---
project: Kawiarnia Pod Lipą
context_type: brownfield
incumbent: null
product_type: web-app
target_scale:
  users: large
  qps: niski, strona wizytówkowa
  data_volume: kilka stron statycznych
created: 2026-12-12
updated: 2026-12-12
checkpoint:
  current_phase: 8
  phases_completed: [1, 2, 3, 4, 5, 6, 7]
  gray_areas_resolved:
    - topic: tryb przejęcia
      decision: przejęcie nie niesie zmiany, więc nie ma rundy sokratejskiej (Step 4.5); rozstrzygnął: agent (technika)
    - topic: product_type i target_scale
      decision: strona wizytówkowa na Cloudflare Workers; skala z założenia małej kawiarni, do potwierdzenia; rozstrzygnął: agent (technika)
  frs_drafted: 4
  quality_check_status: warned
---

# Shape notes: Kawiarnia Pod Lipą (przejęcie)

Źródło: link do repozytorium i słowa człowieka w `context/foundation/start.md`, `## Opis właściciela`: „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.” Zmiana, o którą człowiek prosi, nie ma konkretu w tych słowach; jeśli się pojawi, idzie po przejęciu zwykłą drogą zmiany.

## Current System

Strona kawiarni „Kawiarnia Pod Lipą” (kawa, ciasta i śniadania przy rynku). Statyczna strona w `strona/` (`index.html`, `styl.css`) serwowana przez Worker na Cloudflare Workers (`src/index.js`, `wrangler.toml`). Worker:

- `/zdrowie` odpowiada `ok` (punkt zdrowia);
- `/zamow` przekierowuje (302) na adres zamówień z zmiennej `ADRES_ZAMOWIEN` (osobny adres dla podglądów);
- reszta idzie do plików strony.

Strona pokazuje godziny otwarcia (pon–pt 7:00–19:00, sob–niedz 9:00–20:00), menu (Espresso 9 zł, Cappuccino 13 zł, Sernik z rabarbarem 16 zł, Jajecznica na maśle 22 zł) i link „Zamów na wynos”. Użytkownicy: goście kawiarni szukający godzin, menu i zamówienia na wynos. Testy (`npm test`, `node --test`) sprawdzają godziny, menu i punkt zdrowia. Publikacja: każde wysłanie na `main` wdraża stronę (workflow `start`); każda inna gałąź dostaje podgląd (workflow `podglad`); workflow `testy` biegnie na pull requestach i na `main`. Sam system zamówień jest poza repozytorium (zewnętrzny adres).

## Vision & Problem Statement

Przejęcie istniejącej strony kawiarni, by rozwijać ją dalej. Słowa człowieka nie niosą konkretnej zmiany ani bólu; to luka (patrz `## Quality cross-check`).

## User & Persona

Właściciel kawiarni, który prowadzi stronę, oraz goście kawiarni sprawdzający godziny, menu i zamówienie na wynos.

## Success Criteria

### Primary
Przejęcie nie psuje niczego: strona i jej publikacja działają jak dziś.

### Secondary
Brak.

### Guardrails
- Godziny otwarcia i menu widoczne na stronie głównej.
- `/zdrowie` odpowiada `ok`, `/zamow` przekierowuje na adres zamówień.
- Publikacja z `main` i podglądy gałęzi działają jak dziś.

## User Stories

### US-01: Gość sprawdza godziny i menu
- **Given** gość otwiera stronę kawiarni
- **When** strona się załaduje
- **Then** widzi godziny otwarcia i menu z cenami

### US-02: Gość zamawia na wynos
- **Given** gość jest na stronie
- **When** kliknie „Zamów na wynos”
- **Then** zostaje przekierowany na adres zamówień

## Functional Requirements

- FR-001: Gość może zobaczyć godziny otwarcia. Priority: must-have. Change: preserved
- FR-002: Gość może zobaczyć menu z cenami. Priority: must-have. Change: preserved
- FR-003: Gość może przejść do zamówień na wynos przez `/zamow`. Priority: must-have. Change: preserved
- FR-004: Operator może sprawdzić stan strony przez `/zdrowie`. Priority: must-have. Change: preserved

Runda sokratejska (Step 4.5) pominięta: przejęcie nie niesie zmiany.

## Business Logic

No domain logic change. Jedyna reguła: `/zamow` przekierowuje na adres zamówień z konfiguracji (inny dla podglądów).

## Non-Functional Requirements

- Strona dostępna publicznie pod adresem Workera.
- Brak regresji względem dzisiejszego zachowania (testy przechodzą).

## Constraints & Preserved Behavior

- Zachować: godziny, menu, link „Zamów na wynos”, `/zamow`, `/zdrowie`.
- Zachować: publikację z `main` (workflow `start`), podglądy innych gałęzi (workflow `podglad`), workflow `testy`.
- Zewnętrzny system zamówień pod adresem z `ADRES_ZAMOWIEN`: nie zmieniać.
- Sekrety publikacji (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) są w GitHubie właściciela.

## Access Control

No access control changes — current model preserved. Strona publiczna, bez logowania.

## Non-Goals

- Zmiana, o którą człowiek prosi w słowach: idzie po przejęciu zwykłą drogą zmiany.
- Zmiana systemu zamówień: jest poza repozytorium.

## Forward: tech-stack

Brak: stack istnieje (statyczna strona + Cloudflare Workers, Node `node --test`).

## Quality cross-check

1. Vision & Problem: słowa człowieka nie mówią, co ma być rozwijane; bez tego PRD nie ma kierunku rozwoju. Po przejęciu zadecyduje zwykła droga zmiany.
2. Success Criteria: brak mierzalnego celu rozwoju poza zachowaniem dzisiejszego stanu.
3. target_scale: liczba odwiedzających nie jest znana z kodu.
