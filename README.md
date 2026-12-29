# ShopLab Playwright tests

A Playwright and TypeScript test project for the [ShopLab storefront and REST APIs](https://github.com/MrYosemite/ShopLab). The suite focuses on sign-up and login, tested at two levels:

- **API tests** cover the rules in detail: valid and invalid names, emails and passwords, missing fields, account lockout, and disabled or unverified accounts.
- **UI tests** cover what the shopper sees: the forms, successful sign-up and login, and the main error messages. They run in Chromium, Firefox, and WebKit.

There are also UI tests for the cart, a storefront smoke check, and a few API checks for the cart and products.

## Local setup

Use Node.js 24 and npm. Clone ShopLab alongside this repository and start it in a separate terminal.

```sh
git clone https://github.com/MrYosemite/ShopLab.git
cd ShopLab
npm start
```

From this test repository, install dependencies and browsers.

```sh
npm ci
npx playwright install
```

The tests default to `http://localhost:3000`. Set `SHOPLAB_BASE_URL` in your environment or in `.env` if ShopLab runs elsewhere. See [.env.example](.env.example) for the variable and default.

## Run tests

| Task | Command |
| --- | --- |
| Run all ShopLab tests | `npx playwright test` |
| Run the UI suite | `npx playwright test tests/ui` |
| Run the API suite once | `npx playwright test --project=api` |
| Run a single spec | `npx playwright test tests/ui/cart.spec.ts --project=chromium` |
| Check TypeScript | `npx tsc --noEmit` |
| List discovered tests | `npx playwright test --list` |
| Open the HTML report | `npx playwright show-report` |

The API specs use Playwright's request fixture. The command above selects one project so the same HTTP checks only run once.

## Continuous integration

Every push starts a [GitHub Actions workflow](.github/workflows/tests.yml) with three separate jobs:

| Job | What it does |
| --- | --- |
| `type-check` | Checks the TypeScript code |
| `api-tests` | Starts ShopLab and runs the API tests |
| `ui-tests` | Starts ShopLab and runs the UI tests in all three browsers |

The API and UI jobs each save a Playwright HTML report, which can be downloaded from the workflow run for 7 days.

## Project layout

| Directory | Responsibility |
| --- | --- |
| `tests/ui/` | Storefront browser specs |
| `tests/api/` | HTTP API specs |
| `fixtures/` | UI and API test entry points |
| `pages/` | Storefront page objects and shared navigation |
| `pages/account/` | Shared account sidebar and individual account pages |
| `components/` | Row and card objects scoped to a locator |
| `api/` | API clients and hand-written type helpers |
| `api/generated/` | Generated ShopLab API contracts |
| `factories/` | Functions that build valid login and sign-up data, which each test can change |
| `helpers/` | Small date functions |
| `test-data/` | Seeded accounts, product references, and form selections |
| `.github/workflows/` | Continuous integration workflow |

UI specs import `test` and `expect` from `fixtures/ui.fixture.ts`. Each page fixture wraps the same Playwright page for that test, so navigation through one page object is visible to the others. The `cartPageWithMouse` fixture seeds the cart through the page's request context before opening the cart. API specs use `fixtures/api.fixture.ts` to access clients through Playwright's request fixture.
