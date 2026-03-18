# Drupal 11 Headless Starter

A starter repository for local headless Drupal development with:

- Drupal 11 (Composer-managed)
- DDEV for local infrastructure
- core JSON:API enabled for content delivery
- React + Vite starter app that reads published Drupal `Article` content

## What this gives you

- A Composer-based Drupal 11 codebase rooted at `web/`
- DDEV config for Drupal + Node.js
- A React app in `frontend/`
- Local Drupal settings with:
  - `config/sync` path configured
  - CORS enabled for `*.ddev.site`
  - private files path configured
- DDEV helper commands:
  - `ddev setup`
  - `ddev seed-demo-content`

## Quick start

From the project root:

```bash
ddev start
ddev setup
ddev launch
```

Then open the frontend:

```bash
open https://drupal11-headless.ddev.site:5173
```

## Default local credentials

- Drupal admin username: `admin`
- Drupal admin password: `admin`

## URLs

- Drupal site: `https://drupal11-headless.ddev.site`
- React app: `https://drupal11-headless.ddev.site:5173`
- JSON:API articles endpoint: `https://drupal11-headless.ddev.site/jsonapi/node/article`

## Useful commands

```bash
ddev setup
ddev seed-demo-content
ddev launch $(ddev drush uli)
ddev drush cr
ddev drush status
```

## Project structure

```text
.
├── .ddev/
├── config/
│   └── sync/
├── frontend/
├── resources/
│   └── drupal/
├── scripts/
├── composer.json
└── web/            # created by composer install
```

## How it works

### Drupal

`ddev setup` will:

1. run `composer install`
2. create and wire `settings.php`
3. add local settings and services files
4. install Drupal using the Standard profile
5. enable `jsonapi`
6. seed a few published Article nodes

Because JSON:API is a core module, the React starter can read published content from the Article resource endpoint immediately after setup.

### React app

The frontend lives in `frontend/` and uses Vite. It will:

- default to the same DDEV hostname as the current browser location
- strip port `:5173` and call Drupal on the main site origin
- request `/jsonapi/node/article`
- render title, processed body, and created date

Override the backend manually if needed:

```bash
echo 'VITE_DRUPAL_BASE_URL=https://some-other-drupal.example' > frontend/.env.local
```

## Next steps

A few sensible extensions for a real project:

- add custom content types and fields in Drupal
- export Drupal config to `config/sync`
- add authentication for writes or previews
- introduce a typed API client in React
- split frontend deployment from Drupal hosting
- add custom modules or recipes for your content model

## Notes

This starter is intentionally minimal. It is designed to prove the local headless loop first:
Drupal authors content, JSON:API exposes it, React consumes it.
