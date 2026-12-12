---
project_name: kawiarnia-pod-lipa
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-workers
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: custom
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

The cafe's site is the owner's own and its technology stays as it is: static HTML and CSS in `strona/` served by a stateless Cloudflare Workers script (`src/index.js`, no framework) on Node 22, deployed with Wrangler 4 and configured in `wrangler.toml`. The changes build on these components: the Worker serves `/zdrowie` and redirects `/zamow` to the order address from the `ADRES_ZAMOWIEN` variable, which differs for previews. Tests run with the built-in Node test runner through `npm test` (`node --test`, three tests in `test/strona.test.js`); the project has no dependencies, no lockfile and no browser test tool. GitHub Actions runs the tests on pull requests and on `main`, publishes from `main` and creates a preview for every other branch.
