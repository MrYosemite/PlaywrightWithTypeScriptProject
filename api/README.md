# ShopLab API client handoff

The clients use the supplied Playwright `APIRequestContext` for cookies, base URL, and request defaults. Import an endpoint's response map and index it by status, for example `AddItemResponses[201]`. The HTTP methods return `APIResponse` so specs can assert the status before reading the body. Read downloads with `response.body()` or `response.text()`. Server-sent event endpoints that keep the connection open require a streaming consumer to inspect events as they arrive.

## Operation coverage

| Generated operation map | Wrapped | Generated |
| --- | ---: | ---: |
| Public v1 | 248 | 248 |
| Public v2 | 10 | 10 |
| Test support | 83 | 91 |
| Total | 341 | 349 |

The eight unwrapped test-support operations are the four deliberate bug controls, two challenge bypass controls, the weakness catalogue, and retrieval of a user's current TOTP code.

## Files

| Area | Clients and framework files |
| --- | --- |
| Existing clients updated | `auth.api.ts`, `cart.api.ts`, `catalogue.api.ts`, `giftCard.api.ts`, `users.api.ts` |
| Storefront and customer features added | `challenge.api.ts`, `chat.api.ts`, `checkout.api.ts`, `geo.api.ts`, `newsletter.api.ts`, `orders.api.ts`, `support.api.ts` |
| Platform features added | `graphql.api.ts`, `oauth.api.ts`, `platform.api.ts`, `telemetry.api.ts` |
| Admin features added | `admin-catalogue.api.ts`, `admin-integrations.api.ts`, `admin-orders.api.ts`, `admin-reports.api.ts`, `admin-support.api.ts`, `admin-users.api.ts` |
| Test-support features added | `test-controls.api.ts`, `test-data.api.ts`, `test-fixtures.api.ts`, `test-integrations.api.ts`, `test-mailbox.api.ts`, `test-observability.api.ts` |
| Type helpers | `generated/api-types.ts`, `upload-file.ts` |
| Existing consumers | `fixtures/api.fixture.ts`, `fixtures/shoplab.fixture.ts`, `tests/api/auth.api.spec.ts`, `tests/api/cart.api.spec.ts`, `tests/api/product.api.spec.ts` |

## Contracts confirmed in ShopLab source

Examples include account avatar uploads and fixture session, cart, product, and namespace creation returning 201. CSV import and webhook test delivery return 202. Checkout authorisation can return 200 or 202. The catalogue client uses the JSON catalogue routes and accepts the source-confirmed `colour` query parameter. Multipart, URL-encoded, text and raw signed-body methods use their corresponding Playwright request options.

The generated maps still leave these 200 JSON responses as `unknown`. Each client exports the corresponding response map.

| Operation | Response map |
| --- | --- |
| `GET /api/schemas/{version}/{file}` | `GetSchemaResponses` in `platform.api.ts` |
| `GET /api/v1/openapi.json` | `GetOpenApiV1JsonResponses` |
| `GET /api/v2/openapi.json` | `GetOpenApiV2JsonResponses` |
| `GET /test/openapi.json` | `GetOpenApiResponses` |
| `GET /test/payments/provider` | `GetPaymentProviderResponses` |

Payload-dependent values remain broad, including GraphQL selections, job results and errors, configurable fault responses, echoed and captured webhook payloads, projected test data rows, and variable log fields.

## Verification

- `npx tsc --noEmit` passed.
- `npx playwright test --list --reporter=list` discovered 39 tests across three projects, including 15 API test instances.
- `git diff --check` passed.
- The live API checks were blocked when the environment denied ShopLab's loopback listener with `EPERM`.
