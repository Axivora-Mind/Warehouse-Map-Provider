<div align="center">

<img src="src/favicon.svg" alt="Warehouse Map logo" width="72" height="72">

# Warehouse Map Provider

**An embeddable live warehouse map: racks, bays, shelves and bins, roads, gates, employees, forklifts and robots.**
Plain JavaScript, no dependencies. React component, TypeScript types and a Node.js live server included.

![node](https://img.shields.io/badge/node-%3E%3D18-3c873a)
![dependencies](https://img.shields.io/badge/runtime%20dependencies-0-188038)
![tests](https://img.shields.io/badge/tests-35%20node%20%2B%2059%20browser-1a73e8)
![license](https://img.shields.io/badge/license-MIT-blue)
<!-- After you publish, add:  [![npm](https://img.shields.io/npm/v/@axivora-mind/warehouse-map)](https://www.npmjs.com/package/@axivora-mind/warehouse-map)
     and the CI badge:        [![CI](https://github.com/Axivora-Mind/Warehouse-Map-Provider/actions/workflows/ci.yml/badge.svg)](https://github.com/Axivora-Mind/Warehouse-Map-Provider/actions) -->

<img src="docs/images/overview-light.jpg" alt="The warehouse map in light mode" width="860">

</div>

> **Sample data is simulated.** The package server invents employees, forklifts, robots, stock and gate traffic until you send your own data (`MODE=external`).

## What you get

| | |
|---|---|
| **Map from JSON** | Floor plan, racks (4 shelves x 2 bins per bay), aisles, gates, parking, rest rooms, packing stations. 3 sample warehouses with different sizes, outlines and rack designs. |
| **Live data** | Server-Sent Events stream and a REST API, or push your own data with `POST /api/live`. |
| **Real traffic rules** | Go (dashed) and come (solid) roads, keep left or keep right by country, junction queues, parking, drivers who walk from the rest room. |
| **Pick and pack** | Orders, batches of nearby picks, hand carts, packing stations, order numbers and batch numbers. |
| **Navigation** | Click a unit for its route line, or press **Drive**: 3D camera that turns with the unit, direction card, traffic warning, spoken directions (woman or man voice). |
| **Views** | Manager screen, employee screen, forklift-driver screen, robot screen. |
| **Everything switchable** | 51 show / hide variables, light and dark mode, stroke control, custom tooltips. |
| **Designer** | A page to design a warehouse (any outline, rack and bin sizes, aisles, gates) and export the JSON. |
| **Documentation** | A React documentation site in English and Sinhala (Tamil and Hindi partly). |

## Screenshots

<table>
<tr>
<td width="50%"><img src="docs/images/overview-dark-stock.jpg" alt="Dark mode, colour by stock level"><br><sub><b>Dark mode</b> with every bay coloured by stock level.</sub></td>
<td width="50%"><img src="docs/images/pick-card.jpg" alt="Pick card"><br><sub><b>Pick card</b>: item, place, next item, batch and order number, and the <i>Picked</i> button.</sub></td>
</tr>
<tr>
<td><img src="docs/images/drive-mode.jpg" alt="Drive mode"><br><sub><b>Drive mode</b>: direction card, traffic card (<i>Road clear</i> / <i>Slow down</i>) and the employee card.</sub></td>
<td><img src="docs/images/designer.jpg" alt="Warehouse designer"><br><sub><b>Designer</b>: sizes, racks, routes and gates with a live plan, map preview and JSON export.</sub></td>
</tr>
<tr>
<td colspan="2"><img src="docs/images/docs-site.jpg" alt="Documentation site"><br><sub><b>Documentation site</b> (<code>/docs/</code>): categories, search, light and dark mode, English and Sinhala.</sub></td>
</tr>
</table>

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer. No `npm install` is needed to run the server.

```bash
git clone https://github.com/Axivora-Mind/Warehouse-Map-Provider.git
cd Warehouse-Map-Provider
npm start
```

| Open | What |
|---|---|
| http://127.0.0.1:5173/ | the map (`?warehouse=W1`, `W2`, `W3`; `?theme=dark`) |
| http://127.0.0.1:5173/viewer/console.html | admin console (fleet counts, gates, picks, show / hide) |
| http://127.0.0.1:5173/designer/ | warehouse designer |
| http://127.0.0.1:5173/docs/ | documentation |

## Use it in your page

```html
<script src="src/icons.js"></script>
<script src="src/warehouse-map.js"></script>
<div id="map" style="height:100vh"></div>
<script>
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',   // the package server (or your backend with the same API)
    warehouse: 'W1',
    theme: 'light',                     // 'light' | 'dark' | 'auto'
    show: { legend: false }             // hide anything you do not need
  });
</script>
```

### React

```bash
npm install @axivora-mind/warehouse-map
npx warehouse-map-server 5173
```

```tsx
import { WarehouseView } from '@axivora-mind/warehouse-map/react';

<WarehouseView baseUrl="http://127.0.0.1:5173" warehouse="W1" theme="auto"
               onBayClick={(bay) => console.log(bay.code)} />
```

The component needs a parent with a height. In Next.js put `'use client'` at the top of the file.
Examples for plain HTML, Node.js, PHP, Python, C# (ASP.NET, Blazor, Razor), Laravel and Flutter are in [`examples/`](examples) and in the documentation.

## A screen for each person

```js
WarehouseMap.mount(el, { baseUrl, view: 'manager' });                                  // everything
WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007' });                // follows one employee, drive mode, pick card
WarehouseMap.mount(el, { baseUrl, view: 'forklift', unit: 'FL-05' });                  // the forklift and its driver
WarehouseMap.mount(el, { baseUrl, view: 'robot',    unit: 'RB-01', voice: false });
```

The pick card has a **Picked** button. It raises the `picked` event with the package (item, quantity, place, order number, batch number, unit) and posts it to `POST /api/picks/picked`; your backend answers and the unit moves on to its next item.

```js
map.on('picked', pack => console.log(pack));        // { id, item, qty, location, orderNo, batchNo, entityId, ... }
map.on('pickresult', res => console.log(res.ok, res.json));
```

## Send your own live data

```http
POST /api/live        { "warehouse": "W1",
                        "vehicles": [ { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "heading": 90,
                                        "badge": "VIP", "operator": { "code": "EMP-900", "name": "Kamal Perera", "phone": "+94 77 555 0000" } } ],
                        "workers":  [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "phone": "+94 77 123 4567" } ] }
POST /api/picks         { "warehouse": "W1", "sku": "ITM-004", "qty": 2, "order": "ORD-7731" }   # create the picks
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }                # give a pick to a unit (2+ picks = a batch)
POST /api/picks/picked  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }                # collected: the unit goes to its next item
```

Set `MODE=external` to switch the simulation off so that only your data is shown. All endpoints, the data files and the rules are in [`docs/REFERENCE.md`](docs/REFERENCE.md) and in the documentation.

## Deploy

```bash
docker build -t warehouse-map .
docker run -d -p 5173:5173 -e API_KEY=change-me -e MODE=external -e CORS_ORIGIN=https://app.example.com -v wm-data:/data warehouse-map
```

`docker-compose.yml` is included. Behind nginx with https, with an API key, and with the settings in `data/server.json` (voice, camera, saved state), see the documentation page **Install as an npm package** (steps 3c and 5).
Pushing a tag such as `v1.2.0` makes GitHub publish to npm after the tests pass ([`.github/workflows/publish.yml`](.github/workflows/publish.yml)).

## Security

The package was reviewed and tested with real attacks (path traversal, wrong keys, oversized and malformed bodies, hostile text in every live field). Built in: public folders only, API key for every write (constant-time compare), no listening on the network without a key, request and unit limits, a Content-Security-Policy and other headers, escaping of all text, no runtime dependencies (`npm audit`: 0), Docker image runs as a non-root user.
For real data set `API_KEY`, `PROTECT_READS=1`, `CORS_ORIGIN`, `HIDE_PHONES=1` and put the server behind https. Details: the documentation page **Server settings**, section *Security*. Report problems privately to the maintainers, see [`SECURITY.md`](SECURITY.md).

## Install from GitHub Packages

Publishing a **Release** (Releases, Draft a new release, Publish) runs two workflows: [`publish-github.yml`](.github/workflows/publish-github.yml) puts the npm package into GitHub Packages and [`docker-github.yml`](.github/workflows/docker-github.yml) puts the Docker image into the Container Registry. You do not need to create a token for this.

```bash
# the package (a GitHub token with read:packages is needed to install, even for a public package)
echo "@axivora-mind:registry=https://npm.pkg.github.com" >> .npmrc
echo "//npm.pkg.github.com/:_authToken=YOUR_TOKEN" >> .npmrc      # keep .npmrc out of git
npm install @axivora-mind/warehouse-map

# the Docker image
docker run -p 5173:5173 -e API_KEY=change-me ghcr.io/axivora-mind/warehouse-map:latest
```

For a package that anybody can install without a token, publish to npmjs.com as well (see the documentation, step 3b / 3c).

## Project layout

```
src/            the map library (warehouse-map.js, icons.js)
react/          React component and its types       types/   TypeScript types
scripts/        live-server.js (API + simulator), generate-data.js, validate.js, bundle.js, check-live.js
data/           warehouses.json, rules.json, fleet.json, server.json, rest rooms, items ...
viewer/         map page, admin console, browser self-test
designer/       the warehouse designer page
docs-src/       the documentation source (React)    docs/   the built documentation + images
examples/       plain HTML, Node.js, PHP, Python, C# and more
test/           node tests (npm test)
```

## Tests

```bash
npm run validate     # data checks: racks, aisles, gates, loose road ends
npm test             # 35 node tests (API, data, docs, packaging)
```

Open `/viewer/selftest.html` while the server runs for the 59 browser checks. `npm run check:live` watches a running server for traffic problems (racks entered, overlaps, deadlocks).

## Put it on the web

| What | Where | How |
|---|---|---|
| **Documentation + designer** (static, free) | GitHub Pages: `https://axivora-mind.github.io/Warehouse-Map-Provider/` | Settings, Pages, Source: **GitHub Actions**. [`pages.yml`](.github/workflows/pages.yml) publishes `docs/` and `designer/` on every push to `main`. (A private repository needs a paid GitHub plan for Pages.) |
| **The whole app** (live map, server, designer, docs) | [Render](https://render.com), free plan | New, **Blueprint**, pick this repository. [`render.yaml`](render.yaml) builds the `Dockerfile`, makes an `API_KEY` for you and checks `/api/health`. The free plan sleeps when idle (the first request after a pause is slow). |
| **Your own server** | any VPS | `docker compose up -d` behind nginx and https (see the documentation, step 5). |

The live map needs the server, so it cannot run on GitHub Pages alone. On the hosted app everybody can see the demo map; only writes need the key.

---

### සිංහලෙන් කෙටියෙන්

මෙය ඔබේ වෙබ් පිටුවකට හෝ React project එකකට එකතු කළ හැකි **සජීවී ගබඩා සිතියමකි**: racks, shelves, bins, පාරවල්, gates, සේවකයන්, forklifts සහ robots.
`npm start` ධාවනය කර http://127.0.0.1:5173/ විවෘත කරන්න. සම්පූර්ණ ලේඛනය (සිංහල සහ English) http://127.0.0.1:5173/docs/ හි. ඔබේම දත්ත යැවීමට `POST /api/live`; pick එකක් ඒකකයකට දීමට `POST /api/picks/assign`; එකතු කළා කියා කීමට `POST /api/picks/picked`.

---

**License:** [MIT](LICENSE). Package name: `@axivora-mind/warehouse-map`.
