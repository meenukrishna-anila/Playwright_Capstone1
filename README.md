# Capstone 1 - Playwright UI Tests

End-to-end tests for the [Automation Exercise](https://automationexercise.com) practice website, built with Playwright, TypeScript, and the Page Object Model.

## Requirements

- Node.js 18 or later
- npm
- Internet access to reach `https://automationexercise.com`

## Setup

Install dependencies and the Playwright browsers:

```bash
npm ci
npx playwright install
```

On Linux CI machines, install browser system dependencies as well:

```bash
npx playwright install --with-deps
```

## Run tests

Run the full suite in all configured browsers:

```bash
npx playwright test
```

Run tests in one browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a specific test file or test by title:

```bash
npx playwright test tests/functionalCoverage.spec.ts
npx playwright test --grep "TC03"
```

Run serially, which can help when the remote practice site or browser is slow:

```bash
npx playwright test --workers=1
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Test coverage

The active suite in `tests/functionalCoverage.spec.ts` covers:

1. Valid account login and logout
2. Invalid login
3. Product search
4. Adding a product to the cart and removing it
5. Checkout
6. Placing an order
7. Contact form submission

The authenticated tests create a new account through the website's account-creation API. This requires network access and creates accounts on the external practice site. The data in `testdata/userData.json` is used by the contact form test; do not store real credentials in this file.

`tests/workflow.spec.ts` is currently commented out and does not contribute active tests.

## Project layout

```text
fixtures/                  Shared Playwright fixtures for page objects
pages/                     Page Object Model classes
testdata/userData.json     Contact form test data
tests/                     Playwright test specifications
playwright.config.ts       Browser projects and test configuration
```

## Configuration notes

- The test base URL is `https://automationexercise.com`.
- Chromium, Firefox, and WebKit desktop projects are configured.
- Firefox has a 60-second test timeout because it may run more slowly in this environment.
- Tests run in parallel by default. Use `--workers=1` if the external site or local browser environment is unstable.
- On CI, tests retry twice and use one worker.
- The HTML report is written to `playwright-report/`; test output is written to `test-results/`.
