---
project: Kawiarnia Pod Lipą
version: 1
status: draft
created: 2026-12-12
updated: 2026-12-12
prd_version: 1
---

# Roadmap: Kawiarnia Pod Lipą

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index. Przejęcie nie niesie zmiany właściciela: jego prośba o rozwój idzie po przejęciu zwykłą drogą zmiany, nie przez tę roadmapę. Projekt już jest wdrożony (workflow `start`), więc roadmapa nie ma pozycji wdrożenia ani wyboru hostingu.

## At a glance

| ID   | Change ID                     | Outcome (user can …)                                                                                              | Prerequisites | PRD refs                                   | Status |
| ---- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ------ |
| S-01 | testy-dzisiejszego-zachowania | właściciel i Factory mogą jednym poleceniem sprawdzić, że strona działa jak dziś, a nowy współpracownik uruchomi projekt według `README.md` | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004 | ready  |

## Foundations

Brak fundamentów. Szkielet (Node 22, `node --test`, `npm test`, blokady, `## Verify`) jest już gotowy, a narzędzie testów w przeglądarce pojawia się w pierwszym kawałku, który go potrzebuje (S-01), bo nic nie wymaga go wcześniej.

## Slices

### S-01: Testy dzisiejszego zachowania strony

- **Outcome:** właściciel i Factory mogą jednym poleceniem z `## Verify` w `CLAUDE.md` sprawdzić, że strona działa jak dziś: gość widzi na stronie głównej godziny otwarcia (pon–pt 7:00–19:00, sob–niedz 9:00–20:00) i menu z czterema cenami, klika „Zamów na wynos” i trafia na adres zamówień z konfiguracji (inny w podglądzie), operator widzi „ok” pod `/zdrowie`, a przepisy publikacji z głównej gałęzi, podglądu innych gałęzi i testów na propozycjach zmian są nadal zdefiniowane; `README.md` opisuje, jak uruchomić projekt lokalnie.
- **Change ID:** testy-dzisiejszego-zachowania
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004; `## Scope of Change` ([preserved]: FR-001–FR-004, publikacja z głównej gałęzi, podgląd i testy na propozycjach zmian, system zamówień bez zmian; [new]: opis uruchomienia w `README.md`, testy dzisiejszego zachowania, skrypt testów i jego zależności); `## Constraints & Compatibility`; `### Scenariusz pierwszej wersji` kroki 1–5 (kolejność faz: US-01 kroki 1–2, FR-004 krok 4, US-02 krok 3 ze ścieżką na żywo `zamowienie`, krok 5 test plików przepływów publikacji, na końcu `README.md` i polecenie w `## Verify`)
- **Potrzebuje:** program kontenerów (docker) na komputerze Factory, do testów w przeglądarce w odgrodzonym pudełku (ok. 2 GB; jedno polecenie administratora wklejone przez Maestro, na które właściciel zgodził się w pytaniu przejęcia); zależność deweloperska narzędzia testów w przeglądarce w projekcie (bez konta, bez klucza, bez płatnej usługi); do sprawdzenia „Zamów na wynos” na żywo prawdziwy adres systemu zamówień do prób (bez klucza, bez danych gościa; od właściciela, nieobowiązkowy)
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:**
  - Czy właściciel poda prawdziwy adres systemu zamówień do sprawdzenia na żywo (w `wrangler.toml` stoją dziś adresy przykładowe w domenie example.com, które nie działają)? Bez niego krok „Zamów na wynos” zostaje oznaczony „niesprawdzone na żywo”, a test na atrapie biegnie normalnie — Owner: user. Block: no.
  - Czy po dodaniu zależności testów w przeglądarce audyt zależności (`npm audit`) nie pokaże luk HIGH? Projekt nie ma dziś zależności ani pliku blokady, więc audyt się dotąd nie wykonał; luka HIGH musi być załatana przed pierwszą publikacją tego kawałka — Owner: team. Block: no.
- **Risk:** Pierwszy kawałek dokłada do przejętego projektu pierwszą zależność i plik blokady, więc polecenie w `## Verify` zmienia się z `npm test` na `npm ci && npm test`, a żaden istniejący plik projektu nie może zostać zmieniony poza liniami dopisanymi na końcu `CLAUDE.md` i `.gitignore`. Granica: kawałek kończy się wraz z PRD, bo przejęcie nie ma innych wymagań; żadna z czterech przyczyn podziału (kontrola człowieka, warunek zewnętrzny, bramka, osobne duże ryzyko) nie występuje między krokami scenariusza, a brak prawdziwego adresu zamówień nie zatrzymuje kawałka, tylko oznacza krok 3 „niesprawdzone na żywo”.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries.)
