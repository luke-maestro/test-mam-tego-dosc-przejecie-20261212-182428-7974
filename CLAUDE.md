Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-ku9i98m7/grupa-2/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-ku9i98m7/grupa-2/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Verify

`npm test`

Polecenie biegnie przed commitem, który zmienia plik poza context/; commit samych plików w context/ nie uruchamia sprawdzenia. Gdy commit nie zmienia pliku blokady zależności, biegnie tylko część polecenia bez instalacji zależności (np. npm test zamiast npm ci && npm test). Projekt nie ma dziś zależności ani pliku blokady, więc instalacja nie jest potrzebna; gdy pojawi się plik blokady, polecenie brzmi `npm ci && npm test`.
