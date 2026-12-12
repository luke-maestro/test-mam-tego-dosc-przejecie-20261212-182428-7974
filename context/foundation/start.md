# Start projektu: kawiarnia-podglad

## Zgody

## Opis właściciela

Repozytorium: https://github.com/luke-maestro/test-mam-tego-dosc-przejecie-20261212-182428-7974

> „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.”

Opis Maestro:

**Problem.** Właściciel kawiarni chce, żeby Factory przejęła jego stronę na Cloudflare Workers i rozwijała ją dalej: „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.”

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Każdą zmianę strony właściciel robi i publikuje sam | Repo ma testy i publikację przy każdym wysłaniu na `main`, ale nikt poza właścicielem go nie rozwija | `README.md:6` i `.github/workflows/start.yml:7` | krok 2 |
| Czy podgląd gałęzi ma zostać | Właściciel o nim nie mówił | niewiadoma: czy właściciel używa podglądu z `.github/workflows/podglad.yml:6` | krok 2 |

**Przykład.**
1. Gość otwiera stronę kawiarni i widzi godziny otwarcia i menu, jak dziś.
   - Sprawdzenie: test strony sprawdza godziny otwarcia i menu w `strona/index.html`.
2. Właściciel prosi o zmianę strony, a Factory ją robi i sprawdza testami, zanim trafi do gości.
   - Sprawdzenie: testy strony przechodzą na zmianie przed publikacją.

**Po co w strategii.** Strona dalej publikuje się sama po wysłaniu na `main` (`.github/workflows/start.yml`) i pokazuje gościom godziny i menu; przejęcie tego nie psuje.

**Czego nie zbuduję.**
- Konkretnych zmian strony: „rozwijaj ją dalej” — każda zmiana idzie po przejęciu zwykłą drogą zmiany.

**Czego nie wiem.**
- Czy podgląd gałęzi ma zostać — rozstrzyga pytanie przejęcia.

**Granice.** Nic nie kosztuje; kod idzie tylko do repo właściciela na GitHubie, a strona dalej na Cloudflare Workers.

**Kogo dotyczy.** Goście kawiarni, którzy oglądają stronę w przeglądarce na telefonie albo komputerze, i właściciel, który ją zmienia. Problem u użytkownika: tak — właściciel prosi o przejęcie słowami „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.”. Gdzie zmiana nie działa: plik — działa; baza lokalna — nie działa, bo strona nie ma bazy; baza w usłudze zewnętrznej — nie działa, bo strona nie ma bazy; komputer właściciela — działa; serwer — działa; hosting — działa; sklep — nie działa, bo strona nie jest w sklepie z aplikacjami; strona — działa; terminal — nie działa, bo goście oglądają stronę w przeglądarce; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — nie działa, bo to przejęcie istniejącego projektu; przejęta — działa; laboratorium — nie działa, bo to projekt człowieka, a nie laboratorium.

## Pytania do człowieka

- rodzaj: kryterium · krok: prd · pytanie: Czy publikację z głównej gałęzi i podglądy gałęzi sprawdzać w scenariuszu pierwszej wersji, skoro Factory nie ma dostępu do kont publikacji właściciela? (widoczne) · rekomendacja: Wpisać krok z wyjątkiem: część techniczną sprawdza test plików przepływów publikacji, samą publikację właściciel zobaczy przy pierwszym wdrożeniu. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: prd · pytanie: Jak sprawdzić „Zamów na wynos”, skoro system zamówień jest poza repozytorium? (widoczne) · rekomendacja: Sprawdzać przekierowanie na adres zamówień z konfiguracji, bez łączenia się z prawdziwym systemem zamówień: test na atrapie, a na żywo ścieżka zamowienie. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: prd · pytanie: Co Factory dokłada do przejętej strony bez zmiany jej zachowania? (widoczne) · rekomendacja: Opis uruchomienia w README.md, testy dzisiejszego zachowania, skrypt testów z zależnościami i pliki Factory; nic więcej, a istniejące pliki zostają bez zmian. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: prd · pytanie: Jaki typ i skalę przyjąć w PRD, skoro liczba gości nie wynika z kodu? (technika) · rekomendacja: Przyjąć z notatek: aplikacja internetowa, strona wizytówkowa o niskim ruchu, skala do potwierdzenia (pytanie 3 w Open Questions). · wybór: rekomendacja · rozstrzygnął: agent

- rodzaj: zakres · krok: technologia · pytanie: Czy oceniać technologię strony bez zmiany jej stosu i jak oznaczyć brak sprawdzania typów oraz brak frameworka? (technika) · rekomendacja: Zostawić stos właściciela, werdykt „gotowy z kompensacją”, a reguły dla agenta zapisać w ocenie stosu, bez dodawania TypeScript ani frameworka. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: technologia · pytanie: Jaką wersję Node zapisać w mise.toml, skoro projekt nie ma pola engines ani .nvmrc, a na tym komputerze jest Node 26? (technika) · rekomendacja: Zapisać node = "22", jak w przepływach CI projektu, żeby testy lokalne biegły na tej samej wersji co publikacja. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: technologia · pytanie: Czy wdrożenie z start.yml uznać za wdrożenie projektu, skoro sekretów konta i historii przebiegów nie wolno czytać w tym kroku? (widoczne) · rekomendacja: Wpisać workflow start.yml; udany przebieg w GitHubie sprawdzi sam autopilot i zamieni linię na „brak”, jeśli go nie ma. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: przygotowanie-posiedzenia · pytanie: Jak sprawdzić na żywo krok „Zamów na wynos”, skoro adresy zamówień w `wrangler.toml` są przykładowe (example.com) i nie działają? (widoczne) · rekomendacja: Ścieżka na żywo `zamowienie` bez klucza i bez danych gościa; brakujący prawdziwy adres idzie do właściciela jako punkt „Sprawdzenie na żywo”, a bez niego krok zostaje „niesprawdzone na żywo”. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: przygotowanie-posiedzenia · pytanie: Jakie narzędzie testów przeglądarkowych przyjąć, skoro `tech-stack.md` go nie wskazuje (projekt nie ma testów w przeglądarce)? (technika) · rekomendacja: Standard Factory: Playwright 1.65.0 w Chromium, uruchamiany w kontenerze projektu, w dwóch rozdzielczościach (1280×800 i 390×844); nie zmieniam `tech-stack.md`, bo ten krok nie zmienia innych plików. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: przygotowanie-posiedzenia · pytanie: Co zapisać w `sprawdzenia-dostepow.json`, skoro jedyna usługa zewnętrzna (system zamówień) nie ma klucza? (technika) · rekomendacja: Pusty zbiór dostępów (`{"dostepy": {}}`), bo nie ma klucza do sprawdzenia; ścieżkę `zamowienie` sprawdza Factory sama zwykłym wejściem na adres. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: przygotowanie-posiedzenia · pytanie: Jak podać polecenie włączenia zapory, skoro na tym komputerze nie ma programu `ufw`? (technika) · rekomendacja: Polecenie z zadania poprzedzone `apt-get install -y ufw &&`, żeby nie kończyło się błędem „polecenie nie istnieje”. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: akceptacja · pytanie: pytanie przejęcia: Opis: Pytanie przejęcia: czy Factory ma przejąć stronę Kawiarni Pod Lipą w tym stanie. Co zmieniła Factory: - Problem: wiersz o podglądzie dostał dopisek, że Factory rozstrzygnęła go sama (podgląd zostaje bez zmian). - Przykład: przeniosła go do części „Scenariusz człowieka”, bo tak nazywa się ta część w opisie Factory. - Po co w strategii: przeniosła do części „Zgodność z piramidą”, treść bez zmian. - Czego nie zbuduję: przeniosła do części „Czego nie robimy”, treść bez zmian. - Czego nie wiem: usunęła, bo pytanie o podgląd rozstrzygnęła sama. - Granice: przeniosła do części „Zgodność z piramidą” (z podziałem na instalację, pieniądze i dane), treść bez zmian. - Kogo dotyczy: usunęła część o miejscach, w których zmiana nie działa, bo dotyczy tylko laboratorium Factory. - Oczekiwany efekt: dodała, że strona działa jak dziś, a każda następna zmiana przechodzi testy przed gośćmi. - Scenariusz człowieka: dodała do obu kroków nazwę sprawdzenia, stan końcowy i sprzątanie. - Ograniczenia: dodała, co ma zostać (godziny, menu, „Zamów na wynos”, adres kontrolny, publikacja i podgląd) i że nic nie kosztuje. - Czego nie robimy: dodała, że konkretne zmiany strony idą po przejęciu. - Decyzje z góry: dodała, że nie ma żadnych. - Kryteria akceptacji: dodała trzy kryteria: godziny i menu, „Zamów na wynos” z adresem kontrolnym, testy przed publikacją. - Ryzyko: dodała ocenę „niskie”, bo przejęcie nie zmienia zachowania strony. - Zgodność z piramidą: dodała części, których opis nie miał (zakłady, granice, odrzucone prostsze warianty, najbliższy konflikt). Rozstrzygnęła sama: podgląd gałęzi zostaje bez zmian, a „rozwijaj ją dalej” nie wchodzi do przejęcia, bo nie mówi, co zmienić; pierwszą zmianę podasz po przejęciu. Co przejęcie dopisze do Twojego projektu: opis uruchomienia (dziś go nie ma), testy dzisiejszego zachowania strony, skrypt testów z jego zależnościami oraz pliki Factory (znacznik projektu, folder z opisami i planami, ustawienia narzędzi i kilka linii na końcu dwóch istniejących plików). Skutek: każda zmiana przejdzie testy, zanim trafi do gości. Istniejących plików strony nie ruszam. Zmiany przystosowania: żadnej nie robię. Główna wersja strony wymaga dziś zatwierdzenia zmian przez inną osobę, więc Factory nie wyśle zmiany sama. Zostaje Twoje zatwierdzenie w serwisie z kodem projektu: sprawdzona zmiana czeka na Ciebie, a po zatwierdzeniu Factory sprawdza, czy publikacja się udała. Dlatego jedyna możliwa odpowiedź to ta druga; pierwsza, „Tak, scalaj i publikuj sama”, jest tu niedostępna. Co Factory zainstaluje na swoim komputerze: środowisko do uruchamiania kodu strony (Node 22, bez uprawnień administratora) oraz przeglądarkę do testów w odgrodzonym pudełku (ok. 2 GB). Pudełko wymaga jednego polecenia administratora, które Maestro wklei do terminala Hostingera: `apt-get update && apt-get install -y docker.io && systemctl enable --now docker`. Jak Factory wdroży stronę: wdrożenie zostaje takie, jakie projekt już ma. Po scaleniu zmiany nowa wersja trafia do gości sama (przepis publikacji w Twoim projekcie), a Factory sprawdza, czy publikacja się udała. Koszt się nie zmienia: strona działa na Twoim koncie w usłudze hostingu, z wiedzy ogólnej dla strony o niskim ruchu to plan bezpłatny, w najgorszym razie ok. 5 USD miesięcznie (cennika nie sprawdziłam w źródle). System zamówień jest poza stroną i go nie ruszam. Testy zajmują tylko czas komputera Factory, bez opłat. Droga zmian: kto scala i publikuje — przy tej odpowiedzi Ty zatwierdzasz każdą zmianę. Prototypy pokazuję na podglądzie gałęzi na Twoim koncie hostingu; otworzy go każdy, kto ma link, więc nie wkładam w nie niczego prywatnego. Twoje testy w serwisie z kodem: przy tej odpowiedzi ich nie zmieniam; zostają, jak są. Decyzje bez podstawy: w opisie strony stoi, że ma bardzo dużo gości, a to mała kawiarnia z czterema pozycjami menu. Przyjmuję niski ruch; liczbę gości możesz podać później, a zmiana nic nie psuje. Do decyzji później, na posiedzeniu dostępów (nie teraz): prywatny podgląd zmian tylko dla Ciebie (rekomendacja: Tailscale), zapora na komputerze Factory (jedno polecenie administratora) i adres systemu zamówień do sprawdzenia „Zamów na wynos” na żywo; bez prawdziwego adresu ten krok zostanie oznaczony „niesprawdzone na żywo”. Zgody: instalacja Node 22 i przeglądarki do testów z pudełkiem (polecenie administratora wyżej), wysyłka dopisanych plików do Twojego repozytorium na GitHubie, także gałęzi prototypów. Czy projekt się buduje i czy jego testy przechodzą, Factory sprawdzi dopiero po Twojej zgodzie. Rekomendacja: „Tak, ale każdą zmianę zatwierdzę sam, zanim trafi do ludzi”. To jedyna możliwa odpowiedź, bo Twoja główna wersja wymaga zatwierdzenia przez inną osobę. Czego wtedy nie będzie: Factory sama nie scala i nie publikuje, nie przestawia Twoich ustawień publikacji ani testów w serwisie. Pytanie: Czy Factory ma przejąć projekt w tym stanie? Odpowiedz „Tak, ale każdą zmianę zatwierdzę sam, zanim trafi do ludzi”. (odpowiedź człowieka: „Tak, ale każdą zmianę zatwierdzę sam, zanim trafi do ludzi”) · rekomendacja: przejąć projekt w tym stanie · wybór: rekomendacja · rozstrzygnął: człowiek · granica: 20 pytaj mnie (jak wiersz 3)
- rodzaj: kryterium · krok: szkielet · pytanie: Jakie polecenie wpisać w ## Verify, skoro projekt nie ma pliku blokady ani zależności, więc `npm ci` by się nie udało? (technika) · rekomendacja: Samo `npm test` (`node --test`, 3 testy przechodzą); `npm ci && npm test` dopiero, gdy projekt dostanie plik blokady. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: roadmapa · pytanie: Czy rozbić testy dzisiejszego zachowania na kilka kawałków (np. osobno krok „Zamów na wynos” z żywym sprawdzeniem i osobno test przepływów publikacji)? (widoczne) · rekomendacja: Jeden kawałek `testy-dzisiejszego-zachowania`: między krokami scenariusza nie ma punktu zatrzymania (kontrola człowieka, warunek zewnętrzny, bramka, osobne duże ryzyko), a ścieżka na żywo `zamowienie` ma wejść w całości do pozycji, która pierwsza dotyka kroku 3. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: roadmapa · pytanie: Czy program kontenerów i prawdziwy adres zamówień wpisać w Prerequisites kawałka (co blokowałoby „zrób kolejny kawałek”)? (technika) · rekomendacja: Nie: to dostępy, więc idą do pola „Potrzebuje”; adres zamówień nie jest obowiązkowy (bez niego krok 3 jest „niesprawdzone na żywo”), a polecenie administratora zbiera posiedzenie dostępów. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: roadmapa · pytanie: Czy braki z `health-check.md` (formater i linter, sprawdzanie typów, `.editorconfig`) wpisać do roadmapy albo rejestru ograniczeń? (technika) · rekomendacja: Nie: PRD przejęcia nie ma ich w `## Scope of Change`, a brak pliku blokady załatwia ten sam kawałek razem z pierwszą zależnością; reszta to zmiany, które właściciel zleci zwykłą drogą zmiany. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: zakres · krok: plan-testow · pytanie: Jaki zakres skanu i jakie źródła przyjąć dla planu testów małej strony (jedna zmiana w roadmapie, jeden plik testów)? (technika) · rekomendacja: Przeczytać PRD, roadmapę, notatki, `start.md`, `tech-stack.md`, `CLAUDE.md`, kod Workera, dzisiejszy test i trzy przepisy publikacji; bez dalszego skanu katalogów. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: plan-testow · pytanie: Czy ryzyko „podgląd gałęzi używa adresu zamówień produkcji” opisać w planie testów i wpisać do rejestru ograniczeń, skoro przejęcie nie zmienia dzisiejszego zachowania? (widoczne) · rekomendacja: Tak: ryzyko #6 w planie i wpis D-001 w rejestrze; przepisu podglądu nie zmieniamy, bo zachowanie ma zostać jak dziś, a decyzję o zmianie podejmie właściciel. · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: plan-testow · pytanie: Jak ocenić bazę testów i czy dopuścić ryzyko #2 (instalacja zależności w przepisach publikacji, które uruchamiają samo `npm test`) do planu bez zmiany przepisów w tym kroku? (technika) · rekomendacja: Baza „none” (jeden plik testów, brak konfiguracji); ryzyko #2 zostaje w planie dla kawałka S-01, który rozstrzygnie je tak, by żaden istniejący plik projektu nie został zmieniony bez zgody właściciela. · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje bez podstawy

- Skala „users: large” (dużo gości) · `context/foundation/prd.md`, nagłówek (`target_scale`) · bez podstawy: opis właściciela nie mówi nic o liczbie gości, a notatki (`shape-notes.md`, `product_type` i `target_scale`) nazywają stronę małej kawiarni o niskim ruchu, więc „large” nie wynika z żadnego z nich
  - Opis: W opisie strony stoi, że z kawiarni korzysta bardzo dużo gości, choć to mała kawiarnia ze stroną z godzinami i menu. Skutek dla Ciebie: Factory mogłaby planować i sprawdzać stronę tak, jakby miała obsłużyć tłum, czyli robić więcej, niż strona z czterema pozycjami menu potrzebuje.
  - Rekomendacja: Przyjąć małą kawiarnię z niskim ruchem; liczbę gości możesz podać później, a zmiana tej jednej wartości niczego nie psuje.
  - Pytanie: Czy przyjąć, że kawiarnię odwiedza niewielu gości dziennie? Odpowiedz „Tak, mały ruch” albo podaj przybliżoną liczbę gości dziennie na stronie.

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

- krok 1: test w przeglądarce w Chromium, 1280×800 i 390×844 (bez przewijania w poziomie, sekcja godzin widoczna) · bo strona ma ekrany, a godziny widzi gość na obu urządzeniach
- krok 2: test w przeglądarce w Chromium, 1280×800 i 390×844 (cztery pozycje z cenami widoczne, bez przewijania w poziomie) · bo menu widzi gość na obu urządzeniach
- krok 3: test w przeglądarce w Chromium, 1280×800 i 390×844, na atrapie (link widoczny, klikalny, przekierowanie na adres z konfiguracji) · zależy od systemu zamówień poza repozytorium, więc na żywo: ścieżka zamowienie
- krok 4: test w przeglądarce w Chromium, 1280×800 i 390×844 (widoczna treść „ok”, bez przewijania w poziomie) · bo `/zdrowie` otwiera się w przeglądarce
- krok 5: test bez przeglądarki czyta pliki przepływów publikacji, plus wyjątek · publikację wykonuje repozytorium właściciela z danymi dostępu do jego konta w usłudze hostingu, których Factory nie ma; część techniczną sprawdza ten test

## Ścieżki na żywo

- zamowienie: kroki 3 · usługi: system zamówień kawiarni (adres z konfiguracji `ADRES_ZAMOWIEN`, bez klucza) · sprawdzenie: Factory uruchamia aplikację testową z adresem zamówień podglądu, w Chromium (1280×800 i 390×844) klika „Zamów na wynos”, sprawdza, że przekierowanie wskazuje adres zamówień podglądu, i że ten adres odpowiada na zwykłe wejście na stronę (bez składania zamówienia), przed scaleniem kawałka, który dostarcza krok 3 · stan końcowy: przeglądarka stoi na stronie systemu zamówień podglądu, odpowiedź bez błędu · dane: do systemu zamówień trafia tylko zwykłe wejście na jego stronę z aplikacji testowej, bez żadnych danych gościa ani zamówienia · brakuje: prawdziwy adres systemu zamówień dla podglądu (w `wrangler.toml` stoją adresy przykładowe w domenie example.com, które nie działają)

## Sprawdzenia przed posiedzeniem

- prywatny podgląd: `command -v tailscale` (programu nie ma, więc status i operator nie do sprawdzenia); `id -un` daje root · wynik: niespełnione
- zapora: `ufw status` (polecenie nie istnieje), brak plików `/etc/ufw/ufw.conf` i `/etc/default/ufw` · wynik: niespełnione
- próba: brak
- testy w przeglądarce: Playwright 1.65.0 (Chromium), obraz kontenera `factory-projekt:v1.65.0-1` zbudowany z obrazu przeglądarki Playwright v1.65.0 (ok. 2 GB na dysku, szacunek: obrazu jeszcze nie ma na tym komputerze), program kontenerów docker · sprawdzone: `command -v docker podman` (żadnego nie ma); `df -h /tmp` pokazuje 64 GB wolnego, więc miejsca wystarczy · wynik: niespełnione

## Do decyzji na posiedzeniu

- Possible access to your sensitive data: Jak będziesz oglądać aplikację w trakcie budowy
  Factory może mieć dostęp do Twoich danych na Twoich urządzeniach przez czas budowy, gdy są w jednej sieci z komputerem Factory.
  - Opis: Dziś stronę kawiarni da się obejrzeć tylko przez publiczny podgląd, który otworzy każdy, kto dostanie link. Żebyś mógł oglądać zmiany (np. nowe godziny otwarcia) zanim trafią do gości, i tylko Ty, potrzebny jest prywatny podgląd o innym adresie niż strona dla gości. Twoje urządzenia są w jednej sieci z komputerem Factory przez całą budowę, a reguła w panelu sieci blokuje Factory połączenia do nich, co Factory sama sprawdza.
  - Rekomendacja: Prywatna sieć Tailscale (darmowy plan, podgląd widoczny tylko na Twoich urządzeniach). Kroki poprowadzi posiedzenie dostępów: zakładasz konto Tailscale i dajesz Maestro klucz do panelu; jako root uruchamiasz instalację i logowanie komputera, na którym Factory buduje (operator konta: root, wynik `id -un`); logujesz telefon i komputer w tej samej sieci. Włączenie HTTPS, wyłączenie wygasania klucza maszyny i regułę blokującą Factory połączenia do Twoich urządzeń robi Maestro kluczem od Ciebie. Do tego zgoda na to, że nazwa maszyny i sieci trafi do publicznego rejestru certyfikatów.
  - Pytanie: Czy zgadzasz się na prywatny podgląd w sieci Tailscale na takich zasadach? Odpowiedz „Tak, prywatny podgląd w Tailscale” albo „Nie, oglądam tylko publiczny podgląd z linkiem”.
- Zapora komputera, na którym Factory buduje
  - Opis: Ten komputer nie ma włączonej zapory. Gdyby Factory uruchomiła przy budowie pomocniczą usługę (np. podgląd strony na czas sprawdzania godzin i menu), która słucha na wszystkich adresach, byłaby widoczna z internetu dla obcych, a nie tylko dla Factory.
  - Rekomendacja: Włączyć zaporę jednym poleceniem roota wklejonym przez Maestro do terminala Hostingera: `apt-get install -y ufw && ufw default deny incoming && ufw default allow outgoing && ufw allow "$(sshd -T | awk '/^port /{print $2; exit}')"/tcp && ufw --force enable`. Polecenie samo bierze port SSH z `sshd -T` w chwili wklejenia, także z plików `/etc/ssh/sshd_config.d/`, a przy pustym wyniku kończy się błędem, zanim włączy zaporę, więc nie odetnie SSH. Zainstalowanie programu zapory (`apt-get install -y ufw`) jest dodane, bo tu go jeszcze nie ma.
  - Pytanie: Czy Maestro ma wkleić to polecenie jako root w terminalu Hostingera? Odpowiedz „Tak, włączcie zaporę” albo „Nie, zostawiam bez zapory”.
- Testy w przeglądarce: program kontenerów na komputerze, na którym Factory buduje
  - Opis: Zanim zmiany w stronie (np. link „Zamów na wynos”) trafią do gości, Factory otworzy stronę w prawdziwej przeglądarce na rozmiarze komputera i telefonu. Takie sprawdzenie biegnie w odgrodzonym pudełku, a na tym komputerze nie ma programu, który je uruchamia, więc bez niego te sprawdzenia nie ruszą. Pobranie przeglądarki i pudełka (ok. 2 GB, szacunek) zrobi kawałek po Twojej akceptacji, a nie teraz.
  - Rekomendacja: Zainstalować program kontenerów jednym poleceniem roota, które Maestro wklei do terminala Hostingera: `apt-get update && apt-get install -y docker.io && systemctl enable --now docker`. Konto, na którym Factory buduje, to root, więc nie trzeba dodawać nikogo do grupy.
  - Pytanie: Czy Maestro ma wkleić to polecenie jako root w terminalu Hostingera? Odpowiedz „Tak, zainstalujcie” albo „Nie, bez sprawdzania w przeglądarce”.
- Sprawdzenie na żywo: zamówienie na wynos
  - Opis: Przy kliknięciu „Zamów na wynos” gość trafia do systemu zamówień poza stroną. Factory sprawdza to zawsze na atrapie, ale chce też raz kliknąć przycisk na działającej aplikacji testowej i zobaczyć, że prawdziwy system zamówień otwiera się bez błędu, zanim kawałek zostanie scalony. W ustawieniach strony stoją dziś adresy przykładowe (nieistniejące), więc bez prawdziwego adresu nie ma co sprawdzać. Do systemu trafi tylko zwykłe wejście na jego stronę, bez zamawiania i bez danych gościa.
  - Rekomendacja: Podać prawdziwy adres systemu zamówień do prób (podglądowy, jeśli taki jest), a bez niego oddać stronę z napisem „niesprawdzone na żywo” przy kroku „Zamów na wynos”.
  - Pytanie: Czy podajesz adres systemu zamówień do sprawdzenia na żywo? Odpowiedz „Tak, adres to …” albo „Niesprawdzone na żywo”.

## Wdrożenie projektu

- workflow .github/workflows/start.yml uruchamiany wysłaniem na gałąź główną

## Akceptacja

- czas: 2026-12-12 18:36 · kto: człowiek · akceptacja: przejęcie bez przystosowania · odpowiedź: „Tak, ale każdą zmianę zatwierdzę sam, zanim trafi do ludzi”

## Zatrzymania autopilota

- czas: 2026-12-12 18:32 · krok: akceptacja · powód: czeka na pytanie przejęcia: zacommitowany context/foundation/start.md nie ma w ## Akceptacja linii z kto: człowiek i akceptacja: przejęcie zapisanej po pytaniu o stan z commita 5f2f6bebfa27. Zadaj człowiekowi pytanie przejęcia według sekcji „Pytanie przejęcia” w /tmp/przebieg-rozmowy-ku9i98m7/grupa… · zrobiono: — · skutek: —
- czas: 2026-12-12 18:34 · krok: akceptacja · powód: czeka na pytanie przejęcia: zacommitowany context/foundation/start.md nie ma w ## Akceptacja linii z kto: człowiek i akceptacja: przejęcie zapisanej po pytaniu o stan z commita ed5058794067. Zadaj człowiekowi pytanie przejęcia według sekcji „Pytanie przejęcia” w /tmp/przebieg-rozmowy-ku9i98m7/grupa… · zrobiono: — · skutek: —
- czas: 2026-12-12 18:35 · krok: akceptacja · powód: czeka na pytanie przejęcia: zacommitowany context/foundation/start.md nie ma w ## Akceptacja linii z kto: człowiek i akceptacja: przejęcie zapisanej po pytaniu o stan z commita c6725e5c53ee. Zadaj człowiekowi pytanie przejęcia według sekcji „Pytanie przejęcia” w /tmp/przebieg-rozmowy-ku9i98m7/grupa… · zrobiono: — · skutek: —
- czas: 2026-12-12 18:40 · krok: lista · powód: lista końcowa czeka na sesję: zacommitowany context/foundation/start.md nie ma sekcji ## Lista końcowa. Pokaż człowiekowi listę końcową według sekcji „Lista końcowa” w /tmp/przebieg-rozmowy-ku9i98m7/grupa-2/kopia/docs/start-projektu.md, zapisz ją w nowej sekcji ## Lista końcowa na końcu context/fou… · zrobiono: — · skutek: —

## Programy kroków

- `npm test`, `npm test`, działa
- git, git --version, działa
- python3, python3 --version, działa
- gitleaks, gitleaks version, działa
- npm, npm --version, działa
- node, node --version, działa
- playwright, command -v playwright, brak programu: kod 127; narzędzia testów w przeglądarce dokłada kawałek S-01

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 42d8a5ce-fad1-4bd8-95e1-db02cf28b737 | 2026-12-12T18:26:07+00:00 | 108 | claude-sonnet-5-5 | 13 | 15146 | 273735 | 49328 | 57544 | 0.3762 | 107 | 0 | 0 | 0 | 0 | 29176 | 14 | 0 | high |
| technologia | a82cada8-7f03-4703-99fd-4ba5699cc46d | 2026-12-12T18:28:05+00:00 | 81 | claude-sonnet-5-5 | 16 | 11471 | 426202 | 55638 | 65764 | 0.3799 | 80 | 2 | 0 | 0 | 0 | 31538 | 22 | 0 | high |
| przygotowanie-posiedzenia | 8e56acf6-c4b8-4de9-abcd-d74148adfa1e | 2026-12-12T18:29:39+00:00 | 188 | claude-sonnet-5-5 | 32 | 26080 | 965062 | 73398 | 83524 | 0.6510 | 186 | 2 | 0 | 0 | 0 | 31380 | 21 | 0 | high |
| szkielet | 8f986582-7073-4ca5-b529-22397732a98b | 2026-12-12T18:36:31+00:00 | 42 | claude-sonnet-5-5 | 13 | 5487 | 301680 | 45991 | 56117 | 0.2690 | 40 | 1 | 1 | 1 | 1 | 30338 | 11 | 0 | high |
| roadmapa | a3feb259-dab9-4093-954d-3000ded4e55f | 2026-12-12T18:37:22+00:00 | 99 | claude-sonnet-5-5 | 17 | 13411 | 594025 | 93373 | 103499 | 0.5670 | 98 | 1 | 0 | 0 | 0 | 32548 | 17 | 0 | high |
| plan-testow | 18733170-a4c6-4987-9c0c-9e852ef54733 | 2026-12-12T18:39:09+00:00 | 93 | claude-sonnet-5-5 | 17 | 12356 | 457455 | 61893 | 72019 | 0.4169 | 92 | 3 | 2 | 2 | 1 | 29177 | 26 | 0 | high |

## Pierwszy kawałek

- testy-dzisiejszego-zachowania

## Przystosowanie

- nie do przystosowania: zatwierdzanie · gałąź główna main wymaga zatwierdzenia zmian przez inną osobę, więc Factory nie wyśle zmiany sama

## Fakty przejęcia

- podgląd: Cloudflare Workers: podgląd gałęzi z .github/workflows/podglad.yml · otworzy: każdy z linkiem
- ustawienia podglądu: zmienne podglądu: ADRES_ZAMOWIEN; takie same jak produkcji: brak
- wymóg pull requestu: tak
- zatwierdzenie: tak
- ci: .github/workflows/podglad.yml (testy: nie, publikuje: tak); .github/workflows/start.yml (testy: tak, publikuje: tak); .github/workflows/testy.yml (testy: tak, publikuje: nie)
- pracują inni: nie

## Opis przejęcia

**Problem.** Właściciel kawiarni chce, żeby Factory przejęła jego stronę na Cloudflare Workers i rozwijała ją dalej: „Przejmij stronę mojej kawiarni i rozwijaj ją dalej.”

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Każdą zmianę strony właściciel robi i publikuje sam | Repo ma testy i publikację przy każdym wysłaniu na `main`, ale nikt poza właścicielem go nie rozwija | `README.md:6` i `.github/workflows/start.yml:7` | krok 2 |
| Czy podgląd gałęzi ma zostać | Właściciel o nim nie mówił | niewiadoma: czy właściciel używa podglądu z `.github/workflows/podglad.yml:6` | krok 2 · rozstrzygnął: agent — zostaje bez zmian |

**Oczekiwany efekt.**
- Strona działa po przejęciu tak jak dziś: godziny otwarcia, menu, przycisk „Zamów na wynos”, publikacja z `main` i podgląd gałęzi.
- Każda następna zmiana strony przechodzi testy dzisiejszego zachowania, zanim trafi do gości.

**Scenariusz człowieka.**
1. Gość otwiera stronę kawiarni i widzi godziny otwarcia i menu, jak dziś.
   - Sprawdzenie: godziny-i-menu · stan końcowy: strona pokazuje godziny otwarcia i menu z cenami · sprzątanie: nic nie tworzy
2. Właściciel prosi o zmianę strony, a Factory ją robi i sprawdza testami, zanim trafi do gości.
   - Sprawdzenie: testy-zmiany · stan końcowy: testy strony przechodzą na zmianie przed publikacją · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Goście kawiarni, którzy oglądają stronę w przeglądarce na telefonie albo komputerze, i właściciel, który ją zmienia.

**Ograniczenia.**
- Zachować: godziny, menu, „Zamów na wynos”, `/zamow`, `/zdrowie`, publikację z `main` i podgląd gałęzi.
- Koszt: nic; kod idzie tylko do repo właściciela na GitHubie, a strona dalej na Cloudflare Workers.

**Czego nie robimy.**
- Konkretnych zmian strony: „rozwijaj ją dalej” — każda zmiana idzie po przejęciu zwykłą drogą zmiany.

**Decyzje z góry.**
- brak

**Kryteria akceptacji.**

- **C1.** Strona pokazuje godziny otwarcia i menu.
  - Sprawdzenie: polecenie `npm test`
  - Zakres testów: dwie rozdzielczości
- **C2.** Przekierowanie „Zamów na wynos” (`/zamow`) i punkt zdrowia (`/zdrowie`) działają jak dziś.
  - Sprawdzenie: polecenie `npm test`
- **C3.** Zmiana strony przechodzi testy przed publikacją, a przepisy publikacji z `main` i podglądu gałęzi zostają w projekcie.
  - Sprawdzenie: weryfikator — czyta workflow `testy`, `start` i `podglad` i widzi, że testy biegną na pull requeście, a publikacja i podgląd są na swoim miejscu

**Ryzyko.** Niskie. Przejęcie nie zmienia zachowania strony.

**Zgodność z piramidą.**
- Po co: strona dalej publikuje się sama po wysłaniu na `main` (`.github/workflows/start.yml`) i pokazuje gościom godziny i menu; przejęcie tego nie psuje.
- Zakłady: wzmacnia sprawdzanie zmian testami; nie łamie publikacji.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) przejęcie bez testów — zmiany nie byłyby sprawdzone; (b) przejęcie bez zmian w repo — Factory nie miałaby jak sprawdzać zmian
- Najbliżej konfliktu: nie zmieniać działającej strony, przechodzi, bo przejęcie niczego nie zmienia w jej zachowaniu.

## Lista końcowa

- Technologia: statyczna strona (HTML i CSS) z małym Workerem w JavaScripcie na Cloudflare Workers, testy `node --test`.
- Uruchomienie i sprawdzenie: polecenie sprawdzające `npm test` w kontenerze projektu skończyło się kodem 0 (3 testy przechodzą).
- Pierwszy kawałek roadmapy: S-01 `testy-dzisiejszego-zachowania`: testy godzin, menu, „Zamów na wynos”, adresu kontrolnego i przepisów publikacji, plus opis uruchomienia w README.
- Pytania rozstrzygnięte przez agenta: patrz `## Pytania do człowieka` (linie `rozstrzygnął: agent`).
- Repo: https://github.com/luke-maestro/test-mam-tego-dosc-przejecie-20261212-182428-7974; start czeka w pull requeście https://github.com/luke-maestro/test-mam-tego-dosc-przejecie-20261212-182428-7974/pull/1 na scalenie przez właściciela.
- Prośba z wiadomości przejęcia: brak
- Podgląd: brak, bo przejęcie bez przystosowania nie uruchamia aplikacji na danych testowych (strona nie ma bazy ani danych, jest tylko podgląd gałęzi na koncie hostingu właściciela).
- Czego nie będzie: Factory sama nie scala i nie publikuje (gałąź główna wymaga zatwierdzenia przez inną osobę), nie zmienia plików wdrożenia, ustawień usług ani testów w CI właściciela; każda sprawdzona zmiana czeka na jego zatwierdzenie.

Żeby cała roadmapa poszła bez ciebie, przygotuj:
- zgodę na jedno polecenie administratora (instalacja programu kontenerów) do terminala Hostingera (S-01)
- prawdziwy adres systemu zamówień do prób, bez klucza i nieobowiązkowy (S-01)

Po posiedzeniu dostępów wklej: `zrób S-01`

## Pytania do właściciela

- zbędne pytania: 0
- niepełne pytania: 0
- decyzje z upoważnienia: 0
