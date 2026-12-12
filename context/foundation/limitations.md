# Limitations

## D-001 Ograniczenie: Podgląd gałęzi przekierowuje „Zamów na wynos” na adres zamówień produkcji
- Co odłożone: przepis podglądu gałęzi podaje adres zamówień taki jak na stronie głównej, a PRD (scenariusz, krok 3) i `wrangler.toml` zakładają inny adres w podglądzie; gość albo właściciel klikający „Zamów na wynos” w podglądzie trafiłby do prawdziwego systemu zamówień. Przejęcie niczego tu nie zmienia (zachowanie zachowane jak dziś), a test w S-01 sprawdza adres z konfiguracji na atrapie.
- Kiedy wrócić: gdy właściciel poda adres zamówień do prób albo zleci zmianę podglądu; przepis `.github/workflows/podglad.yml` i `[previews.vars]` w `wrangler.toml`
