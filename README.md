# Playwright + TypeScript test automation showcase

[![Playwright tests](https://github.com/klimalex/playwright-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/klimalex/playwright-portfolio/actions/workflows/playwright.yml)

A compact example of how I structure a test automation suite: UI tests with the Page Object Model, API tests with typed clients, cross-browser runs and CI with reports.

The tests run against public demo applications:
- **UI:** [Sauce Demo](https://www.saucedemo.com), a demo online store (login, product list, cart, checkout).
- **API:** [DummyJSON](https://dummyjson.com), a public REST API (products, authentication).

## What is inside

| Area | What it shows |
|---|---|
| Page Object Model | `pages/`: locators and actions only, assertions stay in tests |
| Fixtures | `fixtures/test.ts`: page objects, API clients and a logged-in state injected into tests |
| API clients | `api/`: typed wrappers around `APIRequestContext` |
| UI tests | login (positive, negative, data-driven), sorting, cart state, full checkout with order total check |
| API tests | pagination, field selection, contract checks, 404/400/401 cases, create / update / delete |
| Cross-browser | Chromium, Firefox, WebKit, plus a mobile viewport (Pixel 7) for smoke tests |
| Stable locators | `data-test` attributes via `getByTestId`, web-first assertions, no fixed waits |
| CI | GitHub Actions matrix per browser, type check, HTML report as an artifact, weekly scheduled run |

```
api/             API clients (ProductsClient, AuthClient)
fixtures/        custom test fixtures
pages/           page objects (Login, Inventory, Cart, Checkout)
test-data/       public demo credentials and test data
tests/api/       API tests
tests/ui/        UI tests
.github/         CI workflow
```

## Run locally

```bash
npm ci
npx playwright install --with-deps

npm test              # everything: API + all browsers
npm run test:api      # API only
npm run test:ui       # UI on Chromium, Firefox and WebKit
npm run test:smoke    # tests tagged @smoke
npm run report        # open the HTML report
```

Tags: `@smoke`, `@ui`, `@api`. Filter with `--grep`, for example `npx playwright test --grep @api`.

## About

I am a QA engineer (manual and automation) based in Cologne, Germany, working with Playwright, TypeScript and AI-assisted QA. Open to remote projects and to on-site/hybrid work in Cologne.

- LinkedIn: [linkedin.com/in/alex-klimenko-522b1ab5](https://www.linkedin.com/in/alex-klimenko-522b1ab5/)
- Upwork: [upwork.com/freelancers/~015861d4bbe9b6017b](https://www.upwork.com/freelancers/~015861d4bbe9b6017b)
