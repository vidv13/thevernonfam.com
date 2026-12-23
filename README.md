# thevernonfam.com

Static home page for thevernonfam.com, served by GitHub Pages.

Restored from the `tvf_web_linux` decommission backup taken 2026-09-06
(`s3://tvfweb-decom-backup-636957065322/i-0660fa635ce666c24/2026-09-06/www.tar.gz`,
docroot `www/sites/thevernonfam.com/html`). The original EC2 host was
terminated on 2026-09-06.

Home page only. The archived site also contained a `booklist/` page and a
`marlo/` directory of PHP scripts and research data; neither is published here.

## Deploy

Pushing to `main` publishes automatically via GitHub Pages. Pages lets
browsers cache files for up to 10 minutes, so visitors may see the old version
briefly; the recipes page shows a refresh banner once it notices the change.

## Recipes (`/recipes/`)

Weekly dinner plan + family recipe box at thevernonfam.com/recipes/.
Static HTML/CSS/JS, no build step.

- `recipes/data.js` — all content. Add recipes to `RECIPES`; plan a week by
  adding an entry to `WEEKS` with its Monday date and a recipe per day.
- `recipes/app.js` — routing (`#/week`, `#/week/<monday>/<day>`, `#/box`,
  `#/r/<slug>`), check-off state (saved per phone in localStorage),
  keep-screen-on, swipe between days, and an update check that shows a
  "New version — tap to refresh" banner when `data.js`, `app.js` or `style.css`
  change on the server (checked on load, on returning to the tab, and every
  5 minutes; silent when offline).

**Recipe titles: 50 characters or fewer, counting spaces.** The Painted Pantry
design shows at most three title lines on a phone and ends longer titles with
"…". Up to 50 fits typical phones (390px wide); up to 45 also fits small ones
(360px). Put the main dish first and leave side dishes for last, so that if a
title is cut, the important part still shows.

## Design mockups (`/looks/`)

Three farmhouse design directions for the recipes page, for family to try at
thevernonfam.com/looks/. Separate from `/recipes/`: `looks/data.js` is a copy of
the week of Dec 21, 2026 and doesn't update. Not linked from other pages and
marked `noindex`. Safe to delete once a design is picked.
