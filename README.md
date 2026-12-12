# Kawiarnia Pod Lipą

Strona kawiarni na Cloudflare Workers: pliki strony w `strona/`, Worker w `src/index.js`.

- Testy: `npm test`.
- Publikacja: każde wysłanie na `main` wdraża stronę (`.github/workflows/start.yml`).
- Podgląd: każda inna gałąź dostaje własny podgląd z adresem zamówień do testów (`.github/workflows/podglad.yml`).
