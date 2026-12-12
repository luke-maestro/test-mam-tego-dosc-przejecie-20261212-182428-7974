---
project: Kawiarnia Pod Lipą
version: 1
status: draft
created: 2026-12-12
context_type: brownfield
product_type: web-app
target_scale:
  users: large
  qps: niski, strona wizytówkowa
  data_volume: kilka stron statycznych
---

## Current System Overview

See context/foundation/shape-notes.md, section ## Current System.

Dodatek PRD (z kodu, czego notatki nie mówią): strona to jeden dokument HTML z arkuszem stylów, bez skryptów w przeglądarce i bez zapisywania danych gości; ma ustawiony widok dla telefonów (`viewport`) i język polski. Worker nie ma własnego stanu: odczytuje adres zamówień ze zmiennej (inny w `[previews.vars]` dla podglądów) i oddaje pliki strony przez wiązanie `ASSETS`. Trzy testy `node --test` w `test/strona.test.js` czytają `strona/index.html` i wywołują Workera bezpośrednio (nie uruchamiają przeglądarki). `README.md` opisuje testy, publikację i podgląd, ale nie mówi, jak uruchomić projekt lokalnie.

## Problem Statement & Motivation

See context/foundation/shape-notes.md, section ## Vision & Problem Statement.

Słowa właściciela nie niosą konkretnej zmiany; luka jest w `## Open Questions` (1).

## User & Persona

See context/foundation/shape-notes.md, section ## User & Persona.

## Success Criteria

See context/foundation/shape-notes.md, section ## Success Criteria.

### Scenariusz pierwszej wersji

Scenariusz opisuje, co strona robi dziś i co Factory sprawdza testami przed scaleniem każdego kawałka. Każdy krok ma odpowiedź tak albo nie. Strona ma ekrany oglądane w przeglądarce, a kroków jest mniej niż 20, więc każdy krok sprawdza test w przeglądarce w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844, ze sprawdzeniem układu w obu (bez przewijania w poziomie, elementy kroku widoczne i klikalne).

1. Gość otwiera stronę główną i widzi godziny otwarcia: poniedziałek–piątek 7:00–19:00, sobota–niedziela 9:00–20:00. Tak albo nie?
   Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 otwiera stronę główną i sprawdza, że sekcja godzin pokazuje oba wiersze; w obu rozdzielczościach nie ma przewijania w poziomie, a sekcja jest widoczna.
2. Gość widzi na stronie głównej menu z czterema pozycjami i cenami: Espresso 9 zł, Cappuccino 13 zł, Sernik z rabarbarem 16 zł, Jajecznica na maśle 22 zł. Tak albo nie?
   Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 sprawdza cztery pozycje z cenami; w obu rozdzielczościach nie ma przewijania w poziomie, a menu jest widoczne.
3. Gość klika „Zamów na wynos” i zostaje przekierowany na adres zamówień ustawiony dla tego środowiska (w podglądzie gałęzi inny niż w publikacji z głównej gałęzi). Tak albo nie?
   Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 sprawdza, że link jest widoczny i klikalny, a po kliknięciu przeglądarka zostaje przekierowana na adres zamówień z konfiguracji; w obu rozdzielczościach nie ma przewijania w poziomie.
   Na żywo: ścieżka zamowienie; test na atrapie sprawdza, że kliknięcie przekierowuje na adres zamówień z konfiguracji, bez łączenia się z prawdziwym systemem zamówień.
4. Operator otwiera adres kontrolny `/zdrowie` i widzi odpowiedź „ok”. Tak albo nie?
   Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 otwiera `/zdrowie` i sprawdza, że widoczna treść to „ok”; w obu rozdzielczościach nie ma przewijania w poziomie.
5. Wysłanie zmiany na główną gałąź publikuje stronę, wysłanie na inną gałąź daje podgląd, a testy biegną na propozycjach zmian i na głównej gałęzi. Tak albo nie?
   Sprawdzenie: test bez przeglądarki czyta pliki przepływów publikacji w repozytorium i sprawdza, że publikacja z głównej gałęzi, podgląd innych gałęzi i testy na propozycjach zmian są nadal zdefiniowane; powstaje w kawałku, który dostarcza ten krok.
   Wyjątek: samą publikację wykonuje repozytorium właściciela z danymi dostępu do konta właściciela w usłudze hostingu, a Factory nie ma do nich dostępu; część techniczną sprawdza test plików przepływów publikacji z tego kroku.

## User Stories

See context/foundation/shape-notes.md, section ## User Stories.

## Scope of Change

Przejęcie nie niesie zmiany właściciela: jego prośba o rozwój idzie po przejęciu zwykłą drogą zmiany.

- [preserved] FR-001 do FR-004: godziny otwarcia, menu z cenami, przejście do zamówień na wynos przez `/zamow` i punkt zdrowia `/zdrowie`. See context/foundation/shape-notes.md, section ## Functional Requirements.
- [preserved] Publikacja z głównej gałęzi, podglądy innych gałęzi i testy na propozycjach zmian działają jak dziś.
- [preserved] System zamówień poza repozytorium i jego adres nie są zmieniane.
- [new] Opis uruchomienia projektu w `README.md` (dziś go nie ma).
- [new] Testy dzisiejszego zachowania strony, którym odpowiada scenariusz pierwszej wersji.
- [new] Skrypt testów i jego zależności.
- [new] Pliki Factory: `.factory-projekt`, `context/`, `mise.toml`, `.claude/` oraz linie dopisane na końcu `CLAUDE.md` i `.gitignore`.

## Constraints & Compatibility

Notatki (`## Constraints & Preserved Behavior`) nazywają technologie, więc PRD pisze tę sekcję samo; nazwy techniczne są w `## Current System Overview`.

Zachowanie, którego przejęcie nie może zepsuć:

- Strona główna pokazuje godziny otwarcia i menu z cenami, a pod nimi link „Zamów na wynos”.
- `/zamow` przekierowuje na adres zamówień ustawiony dla środowiska (inny dla podglądów), `/zdrowie` odpowiada „ok”.
- Publikacja z głównej gałęzi, podgląd każdej innej gałęzi i testy na propozycjach zmian działają jak dziś.
- System zamówień poza repozytorium i jego adres nie są zmieniane.
- Dane dostępu do publikacji zostają tam, gdzie są, u właściciela; Factory ich nie zmienia ani nie kopiuje.
- Żaden istniejący plik projektu nie jest zmieniany, usuwany ani przenoszony; `CLAUDE.md` i `.gitignore` dostają tylko linie dopisane na końcu.

Rzeczy, które Factory dokłada do repozytorium przejętego projektu bez pytania:

- opis uruchomienia projektu w `README.md`;
- testy dzisiejszego zachowania aplikacji;
- skrypt testów i jego zależności;
- pliki Factory: `.factory-projekt`, `context/`, `mise.toml`, `.claude/` oraz linie dopisane na końcu `CLAUDE.md` i `.gitignore`.

## Business Logic Changes

See context/foundation/shape-notes.md, section ## Business Logic.

No domain logic change.

## Access Control Changes

See context/foundation/shape-notes.md, section ## Access Control.

## Non-Goals

See context/foundation/shape-notes.md, section ## Non-Goals.

## Open Questions

Wymagania niefunkcjonalne z notatek (`## Non-Functional Requirements`) nie są wskazane wskaźnikiem, bo nazywają hosting; PRD ujmuje je tak: strona jest dostępna publicznie pod swoim adresem, bez logowania, a testy dzisiejszego zachowania przechodzą.

1. **Czego właściciel chce od rozwoju strony?** — Słowa „rozwijaj ją dalej” nie mówią, co ma być rozwijane; bez tego PRD nie ma kierunku rozwoju. Resolves: właściciel, zwykłą drogą zmiany po przejęciu. Block: no (przejęcie działa bez tego).
2. **Jaki mierzalny cel rozwoju ma strona?** — Poza zachowaniem dzisiejszego stanu `### Primary` nie ma celu, a `### Secondary` jest puste. Resolves: właściciel, przy pierwszej zmianie. Block: no.
3. **Ilu gości odwiedza stronę?** — Liczba odwiedzających nie wynika z kodu; `target_scale` to założenie małej kawiarni (strona wizytówkowa), do potwierdzenia. Resolves: właściciel. Block: no.
