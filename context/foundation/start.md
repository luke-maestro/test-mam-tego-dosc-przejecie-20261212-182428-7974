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

## Decyzje bez podstawy

## Wymagania komputera

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Do decyzji na posiedzeniu

## Wdrożenie projektu

## Akceptacja

## Zatrzymania autopilota

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 42d8a5ce-fad1-4bd8-95e1-db02cf28b737 | 2026-12-12T18:26:07+00:00 | 108 | claude-sonnet-5-5 | 13 | 15146 | 273735 | 49328 | 57544 | 0.3762 | 107 | 0 | 0 | 0 | 0 | 29176 | 14 | 0 | high |

## Pierwszy kawałek
