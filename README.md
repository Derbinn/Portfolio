# Playwright Portfolio

QA Automation portfolio project built with Playwright + TypeScript.  
Covers E2E UI testing and REST API testing with real-world patterns.

## Tech stack

- **Playwright** — E2E and API testing framework
- **TypeScript** — type-safe test code
- **GitHub Actions** — CI/CD pipeline
- **Docker** — containerized test execution

## Project structure
├── pages/                        # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── e2e/
│   │   └── saucedemo.spec.ts     # UI E2E scenarios
│   ├── api/
│   │   ├── booking.spec.ts       # CRUD API tests
│   │   └── authorization.spec.ts # Auth API tests
│   └── fixtures/
│       └── auth.setup.ts         # Global auth setup
├── playwright.config.ts
├── docker-compose.yml
└── .github/workflows/ci.yml

## Key features demonstrated

| Feature | Where |
|---|---|
| Page Object Model | `pages/` |
| `storageState` — login once, reuse across tests | `auth.setup.ts` + `playwright.config.ts` |
| Full E2E purchase flow | `saucedemo.spec.ts` |
| Sorting validation with dynamic assertions | `saucedemo.spec.ts` |
| Negative scenarios (locked user, bad credentials) | `saucedemo.spec.ts`, `authorization.spec.ts` |
| REST API testing — CRUD + auth | `booking.spec.ts`, `authorization.spec.ts` |
| `beforeAll` / `beforeEach` for test isolation | `booking.spec.ts` |
| CI/CD with GitHub Actions | `.github/workflows/ci.yml` |
| Docker support | `docker-compose.yml` |

## Running locally

```bash
npm install
npx playwright install chromium
npx playwright test
```

Run specific suite:

```bash
npx playwright test tests/e2e
npx playwright test tests/api
```

View HTML report:

```bash
npx playwright show-report
```

Run in Docker:

```bash
docker-compose up
```

## Test sites used

- [SauceDemo](https://www.saucedemo.com) — e-commerce UI: auth, cart, checkout, sorting
- [Restful Booker](https://restful-booker.herokuapp.com) — REST API: booking CRUD, authentication