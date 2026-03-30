# Playwright VRT bundle for your DDEV + Drupal + React starter

This bundle is designed to be dropped directly into:

`frontend/tests/playwright`

## Files

- `playwright.config.ts` - config that runs from `tests/playwright`
- `routes.vrt.spec.ts` - first-pass visual regression suite
- `screenshot.css` - optional CSS to hide unstable elements during capture
- `package-scripts-snippet.json` - scripts to copy into `frontend/package.json`

## Install

From `frontend/`:

```bash
npm i -D @playwright/test
npx playwright install chromium
```

## Where to put this

Extract the zip so the files land here:

```text
frontend/
  tests/
    playwright/
      playwright.config.ts
      routes.vrt.spec.ts
      screenshot.css
      package-scripts-snippet.json
```

## Package.json scripts

Copy the scripts from `package-scripts-snippet.json` into `frontend/package.json`.

They assume the config lives in `tests/playwright/playwright.config.ts`.

## Run

Start your local stack first:

```bash
ddev start
ddev npm run --prefix frontend dev
```

Then from `frontend/`:

```bash
npm run vrt:update
npm run vrt
npm run vrt:ui
```

## Default base URL

The config defaults to:

`https://drupal11-headless.ddev.site:5173`

You can override it for another environment:

```bash
BASE_URL=https://some-other-host.ddev.site:5173 npm run vrt
```

## Notes

- This starts with Chromium only to keep baselines stable.
- Local HTTPS is allowed via `ignoreHTTPSErrors: true`.
- Screenshots are taken only after key UI elements are visible.
- Baselines should ideally be generated and compared in the same environment.

## Optional masking / stabilisation

`screenshot.css` is included for future use. Example:

```ts
await expect(page).toHaveScreenshot('page.png', {
  fullPage: true,
  stylePath: require.resolve('./screenshot.css'),
});
```

You can also mask specific volatile regions:

```ts
await expect(page).toHaveScreenshot('page.png', {
  fullPage: true,
  mask: [page.locator('[data-vrt-mask]')],
});
```
