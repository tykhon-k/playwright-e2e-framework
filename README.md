# playwright-e2e-framework

[![CI](https://github.com/tykhon-k/playwright-e2e-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/tykhon-k/playwright-e2e-framework/actions/workflows/ci.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)

A production-shaped **end-to-end test framework** in Playwright + TypeScript: the Page Object Model, typed fixtures, data-driven cases, cross-browser projects, parallel execution, accessibility checks, a Docker runner, and green CI.

To stay deterministic it ships its own small app under test (`app/`, a login → products → cart flow) served on `localhost` - so the suite never flakes on an external site or gets rate-limited in CI.

## What it demonstrates

- **Page Object Model** - every screen is a class in `src/pages/` exposing intent (`login`, `addToCart`, `checkout`), never raw selectors in tests.
- **Typed fixtures** - `src/fixtures/test-fixtures.ts` injects page objects and an already-authenticated `loggedIn` session, so specs read as behaviour.
- **Data-driven tests** - invalid-login cases come from `src/data/users.ts`.
- **Resilient locators** - role- and label-based (`getByRole`, `getByLabel`) over brittle CSS/XPath.
- **Cross-browser** - Chromium, Firefox, and WebKit projects, run in parallel.
- **Accessibility** - `@axe-core/playwright` scans against WCAG 2 A/AA and fails on serious/critical violations.
- **CI + reporting** - GitHub Actions runs all three browsers and uploads the HTML report as an artifact; `trace`, `screenshot`, and `video` captured on failure.

## Layout

```
app/                     small login -> products -> cart app under test (+ zero-dep static server)
src/pages/               Page Object Model (base, login, inventory, cart)
src/fixtures/            typed Playwright fixtures (page objects + loggedIn session)
src/data/                test data
tests/                   login.spec, cart.spec, accessibility.spec
playwright.config.ts     projects, parallelism, webServer, reporters
Dockerfile               reproducible runner on the official Playwright image
```

## Run it

```bash
npm install
npx playwright install --with-deps

npm test                 # all browsers, parallel
npm run test:chromium    # single browser, fast
npm run test:headed      # watch it run
npm run report           # open the last HTML report
npm run typecheck        # tsc --noEmit
```

Docker:

```bash
docker build -t e2e .
docker run --rm e2e
```

## Anti-flake choices

- Local app under test → no third-party network in the hot path.
- Web-first assertions (`toHaveText`, `toBeVisible`) that auto-wait instead of fixed sleeps.
- Role/label locators that survive markup churn.
- Traces on first retry so a rare failure is debuggable from the CI artifact alone.
