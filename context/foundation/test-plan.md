# Test Plan

> Risk-based test plan for this project. Read before writing a new test.
>
> Last updated: 2026-12-12

## 1. Strategy

Strona jest statyczna, a Worker nie ma stanu i bazy, więc większość testów to tanie testy `node --test`: Worker wołany bezpośrednio z konfiguracją środowiska (kontrakt `/zamow` i `/zdrowie`) oraz odczyt plików przepływów publikacji. Test w przeglądarce (Chromium, 1280×800 i 390×844) bierze tylko to, czego tańszy poziom nie pokaże: to, co gość widzi i klika, oraz układ na telefonie. Ryzyka pochodzą z jedynego celu przejęcia (strona i jej publikacja mają działać jak dziś, PRD `## Success Criteria`) i z jednego kawałka roadmapy, który dokłada pierwszą zależność, pierwsze testy w przeglądarce i `README.md`.

## 2. Risk Map

| # | Risk (failure scenario) | Impact | Likelihood | Source (evidence, not anchor) | Response |
|---|---|---|---|---|---|
| 1 | Gość klika „Zamów na wynos” i trafia pod zły adres albo na błąd: przekierowanie nie używa adresu zamówień z konfiguracji środowiska (inny w podglądzie niż na stronie głównej), traci status albo cel przy zmianie Workera | High | High | PRD scenariusz krok 3, FR-003; live path `zamowienie`; roadmap S-01 | Odpowiedź na `/zamow` to przekierowanie na dokładnie ten adres, który test poda w konfiguracji (dwa różne adresy dla dwóch środowisk); integration (Worker z podaną konfiguracją), a w Chromium w obu rozdzielczościach klik na atrapie systemu zamówień (bez łączenia się z prawdziwym); avoid wartość oczekiwana odczytana z kodu Workera albo z `wrangler.toml` zamiast z adresu podanego w teście |
| 2 | Po dodaniu pierwszej zależności (narzędzie testów w przeglądarce) i pliku blokady publikacja i testy na propozycjach zmian przestają przechodzić: przepisy uruchamiają `npm test` bez instalacji zależności, a testy w przeglądarce wymagają narzędzia i przeglądarki, których tam nie ma; strona przestaje się publikować albo zmiany nie da się scalić | High | High | roadmap S-01 Risk i Unknowns; `## Verify` w `CLAUDE.md` (zmiana na `npm ci && npm test`); `## Fakty przejęcia` w `start.md` (ci: testy i publikacja uruchamiają testy); PRD Constraints (żaden istniejący plik nie jest zmieniany) | Czysty checkout bez przeglądarki i bez zainstalowanych zależności przechodzi to, co uruchamiają przepisy projektu, albo testy w przeglądarce są poza tym poleceniem i mają własne, jawne polecenie; integration (uruchomienie poleceń przepisów od zera); avoid uznanie zielonego wyniku na komputerze Factory, gdzie narzędzia już są, za dowód, że przejdzie u właściciela |
| 3 | Godziny otwarcia lub menu na stronie głównej są błędne albo ich nie widać (np. zła cena, brak jednej z czterech pozycji, godziny soboty i niedzieli pomylone), a gość podejmuje decyzję na złych danych | High | Medium | PRD scenariusz kroki 1–2, FR-001, FR-002; roadmap S-01 (każda zmiana strony dotyka tej treści) | Strona pokazuje pon–pt 7:00–19:00 i sob–niedz 9:00–20:00 oraz Espresso 9 zł, Cappuccino 13 zł, Sernik z rabarbarem 16 zł, Jajecznica na maśle 22 zł; e2e w Chromium w obu rozdzielczościach (widoczny tekst, nie źródło pliku); avoid wartości oczekiwane kopiowane z dzisiejszego `index.html` zamiast z PRD, bo test przejdzie też na dzisiejszych błędach, i sprawdzanie samych fragmentów (dzisiejsze testy sprawdzają dwie z czterech cen i tylko wiersz tygodnia) |
| 4 | Przepisy publikacji zostają zmienione albo usunięte przy okazji zmiany: wysłanie na `main` przestaje publikować, inna gałąź przestaje dostawać podgląd albo testy przestają biec na propozycjach zmian, a nikt tego nie zauważa, bo strona dalej „działa” | High | Medium | PRD scenariusz krok 5, Constraints & Compatibility; Success Criteria Guardrails; `## Wdrożenie projektu` w `start.md` | Pliki przepływów nadal definiują: publikację przy wysłaniu na `main`, podgląd dla innych gałęzi i testy na propozycjach zmian i na `main`; integration (odczyt i rozbiór plików, bez sieci); avoid porównanie całych plików ze zrzutem (psuje się przy każdej niewinnej zmianie) i sprawdzanie samego istnienia pliku bez jego wyzwalaczy; samej publikacji nie da się sprawdzić bez danych dostępu właściciela (wyjątek PRD) |
| 5 | Na telefonie (390×844) strona ma przewijanie w poziomie albo część treści (godziny, menu, link „Zamów na wynos”) jest ucięta lub nieklikalna, choć na komputerze wygląda dobrze | Medium | Medium | PRD scenariusz (układ w obu rozdzielczościach), `## Kogo dotyczy` w `start.md` (goście na telefonie); PRD dodatek (widok dla telefonów) | W obu rozdzielczościach brak przewijania w poziomie, a elementy kroku są widoczne i klikalne; e2e w Chromium; avoid sprawdzanie układu tylko w jednej rozdzielczości i asercje na pikselach, które psują się od każdej poprawki stylu |
| 6 | Podgląd gałęzi przekierowuje „Zamów na wynos” na adres zamówień produkcji zamiast na adres podglądu (przepis podglądu dziś podaje adres jak na stronie), więc próba w podglądzie trafia do prawdziwego systemu zamówień | Medium | Medium | PRD scenariusz krok 3 (w podglądzie inny adres); `## Fakty przejęcia` (ustawienia podglądu); rejestr ograniczeń D-001 | Test przepisu podglądu odczytuje, jaki adres zamówień dostaje podgląd, i porównuje go z oczekiwaniem z PRD; integration (odczyt plików) i test z ryzyka 1 dla dwóch środowisk; avoid „naprawianie” przepisu w tym kawałku, bo przejęcie zachowuje dzisiejsze zachowanie, a decyzja o zmianie należy do właściciela |
| 7 | Sekret albo dane publikacji wyciekają przy dokładaniu testów: dane dostępu do konta hostingu, adres zamówień do prób albo artefakty testów w przeglądarce (zrzuty, ślady) trafiają do repozytorium lub do podglądu otwartego dla każdego z linkiem | High | Low | shape-notes `## Constraints & Preserved Behavior` (sekrety publikacji u właściciela); PRD Constraints (Factory ich nie zmienia ani nie kopiuje); `## Fakty przejęcia` (podgląd: otworzy każdy z linkiem) | Skan sekretów (gitleaks) na zmianach kawałka przechodzi, a katalogi wyników testów w przeglądarce są w `.gitignore`; skan sekretów i przegląd diffu; avoid wpisywanie kluczy albo prawdziwych adresów do kodu testów zamiast do konfiguracji środowiska |

Not tested on purpose: dostępność hostingu i publikacji na koncie właściciela (monitoring, nie test), wygląd pikselowy strony (wymóg układu, nie wyglądu) i prawdziwy system zamówień (poza repozytorium; na żywo tylko zwykłe wejście przez ścieżkę `zamowienie`, a bez prawdziwego adresu krok jest „niesprawdzone na żywo”).

## 3. Risks by Roadmap Item

| Roadmap item | Risks |
|---|---|
| S-01 `testy-dzisiejszego-zachowania` — właściciel i Factory mogą jednym poleceniem sprawdzić, że strona działa jak dziś, a nowy współpracownik uruchomi projekt według `README.md` | #1, #2, #3, #4, #5, #6, #7 |

## 4. Stack

Test base: none — jeden plik testów (`test/strona.test.js`, trzy testy `node --test`), brak konfiguracji narzędzi testów i brak testów w przeglądarce; dzisiejsze testy czytają tekst `index.html` i wołają Workera bez konfiguracji środowiska.

| Layer | Tool | Version | Notes |
|---|---|---|---|
| unit + integration | `node --test` (wbudowany runner Node, przez `npm test`) | Node 22 (`mise.toml`, jak w przepisach CI) | Worker wołany bezpośrednio z podaną konfiguracją; odczyt plików przepływów publikacji; bez sieci i bez zależności |
| e2e | Playwright (Chromium), none yet — first needed by S-01 | 1.65.0 | Uruchamiany w kontenerze projektu (obraz `factory-projekt:v1.65.0-1`); dwie rozdzielczości, komputer 1280×800 i telefon 390×844, każda ze sprawdzeniem układu (bez przewijania w poziomie, elementy kroku widoczne i klikalne); system zamówień zastąpiony atrapą |

## 5. Quality Gates

The gates are the `## Verify` command in `CLAUDE.md` (and the CI tests section, when present); this plan does not repeat them.
