# ShopLab Playwright tests

A Playwright and TypeScript test project for the [ShopLab storefront and REST APIs](https://github.com/MrYosemite/ShopLab). The current suite covers storefront smoke checks, cart workflows, and API checks for accounts, catalogue products, and the cart.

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
| Run the API suite once | `npx playwright test tests/api --project=chromium` |
| Run a single spec | `npx playwright test tests/ui/cart.spec.ts --project=chromium` |
| Check TypeScript | `npx tsc --noEmit` |
| List discovered tests | `npx playwright test --list` |
| Open the HTML report | `npx playwright show-report` |

The API specs use Playwright's request fixture. The command above selects one project so the same HTTP checks only run once.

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
| `test-data/` | Seeded accounts, product references, and form selections |

UI specs import `test` and `expect` from `fixtures/ui.fixture.ts`. Each page fixture wraps the same Playwright page for that test, so navigation through one page object is visible to the others. The `cartPageWithMouse` fixture seeds the cart through the page's request context before opening the cart. API specs use `fixtures/api.fixture.ts` to access clients through Playwright's request fixture.
