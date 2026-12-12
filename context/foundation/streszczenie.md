# Streszczenie przejęcia: Kawiarnia Pod Lipą

## Jak to działa na przykładzie

Pani Ola idzie rano do pracy i na telefonie sprawdza stronę Kawiarni Pod Lipą. Strona otwiera się od razu i bez przesuwania na boki: widzi godziny (poniedziałek–piątek 7:00–19:00, sobota–niedziela 9:00–20:00) i menu z czterema pozycjami: Espresso 9 zł, Cappuccino 13 zł, Sernik z rabarbarem 16 zł, Jajecznica na maśle 22 zł. Klika „Zamów na wynos” i w ułamku sekundy trafia na stronę zamówień kawiarni. Przy rozwijaniu strony Factory przed scaleniem każdej zmiany sprawdza te kroki sama, na rozmiarze ekranu komputera i telefonu, więc godziny, menu i przycisk mają dalej działać tak, jak opisano. Ty widzisz sprawdzoną zmianę i decydujesz, czy trafia do gości.

## Pod spodem

- Strona to jeden dokument z godzinami, menu i przyciskiem „Zamów na wynos”, bez zapisywania danych gości. Działa w usłudze, która uruchamia małe programy w internecie, na koncie właściciela kawiarni; to ona oddaje pliki strony, odpowiada „ok” pod adresem kontrolnym (dla operatora) i przekierowuje „Zamów na wynos” na zewnętrzny system zamówień, którego nie dotykamy.
- Każde wysłanie zmiany na główną gałąź w serwisie z kodem projektu publikuje stronę, a każda inna gałąź dostaje własny podgląd (z innym adresem zamówień do prób); do podglądu wchodzi każdy, kto ma link.
- Po akceptacji Factory dopisze do Twojego projektu: opis uruchomienia projektu (dziś go nie ma), testy dzisiejszego zachowania strony, skrypt testów z jego zależnościami oraz pliki Factory (znacznik projektu, folder z opisami i planami, ustawienia narzędzi, reguły dla Factory i kilka linii na końcu dwóch istniejących plików). Skutek: każda zmiana przejdzie testy, zanim trafi do gości.
- zatwierdzanie: główna gałąź wymaga zatwierdzenia zmian przez inną osobę, więc Factory nie wyśle zmiany sama · po co: żeby nic nie trafiło do gości bez Twojej wiedzy · skutek: sprawdzona zmiana czeka na Twoje zatwierdzenie, a Factory nie scala jej ani nie publikuje sama · dostęp: Twoje zatwierdzenie zmiany w serwisie z kodem projektu
- Na komputerze, na którym Factory buduje, po akceptacji zainstaluje środowisko do uruchamiania kodu strony bez uprawnień administratora, a przeglądarkę do testów z odgrodzonym pudełkiem, w którym ona działa (to wymaga jednego polecenia administratora, opisanego niżej w części o komputerze).

## Ograniczenia

- Sprawdzenia strony w przeglądarce biegną w jednym rodzaju przeglądarki, więc osoby z innymi przeglądarkami nie mają gwarancji, że to, co zostało sprawdzone, wygląda u nich tak samo.
- Sprawdzamy tylko dwa rozmiary ekranu (komputer i telefon), więc tablety i bardzo wąskie lub bardzo szerokie ekrany nie są sprawdzane osobno.
- Publikację z głównej gałęzi i podglądy gałęzi wykonuje Twoje konto w usłudze publikacji, więc Factory nie sprawdzi ich sama: sprawdza tylko, że przepisy publikacji nadal są w projekcie. Pierwsza publikacja po zmianie to Twój moment, kiedy zobaczysz, że działa.
- Strona jest w jednym języku (polskim), więc goście, którzy czytają po angielsku, nie mają wersji dla siebie.
- Zamówienie na wynos działa tylko tak, jak system zamówień poza stroną: jego nie zmieniamy.
- Główna gałąź wymaga dziś zatwierdzenia zmian przez inną osobę, więc Factory nie opublikuje zmiany sama bez Twojego kroku.

## Czego nie wiemy

- Co dokładnie masz rozwijać: słowa „rozwijaj ją dalej” nie mówią, co zmienić (nowa pozycja w menu, zamówienia, godziny?), więc przejęcie niczego nie zmienia i czeka na Twoją pierwszą prośbę o konkretną zmianę.
- Jaki cel ma strona (np. więcej zamówień na wynos): dziś celem jest tylko to, żeby wszystko działało jak teraz.
- Ilu gości odwiedza stronę: to nie wynika z kodu; zapisaliśmy, że to mała kawiarnia z niskim ruchem, ale w opisie stoi „dużo gości”, więc to założenie czeka na Twoje potwierdzenie (decyzja bez podstawy: skala w opisie).
- Sprawdzenie na żywo: ścieżka „zamówienie na wynos” (krok 3): Factory raz kliknie „Zamów na wynos” na działającej aplikacji testowej i sprawdzi, że system zamówień otwiera się bez błędu; do systemu trafi tylko zwykłe wejście na jego stronę, bez zamawiania i bez danych gości. Adresy zamówień w ustawieniach strony są dziś przykładowe i nie działają, więc bez prawdziwego adresu ten krok zostanie „niesprawdzone na żywo”. Szacunek kosztu sprawdzeń całej roadmapy: nie znam cennika systemu zamówień (jego adres jest przykładowy), więc nie podaję kwoty; jeden przebieg to jedno wejście na stronę bez zamówienia, czyli z reguły bez opłaty. Górna granica liczby przebiegów: koszt na kawałek to jeden przebieg razy 1 ścieżka razy 2 (przed scaleniem i po publikacji) razy 3 próby = 6 przebiegów; przy najwyżej 2 kawałkach, które dostarczają ten krok, to nie więcej niż 12 przebiegów. Do tego sprawdzenia przy publikacjach: najwyżej 2 publikacje razy 1 ścieżka razy 3 próby = 6 przebiegów. To górne granice.
- Kroki, których Factory nie sprawdzi sama: krok 5 (publikacja z głównej gałęzi i podglądy gałęzi): robi to Twoje konto w usłudze publikacji, do którego Factory nie ma dostępu; sprawdzi tylko, że przepisy publikacji są nadal w projekcie.
- Prywatny podgląd w trakcie budowy: dziś go nie ma (komputer nie ma prywatnej sieci), więc czeka na Twoją decyzję w punkcie „Jak będziesz oglądać aplikację w trakcie budowy”.
- Zapora na komputerze, na którym Factory buduje, jest wyłączona; czeka na Twoją decyzję w punkcie „Zapora komputera, na którym Factory buduje”.
- Ustalone przez agenta za Ciebie (widoczne): publikacja i podglądy sprawdzane testem plików przepływów, bez sprawdzania samej publikacji; „Zamów na wynos” sprawdzane na atrapie i na żywo, bez łączenia się z zamawianiem; Factory dokłada do projektu tylko opis uruchomienia, testy, skrypt testów i swoje pliki, a istniejące pliki zostawia.

## Koszt

- Usługa, w której działa strona (hosting na koncie właściciela): przejęcie niczego tu nie zmienia, więc koszt jest taki, jaki jest dziś. Cennika nie sprawdziłem w źródle; z wiedzy ogólnej dla strony wizytówkowej o niskim ruchu może to być plan bezpłatny, a w najgorszym przypadku około 5 USD miesięcznie.
- System zamówień poza stroną: jego koszt nie jest w tym projekcie i się nie zmienia.
- Dodatkowy koszt testów: czas pracy komputera Factory, bez opłat za minuty publikacji. Przed scaleniem każdego kawałka test w przeglądarce w pudełku trwa szacunkowo 1–3 minuty (najgorszy przypadek: najdłuższy zestaw, 3 minuty), a krok budowy kawałka jest dłuższy o ok. 3 minuty. Jednorazowo pobranie przeglądarki i pudełka (ok. 2 GB) to kilka minut po akceptacji.

## Dodatek: technologia

- Strona to statyczny HTML i CSS w `strona/`, serwowany przez Worker w JavaScripcie (moduły ES, bez frameworka, `src/index.js`) na Cloudflare Workers; środowisko uruchomieniowe Node 22.
- Konfiguracja i adresy zamówień: `wrangler.toml` (`ADRES_ZAMOWIEN` w `[vars]`, inny w `[previews.vars]`); wdrożenie przez Wrangler 4 z GitHub Actions (`start.yml`, `podglad.yml`, `testy.yml`).
- Testy dziś: wbudowane `node --test` (`npm test`), trzy testy bez przeglądarki; brak pliku blokady zależności i brak zależności.
- Ocena: gotowy z kompensacją (brak sprawdzania typów i brak frameworka narzucającego układ plików; dwie reguły dla agenta zapisane w ocenie stosu). Technologia właściciela zostaje bez zmian.
- Testy w przeglądarce, które dołoży Factory: Playwright 1.65.0 w Chromium, w kontenerze projektu (rozdzielczości 1280×800 i 390×844).

## Komputer, na którym Factory buduje

- zainstaluję: node (Node.js) 22 (bez administratora); bez narzędzia szkieletu, bo projekt już istnieje
- po akceptacji zainstaluję też zależności projektu z jego pliku blokady (np. `package-lock.json`; dziś projekt nie ma takiego pliku i bez zależności, więc plik i zależności testów dojdą razem ze skryptem testów)
- testy w przeglądarce: Playwright 1.65.0 w Chromium, obraz kontenera `factory-projekt:v1.65.0-1` (ok. 2 GB na dysku, szacunek), program kontenerów docker; tu go nie ma, więc potrzebne jedno polecenie administratora: `apt-get update && apt-get install -y docker.io && systemctl enable --now docker`, żeby sprawdzenia w przeglądarce w ogóle ruszyły
- już jest i działa: git 2.43.0, python3 3.12.3, gitleaks 8.30.1, mise 2026.11.4; port 8787 jest wolny, pamięć (ok. 5 GB wolna) i dysk (64 GB wolne) wystarczą; żadne usługi w tle nie są potrzebne
- zapora: wyłączona (programu zapory tu nie ma); potrzebne jedno polecenie administratora: `apt-get install -y ufw && ufw default deny incoming && ufw default allow outgoing && ufw allow "$(sshd -T | awk '/^port /{print $2; exit}')"/tcp && ufw --force enable`, żeby usługa pomocnicza aplikacji nie była widoczna z internetu
- prywatny podgląd: nie działa (brak Tailscale); kroki poprowadzi posiedzenie dostępów po Twojej zgodzie w punkcie „Jak będziesz oglądać aplikację w trakcie budowy”
