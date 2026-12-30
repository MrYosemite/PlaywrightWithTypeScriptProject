# ShopLab Playwright tests

[![Tests](https://github.com/MrYosemite/PlaywrightWithTypeScriptProject/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/MrYosemite/PlaywrightWithTypeScriptProject/actions/workflows/tests.yml?query=branch%3Amain)

A Playwright and TypeScript test project for the [ShopLab storefront and REST APIs](https://github.com/MrYosemite/ShopLab). The suite focuses on sign-up and login, tested at two levels:

- **API tests** cover the rules in detail: valid and invalid names, emails and passwords, missing fields, account lockout, and disabled or unverified accounts.
- **UI tests** cover what the shopper sees: the forms, successful sign-up and login, and the main error messages. They run in Chromium, Firefox, and WebKit.

## Project status

**In active development.** The sign-up and login tests are in place, and the framework is being expanded to cover more of the shop. The cart tests are next. See [Not covered yet](#not-covered-yet) for the other areas still to be tested.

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
| Run all ShopLab tests | `npm test` |
| Run the UI suite | `npm run test:ui` |
| Run the API suite | `npm run test:api` |
| Run the smoke tests | `npm run test:smoke` |
| Run a single spec | `npx playwright test tests/ui/login.ui.spec.ts --project=chromium` |
| Run the tests with one tag | `npx playwright test --grep @login` |
| Check TypeScript | `npm run type-check` |
| List discovered tests | `npx playwright test --list` |
| Open the HTML report | `npm run report` |

The API specs use Playwright's request fixture and have their own project, so each HTTP check runs once, without a browser.

### Tags

| Tag | Tests |
| --- | --- |
| `@smoke` | The few most important tests, for a quick check that sign-up and login work |
| `@sign-up` | All sign-up tests, API and UI |
| `@login` | All login tests, API and UI |

Tags work together with projects. For example, `npx playwright test --grep @login --project=api` runs only the login API tests.

## Design choices

- **Rules in the API tests, messages in the UI tests.** API tests are fast, so the sign-up and login rules are checked in detail there. UI tests are slower, so they only check what the shopper sees.
- **Tests that could block an account create their own user.** Wrong passwords lock a ShopLab account, so these tests never use a shared one. The `createUser` fixture creates the user and deletes it after the test.
- **Expected values live in one place.** The sign-up and login rules, error messages, and limits are in `test-data/`, and the API and UI tests share them.
- **Similar cases share one test.** Rules such as password length or a missing field are lists of cases, and each case runs as its own test with its own name.
- **UI tests run in three browsers, API tests run once.** API tests don't use a browser, so repeating them for each one would add time and find nothing new.

## Bugs the suite catches

ShopLab has documented bugs that can be switched on one at a time, to check that a test suite notices them. This suite passes with all of them off, and fails when any of these five sign-up and login bugs is on:

| Bug | What breaks in ShopLab | Caught by |
| --- | --- | --- |
| `B08` | Wrong passwords never lock the account | API and UI login tests |
| `B09` | Invalid emails are accepted at sign-up | API sign-up tests |
| `B10` | Weak passwords are accepted at sign-up | API sign-up tests |
| `B21` | The email field on the login page loses its label | UI login tests |
| `B22` | Signing up with a registered email returns status 500 instead of 409 | API sign-up tests |

To try one, start ShopLab, switch the bug on, and run the tests:

```sh
curl -X PUT http://localhost:3000/test/bugs/B21 -H "content-type: application/json" -d '{"enabled":true}'
npm test
```

Switch all bugs off again when you finish:

```sh
curl -X DELETE http://localhost:3000/test/bugs
```

## Not covered yet

- Login with a second step (MFA), a passkey, or an email link
- Password reset and signing out
- Failed sign-up through Northwind, ShopLab's partner login
- Limits on too many requests
- Products, the cart, checkout, orders, and the admin pages
- Mobile screen sizes
- Accessibility testing

The project already has page objects and API clients for some of these areas, ready for future tests.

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
| `test-data/` | Sign-up and login rules, seeded accounts, product references, and form selections |
| `.github/workflows/` | Continuous integration workflow |

UI specs import `test` and `expect` from `fixtures/ui.fixture.ts`. Each page fixture wraps the same Playwright page for that test, so navigation through one page object is visible to the others. The `cartPageWithMouse` fixture seeds the cart through the page's request context before opening the cart. API specs use `fixtures/api.fixture.ts` to access clients through Playwright's request fixture.

## Licence

This project is available under the [MIT licence](LICENSE).
