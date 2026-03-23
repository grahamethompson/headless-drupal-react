# Drupal 11 Headless Starter

A ready-to-run starter for building a local headless Drupal experience with a React frontend.

It combines:

- **Drupal 11** managed with Composer
- **DDEV** for local development
- **JSON:API** for content delivery
- **React + Vite** for the frontend app

## Why this starter exists

This project is meant to give you the fastest possible path to a working headless setup:

- Drupal runs as the content backend
- JSON:API exposes content for consumption
- React renders content in a separate frontend app
- DDEV keeps the local environment predictable and easy to bootstrap

## What’s included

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

## To Do




- add authentication for writes or previews
- introduce a typed API client in React
- split frontend deployment from Drupal hosting
- add custom modules or recipes for  content model

## Notes

This starter is intentionally minimal. It is designed to prove the local headless loop first:
Drupal authors content, JSON:API exposes it, React consumes it.
