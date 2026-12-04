# Tesing: offline form exercise

A small Playwright exercise for filling a form and checking the result. The current version uses a local HTML fixture only. It does not authenticate, contact a website, or require an account. CI runs the same offline tests.

## Run the demo

Open [`fixtures/login.html`](fixtures/login.html) from disk in a browser. Enter any dummy text in both fields and submit. The form clears the inputs and displays “Demo submitted.” Do not enter real credentials.

## Run the tests

With Node.js 22 or later, run these commands from the repository root:

```sh
npm ci --ignore-scripts
npx playwright install --only-shell chromium
npm test
```

The setup commands download the pinned dependencies and browser; the tests themselves disable browser networking and load the fixture from disk. On Linux, use `npx playwright install --with-deps --only-shell chromium` if system browser dependencies are missing.

The old live-login scripts and launcher were removed. Do not run copies from older revisions. If any previously committed credentials were real or reused, rotate them: deleting the scripts from the current revision does not remove them from Git history.
