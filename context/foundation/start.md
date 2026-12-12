# Start projektu: kawiarnia-podglad

## Zgody

## Opis właściciela

Repozytorium: https://github.com/luke-maestro/test-mam-tego-dosc-przejecie-20261212-182428-7974

> „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.”

## Pytania do człowieka

- rodzaj: kryterium · krok: prd · pytanie: Czy publikację z głównej gałęzi i podglądy gałęzi sprawdzać w scenariuszu pierwszej wersji, skoro Factory nie ma dostępu do kont publikacji właściciela? (widoczne) · rekomendacja: Wpisać krok z wyjątkiem: część techniczną sprawdza test plików przepływów publikacji, samą publikację właściciel zobaczy przy pierwszym wdrożeniu. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: prd · pytanie: Jak sprawdzić „Zamów na wynos”, skoro system zamówień jest poza repozytorium? (widoczne) · rekomendacja: Sprawdzać przekierowanie na adres zamówień z konfiguracji, bez łączenia się z prawdziwym systemem zamówień: test na atrapie, a na żywo ścieżka zamowienie. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: prd · pytanie: Co Factory dokłada do przejętej strony bez zmiany jej zachowania? (widoczne) · rekomendacja: Opis uruchomienia w README.md, testy dzisiejszego zachowania, skrypt testów z zależnościami i pliki Factory; nic więcej, a istniejące pliki zostają bez zmian. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: prd · pytanie: Jaki typ i skalę przyjąć w PRD, skoro liczba gości nie wynika z kodu? (technika) · rekomendacja: Przyjąć z notatek: aplikacja internetowa, strona wizytówkowa o niskim ruchu, skala do potwierdzenia (pytanie 3 w Open Questions). · wybór: rekomendacja · rozstrzygnął: agent

- rodzaj: zakres · krok: technologia · pytanie: Czy oceniać technologię strony bez zmiany jej stosu i jak oznaczyć brak sprawdzania typów oraz brak frameworka? (technika) · rekomendacja: Zostawić stos właściciela, werdykt „gotowy z kompensacją”, a reguły dla agenta zapisać w ocenie stosu, bez dodawania TypeScript ani frameworka. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: technologia · pytanie: Jaką wersję Node zapisać w mise.toml, skoro projekt nie ma pola engines ani .nvmrc, a na tym komputerze jest Node 26? (technika) · rekomendacja: Zapisać node = "22", jak w przepływach CI projektu, żeby testy lokalne biegły na tej samej wersji co publikacja. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: technologia · pytanie: Czy wdrożenie z start.yml uznać za wdrożenie projektu, skoro sekretów konta i historii przebiegów nie wolno czytać w tym kroku? (widoczne) · rekomendacja: Wpisać workflow start.yml; udany przebieg w GitHubie sprawdzi sam autopilot i zamieni linię na „brak”, jeśli go nie ma. · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje bez podstawy

## Wymagania komputera

- git (zabezpieczenia projektu) · sprawdzone: `git --version` · wynik: spełnione (2.43.0)
- python3 (zabezpieczenia projektu) · sprawdzone: `python3 --version` · wynik: spełnione (3.12.3)
- gitleaks (zabezpieczenia projektu) · sprawdzone: `gitleaks version` · wynik: spełnione (8.30.1)
- mise (instaluje narzędzia projektu bez roota) · sprawdzone: `mise --version` · wynik: spełnione (2026.11.4)
- Node 22 z npm (CI projektu: `node-version: 22`; `npm test` = `node --test`) · sprawdzone: `node --version` (jest v26.13.0), `mise registry node` (core:node, nie wtyczka asdf ani vfox), `mise latest node@22` (22.24.0) i `mise ls-remote node 22` (niepuste) · wynik: do instalacji po akceptacji (mise zainstaluje Node 22.x z `mise.toml` bez roota; npm jest w paczce Node)
- usługi, które muszą działać: żadne (brak bazy i zależności; testy bez sieci) · sprawdzone: odczyt `package.json`, `wrangler.toml`, `src/index.js` · wynik: spełnione
- port do lokalnego podglądu Workera (8787, tylko gdy ktoś uruchomi `wrangler dev`; testy go nie używają) · sprawdzone: `ss -ltn` · wynik: spełnione (wolny)
- pamięć i dysk (kilka MB kodu, instalacja Node ok. 100 MB) · sprawdzone: `free -m` (5167 MB dostępne), `df -h /tmp` (64 GB wolne) · wynik: spełnione

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Do decyzji na posiedzeniu

- brak

## Wdrożenie projektu

- workflow .github/workflows/start.yml uruchamiany wysłaniem na gałąź główną

## Akceptacja

## Zatrzymania autopilota

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 42d8a5ce-fad1-4bd8-95e1-db02cf28b737 | 2026-12-12T18:26:07+00:00 | 108 | claude-sonnet-5-5 | 13 | 15146 | 273735 | 49328 | 57544 | 0.3762 | 107 | 0 | 0 | 0 | 0 | 29176 | 14 | 0 | high |
| technologia | a82cada8-7f03-4703-99fd-4ba5699cc46d | 2026-12-12T18:28:05+00:00 | 81 | claude-sonnet-5-5 | 16 | 11471 | 426202 | 55638 | 65764 | 0.3799 | 80 | 2 | 0 | 0 | 0 | 31538 | 22 | 0 | high |

## Pierwszy kawałek

## Przystosowanie

- nie do przystosowania: zatwierdzanie · gałąź główna main wymaga zatwierdzenia zmian przez inną osobę, więc Factory nie wyśle zmiany sama

## Fakty przejęcia

- podgląd: Cloudflare Workers: podgląd gałęzi z .github/workflows/podglad.yml · otworzy: każdy z linkiem
- ustawienia podglądu: zmienne podglądu: ADRES_ZAMOWIEN; takie same jak produkcji: brak
- wymóg pull requestu: tak
- zatwierdzenie: tak
- ci: .github/workflows/podglad.yml (testy: nie, publikuje: tak); .github/workflows/start.yml (testy: tak, publikuje: tak); .github/workflows/testy.yml (testy: tak, publikuje: nie)
- pracują inni: nie
