# Warehouse Map Provider

**Documentation** (a React site, English and Sinhala complete, Tamil and Hindi partly): start the server and open http://127.0.0.1:5173/docs/ . **Designer**: http://127.0.0.1:5173/designer/ . To change the docs edit `docs-src/content-source.html` and run `npm run docs:build`.

An embeddable warehouse map (no dependencies). It draws the floor plan from JSON, shows live vehicles / workers / gates / picks, colours every bay by stock level and gives hover tooltips. Everything on the map can be switched on or off with variables.

```
npm run validate     # check the JSON data
npm run build        # validate + dist/warehouse-data.json
npm start            # http://127.0.0.1:5173/  (map)   /viewer/console.html (admin console)
```

## Route line, next pick, batches and drive mode
Click a forklift, robot or employee: a blue route line with numbered stops and a card with the next pick, the rest of the batch, distance and time; "Drive" follows it and turns the map so it always drives up. Options `routeLine` and `drive` take `true`, `false`, `'employee' | 'forklift' | 'robot'` or a list (`['forklift','robot']`); change them with `map.setNavigation({...})`. Picking in batches: `data/rules.json` -> `picking.batch`. See the documentation page "Route line, next pick, batches and drive mode".

## Google-style drive mode, backend picks and employee details
- **Drive mode** is now 3D (`driveTilt`, default 50 degrees, 0 = flat) with a dark direction card (arrow, distance, instruction), an arrival / time / distance card with a progress bar, a side card with the employee or the forklift driver (name, number, role, shift, mobile) and **spoken directions** (`voice`, `voiceLang`; the user can mute). Route line: 6 px with a 3 px border, green start point, numbered stops, red flag at the end. New show variables `driveCards`, `employeeCard`, `voiceButton`.
- **Your backend decides who picks:** `POST /api/picks/assign {id, entityId}` gives a pick to a unit you sent with `POST /api/live`; `POST /api/picks/picked {id, entityId, done?}` marks it collected and the unit moves on to the next item of its queue.
- **Employee mobile numbers:** optional `phone` (tooltip, cards, drive side card); set with `POST /api/identity {code, phone}` or in `POST /api/live` rows (also `name`, `role`, `shift`, `heading`).
- **Smooth lane change:** a unit no longer jumps to the other road when it turns back after a pick.
- **Any warehouse shape:** in the designer choose Custom outline or pass `/designer/?outline=0,0;60,0;60,22;40,22;40,40;0,40` or `designer.setOutline(points)`.

- **Views and cards:** `view: 'manager' | 'employee' | 'forklift' | 'robot'` with `unit`; pick card with a **Picked** button (`picked` / `pickresult` events, posts to `/api/picks/picked`); traffic-ahead / road-clear card; identity `badge` and forklift `operator` in your own rows; the bottom stats card is off by default (`show.driveStats`); real perspective 3D camera on a grey ground with haze (`driveCamera: 'oblique'` for the always-sharp 2D tilt); spoken directions with a woman or a man voice (`voiceGender`). 50 show variables.

- **Voice:** spoken directions work after the first tap (the card says so until then); woman or man voice (`voiceGender`), first settings from `ui` / `uiByWarehouse` in `data/server.json`.

- **Deploy:** `Dockerfile`, `docker-compose.yml`, and `.github/workflows/publish.yml` (push a `v*` tag and GitHub publishes to npm after the tests). See the documentation page "Install as an npm package", steps 3c and 5.

- **Order and batch numbers:** every pick has `orderNo`; a unit with 2+ picks has a batch number (`batch: { no, size, done }`, `BT-0007`), shown in the tooltip, click card, pick card, drive card and the `picked` package; pass `order` when you create picks and `batch` when you assign them. `show.batchNumbers` hides them. 51 show variables.

## Designer
`/designer/`: type the warehouse, bin, shelf, bay and rack sizes, add racks, aisles (routes) and gates, drag racks, see the plan with dimension lines, the real map preview and the rack side view, download the JSON.

## Server settings (security, saved data, real data)
`data/server.json` and environment variables: `MODE=external` (nothing simulated, only your data), `API_KEY` (POST needs `X-Api-Key`), `PROTECT_READS=1`, `RATE_LIMIT`, `CORS_ORIGIN`, `STATE_FILE` (stock and gates survive a restart), `EXTERNAL_TIMEOUT`. Extra endpoints: `GET /api/health`, `GET /api/report`, `POST /api/picks/update`. See the documentation, section "Server settings".

## Tests and examples
`npm test` runs 28 automatic tests (server API, security, external mode, saved state, package files); `viewer/selftest.html` runs 17 checks in a real browser, including a 1000-marker load test; CI is in `.github/workflows/ci.yml`. Runnable backends: `examples/python-fastapi` and `examples/csharp-minimal-api`.

## Install as an npm package (React)
```
npm install @axivora-mind/warehouse-map        # after you publish it, or: npm install github:you/warehouse-map#v1.1.0
npx warehouse-map-server 5173              # the live / demo server
```
```js
import { WarehouseView } from '@axivora-mind/warehouse-map/react';
<WarehouseView baseUrl="http://127.0.0.1:5173" warehouse="W1" theme="auto" onBayClick={b => console.log(b.code)} />
```
Exports: `.` (library + TypeScript types), `./react`, `./data/*`, `./schema/*`, bin `warehouse-map-server`. Rename the package in `package.json` first (see the documentation, "Install as an npm package").

## Use it in your page
```html
<div id="map" style="height:100vh"></div>
<script src="src/icons.js"></script>
<script src="src/warehouse-map.js"></script>
<script>
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',     // server that provides /api/*  ('' = same origin)
    warehouse: 'W1',
    show: { legend: false, pills: false, tipMovements: false }   // variables (below)
  }).then(map => {
    map.on('bayclick', b => console.log(b.code));
    map.setShow({ gates: true });          // change at run time
  });
</script>
```
With your own data instead of a server: `new WarehouseMap(el, { data: { warehouses, rackTypes, items } })`, then `map.update(snapshot)` and `map.setFill(fillByBay)`.

Page options (`/`): `?warehouse=W2`, `?hide=legend,pills`, `?show=gates`, `?color=type`, `?server=http://host:5173`.

## Show / hide variables
Every variable is `true` (show) or `false` (hide). Default: all `true`.

| Group | Variables |
|---|---|
| Header | `header`, `title`, `warehouseSelect`, `floor`, `pills`, `workersPill`, `vehiclesPill`, `alertsPill`, `liveBadge` |
| Controls | `legend`, `scaleBar`, `layerButtons`, `zoomButtons`, `themeButton` |
| Map | `zones`, `aisles`, `gates`, `gateBadges`, `rackLabels`, `stations`, `parking`, `restRooms`, `packStations`, `grid` |
| Live | `chargers`, `driverNames`, `vehicles`, `workers`, `loadLabels`, `alertBadges`, `picks` |
| Tooltip | `tooltip`, `tipCapacity`, `tipBinGrid`, `tipMovements`, `tipItems`, `tipGates`, `tipVehicles` |

Robots and chargers: robots (AGV) are drawn only when the live data contains vehicles with `type:"agv"`; chargers are drawn only while robots are present (set `chargers:false` to never show them). Robot fields: `battery` (0-100), `state`, `mode`, `model`, shown in the tooltip only if sent. In the sample server W2 has no robots, so it shows no robots and no charger; W1 and W3 do. Push robots yourself with `POST /api/live` (`{"warehouse":"W2","vehicles":[{"id":"AGV-9","type":"agv","x":10,"y":9.5,"battery":72,"state":"In fleet","mode":"Automatic","model":"MG-T12"}]}`).

Live markers: by default (`entities:'both'`) the map shows everything that arrives: forklifts, robots, employees and hand carts. With `entities:'auto'` (or `map.setEntityMode('auto')`) it shows forklifts/AGVs when vehicle data arrives and employees only when no vehicle data arrives. Rows without numeric `x`/`y` are ignored.

Other options: `colorMode` (`'stock'` or `'type'`), `stroke` (`{outline:1, lane:1, bay:1, grid:.5, hit:2}` in screen px), `font`, `loadFont`, `tooltip(info, html)` (custom renderer), `live:false` (no stream).

## Font
The stack is `'Google Sans', 'Google Sans Flex', 'Product Sans', Roboto, 'Segoe UI', Arial`. Google Sans itself is not published on Google Fonts, so it is used when installed on the device; otherwise the page loads **Google Sans Flex** from Google Fonts. Use `loadFont:false` to stop that request (for offline use), or `font:"'My Font', sans-serif"` to choose another font.

## Design
Colours follow the reference UI: blue-grey pallet racks, green bulk blocks, tan staging strips, thin grey aisles with green nodes, navy markers (idle ones grey), a purple Live badge and pink-red alerts. Rack designs are coloured by default; use the palette button (or `colorMode:'stock'`) to colour bays by stock level instead. Cards and buttons use a 4 px radius; pills, workers and badges are circular.

## Which side of the road: country and the 1 / 0 variable
Each warehouse has a `country` (`warehouses[].country`, sample: W1 and W2 Sri Lanka `LK`, W3 United Kingdom `GB`). `data/countries.json` says for each country whether traffic keeps **left (`leftHand` 1)** or **right (`leftHand` 0)**. With `leftHand` 1 the go road lies on the left of the direction of travel and the come road on the right; with `leftHand` 0 it is the other way round. Forklifts, robots and employees all follow it, and the map redraws the roads and the vehicles move to the other side when it changes.
**Note:** Sri Lanka **and the United Kingdom both drive on the left**, so both give `leftHand: 1`; the table is data, change it if your site follows other rules.
Request it: `GET /api/traffic`; `POST /api/traffic {"warehouse":"W3","country":"US"}`, or `{"warehouse":"W1","leftHand":0}`, or `{"side":"right"}` (omit `warehouse` or use `"all"` for every warehouse). The header shows "keep left / keep right".

## Tooltips on forklifts, robots and employees
Hover a marker: it shows the item (SKU and name), quantity, location and step (going to pick, picking now, carrying to the gate), or **Load: Empty** when it has no task. Robots add battery, state, mode and model. The label next to a marker is the quantity it is handling. External systems can send a `task` object for any vehicle or worker in `POST /api/live`. Tooltips have no shadow.

## Gates: colours and open / closed
Gates keep a white background; only the border, icon and text are coloured: IN gates soft green, OUT gates soft slate grey (both faded, never solid black). Every gate has `status`: `open` or `closed` (in `data/warehouses.json` -> `docks[].status`, and live in `/api/live` -> `gates[]`). A closed gate is drawn grey, dashed and struck through, its door opening in the wall is shut, it gets no inbound trucks and no deliveries. Every closed gate has a **reason** (`docks[].closedReason`, live `gates[].reason`); the tooltip shows "Closed because ...". Close or open one with `POST /api/gates/events` `{"gate":"W1-OUT-2","status":"closed","reason":"Dock leveller under repair"}` (or the console). If every outbound gate is closed, vehicles hold their item until one opens.

## Roads
Every aisle is two one-way roads, each drawn as a 1 px line: the **go** road is **dashed**, the **come** road is **solid** (0.6 m either side of the aisle line, so the two roads are only 1.2 m apart; which side vehicles keep to depends on the country, see below; the road is closed with a cap at gates and at the end of a parking spur). Forklifts, robots **and employees** all use these roads. Racks keep at least 2 m from every aisle, so nothing touches a rack.

## Rest room, picking and packing
- **Rest room** (`warehouses[].restRooms[]`): every warehouse has one room, close to the outbound gates, with a short road to its door and seats inside (W1 28 seats, W2 12, W3 24). Employees who have no work **wait in the rest room - they do not wander around the warehouse**. A cart stand stands next to the room.
- **A request comes in:** an idle employee leaves the rest room, takes a cart from the stand that makes the shortest trip (employee -> stand -> bay), picks the order, and takes it to a **packing station** (`packStations[]`, tables near the outbound gates). Forklifts and robots pick too and also hand their orders over at the station.
- **Packing:** at the station the picker hands over and is free again; another idle employee from the rest room walks to the station, **packs** it (`packMs`), takes the parcel to the nearest **open** outbound gate and drops it. Then everybody goes back (carts to their stand, employees to the rest room).
- Order status: `pending` -> `assigned` -> `picking` -> `delivering` (to the station) -> `packing` -> `dispatching` -> `done`. Settings: `data/rules.json` -> `picking.packing` (`use`, `dropMs`, `packMs`).
- The map shows the rest room with its seats, the packing tables, and the employees resting (tooltip: "resting - waiting for work"). Variables: `restRooms`, `packStations`.
- **Driver names:** a forklift shows the name of the employee who rides it under the marker (when you are zoomed in; always in the tooltip). Variable: `driverNames`.
- `npm run validate` also checks that **all roads form one connected network** (otherwise some employees could not reach the rest room or the packing station).


## Go and come roads, carts, robots, rest room details (latest rules)
- **Go (dashed) leads away from the rest room, come (solid) leads back to it.** The generator turns every aisle that way (`lanes[].points`: first point nearer to the rest room door). Going out to pick uses mostly the dashed road, coming back the solid one. While a forklift, robot or employee is **picking** it always stands on the **go (dashed)** road of that aisle. (One fixed direction per aisle cannot make every single trip match: a forklift that starts far from the rest room can still drive some of its way to the bay on the solid road.)
- **Carts:** every cart stand has numbered slots. An employee takes the cart from the stand that makes the shortest trip (employee -> stand -> bay), and after the order **drops it into the nearest FREE slot of any stand** (the slot is reserved while he walks, so two carts never get the same slot). The cart stays there until someone needs one; employees always know where the carts are, so nobody walks to a stand that has none. Tooltip step: "Taking the cart to W1-CS4".
- **Robots** take the light orders first (`rules.json` -> `picking.robots.maxQty`, default 3 items); heavier ones go to forklifts. A robot below `robotMinBattery` or on a charger waits.
- **Packing stations** have their own short road from an aisle (field `spur`, `node`), like the rest room. Employees stand at the end of that road to pack; forklifts and robots hand over on the aisle at the start of the road, so they never block the short road.
- **Rest room details** are in `warehouses[].restRooms[]`, in the separate file `data/rest-rooms.json`, in `dist/warehouse-data.json` (`restRooms`), at `GET /api/restrooms?warehouse=W1`, in the map tooltip (hover the room) and in the admin console. Fields: `location` (e.g. "east part of the warehouse"), `position` / `bounds` (m from the top-left corner), `sizeM` {w,h}, `areaM2`, `door` + `doorSide`, `road`, `seatSpots`, `capacityEmployees` (4 per seat spot) and the packing stations next to it.


## Map controls (UI)
- **Header pills** (employees, forklifts + robots, alerts) are drop-down lists: click one to see the people / vehicles / alerts with code, name and status; click a row to fly to it. They refresh live while open. Grey and black like the other buttons; only Live is red.
- **Warehouse selector** is a custom menu (name, floor, size, code, tick on the current one; arrow keys, Enter and Escape work).
- **Legend**: collapsible card with a Rack design / Stock level switch and sections Gates, Roads, Places, Live.
- **Bottom left**: scale bar and the layer buttons (roads, colour mode, picks) with hover labels; **bottom right**: zoom in/out and fit. No box shadows anywhere; 1px borders, 4px radius.


## Forklift drivers come from the rest room
- All employees wait in the rest room. A forklift has **no permanent driver**: it stays parked in its slot.
- When an order needs a forklift, the free employee with the shortest walk leaves the rest room, **walks to the forklift's parking slot**, gets on (he is then drawn as the forklift and his name shows under it) and drives to the item.
- After the work the forklift goes back to a free parking slot; the driver **gets off and walks back to the rest room** (or takes the next order if one is waiting). Parked forklifts show "Driver: none". While the employee walks to the forklift his tooltip says "Going to take forklift FL-05".
- If nobody is free in the rest room, the forklift does not take work. `rules.json` -> `picking.robots.maxQty` is 3, so robots take the smallest orders and forklifts still get work.


## Light and dark mode
- `WarehouseMap.mount(el, { theme: 'dark' })` - `'light'` (default), `'dark'` or `'auto'` (follows the system setting).
- At run time: `map.setTheme('dark')`, `map.getTheme()`, event `map.on('theme', t => ...)`. The viewer takes `?theme=dark`; the admin console has a Theme selector.
- The moon / sun button (bottom right) switches the mode; the last choice is remembered in the browser (`localStorage` key `wm-theme`). Turn the remembering off with `rememberTheme: false`, hide the button with the show variable `themeButton`.
- Header pills (employees, forklifts and robots, alerts) are neutral like the other buttons: grey border, dark icon and number. **Live** is not a button: a second line under the pills with a red dot and the word Live (grey "Offline" when there is no connection).

## Hand carts (not vehicles)
Each warehouse has **cart stands**: small stores beside racks where hand carts stand one after the other (`warehouses[].cartStands[]`, sample: W1 6 stands / 24 carts, W2 2 / 8, W3 3 / 12). An employee leaves the rest room, takes the free cart that makes the shortest trip, pushes it along the roads to the bay, collects the item, takes it to the nearest open outbound gate and walks the cart back. With a cart an employee can take picks up to 12 units (without one, 5). A cart is drawn as a small outlined box with a cart icon, never as a vehicle; its tooltip shows who pushes it and the load. Variables: `cartStands`, `carts`. Live data: `GET /api/live` -> `carts[]`, employees have `cart`.

## Identities and managing the counts at run time
Every employee, forklift, robot and cart has a **code** made by the server and a **name** (numbers count up per warehouse and are never reused):

| Who | Code | Name | Tooltip shows |
|---|---|---|---|
| Employee | `EMP-001` ... | person name (from `data/identities.json`) | name, employee no., role, shift, cart, current task |
| Forklift | `FL-01` ... | Forklift 01 | forklift no., code, model, current task |
| Robot | `RB-01` ... | Robot 01 | robot no., code, model, battery, state, task |
| Cart | `CT-01` ... | Cart 01 | cart no., stand, who pushes it, load |

Put your own names in `data/identities.json` -> `overrides` (`{"EMP-003":{"name":"Ayesha Khan"}}`) or rename live: `POST /api/identity {"code":"EMP-003","name":"Ayesha Khan"}`.

**Counts are a request, not code.** `GET /api/fleet?warehouse=W1` returns the counts, the capacity and every entity with its code and name. `POST /api/fleet {"warehouse":"W1","employees":45,"forklifts":20,"robots":6,"carts":16}` changes any of them while the server runs: new ones appear (forklifts and robots in a free parking slot, employees on the roads, carts in their stands); when the number goes down, idle ones leave first and busy ones leave when they finish. Forklifts and robots cannot exceed the parking slots, carts cannot exceed the cart stand slots (the answer is HTTP 409 with the reason); employees are limited to 500. The console has the same controls (Fleet box) and a rename field.

## Fleet and orders (data, not code)
`data/fleet.json` sets the number of forklifts, robots and employees per warehouse (sample: W1 24 / 6 / 50, W2 6 / 0 / 14, W3 9 / 6 / 24). Forklifts and robots start parked, so `npm run validate` checks that they fit the parking slots of their kind; employees are unlimited; `maxOpenOrders` limits the orders open at once per warehouse (W1 14, W2 4, W3 5), because a small road network jams if it is flooded. The order (pick) rate is `data/rules.json` -> `picking.autoPicks` (`everyMs`, `pickersPerOpenPick`, `maxPending`) and `picking.workers.share` (the part of the orders that are small shelf picks for employees). Orders you send with `POST /api/picks` are added to the same queue. Roads end in a rounded U-turn.

## Parking
Each warehouse has forklift parking and (where robots exist) robot parking: a spur road (also go + come) leaves an aisle and slots (4 px corners, even padding) sit on both sides. Rules (`data/rules.json` -> `parking`): every forklift and robot **starts inside a slot** of its own kind; it leaves only when the spur point in front of its slot is free, drives out on the right-hand road of the spur and merges into the aisle through a curved junction; when idle it comes back in on the right-hand road and pulls into a free slot. Where two roads meet, the go and come lines are cut back and joined with curved corners (no arrows are drawn). Data: `warehouses[].parking[]` (`slots[]`, `area`, `spur`). Show/hide with the `parking` variable.

## Picking and traffic rules (data/rules.json, GET /api/rules)
- **Assign:** oldest pick first, when its bay is free (one vehicle per bay) AND (an idle forklift exists OR, if none, an idle robot with battery >= 30%). The picker with the shortest route along the aisles wins. Vehicles with an alert are skipped.
- **Pick point:** only bays that face an aisle (within `reachableWithinM`, 3.2 m) are picked automatically, and the picker stops at the aisle point nearest that bay (never on a parking spur) and stands on the bay side of the road. Small shelf picks (qty <= 5) go to an employee on foot first.
- **Collect:** drive along the aisles to that aisle point, pick for 3 s (stock drops), drive to the nearest **open** outbound gate, drop for 2 s (gate counters go up), then go back to a parking slot.
- **Traffic:** right-hand lanes (opposite directions pass), keep 4.5 m behind the vehicle in front, one vehicle at a time inside a junction with a first-come-first-served queue, deadlock breaker after 9 s.
- **Test it:** with the server running, `npm run check:live -- W1 80` polls the live data and checks: vehicles stay on aisles, never inside or touching a rack, parked vehicles are in their slots, picks happen at the right place, no overlaps, closed gates get no traffic.

## Stock level colours (bays, shelves and bins)
Full (75%+ of capacity) strong blue, Half (35-75%) light blue-grey, Low (under 35%) amber, 1-2 items pink-red hatch, Empty white with a dashed outline. The unfilled part of a bay is shown by the dashed outline. The tooltip colours every bin, and each shelf (S1-S4) gets its own colour from its two bins. The tooltip uses the same colours in every mode.

## Data files (data/)
`meta.json` (units, coordinate system, capacities), `rack-types.json`, `items.json`, `warehouses.json` (size, outline, zones, aisles, gates, racks, bays), `locations.json` (bin stock, capacity, sold, returned, adjusted), `stock-summary.json`. Hierarchy: warehouse > rack > bay > shelf > bin. Location code: `W1-R03-BY012-S2-BN1`. Each warehouse has 3 or 5 inbound and 3 or 5 outbound gates. All sample data is produced by one script: `node scripts/generate-data.js` (edit the layout spec at the top, run it, then `npm run validate`). It lays out the aisles and gates, packs racks into every region between aisles, and creates shelves, bins, 40 items and stock for each bay.

## API (scripts/live-server.js)
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/layout` | warehouses, rack types, items |
| GET | `/api/live?warehouse=W1` | snapshot: vehicles, workers, alerts, picks, gates |
| GET | `/api/stream?warehouse=W1` | the same as a 1-second SSE stream |
| GET | `/api/fill?warehouse=W1` | stock level per bay (colours, tooltip) |
| GET | `/api/bay/W1-R01-BY001` | bins of one bay |
| GET | `/api/search?q=tea&warehouse=W1`, `/api/stock/ITM-004` | find items |
| GET | `/api/gates?warehouse=W1` | gate counters and totals |
| POST | `/api/picks` | `{"sku":"ITM-004","qty":15,"warehouse":"W1"}` |
| POST | `/api/movements` | `{"code":"W1-R01-BY001-S1-BN1","type":"return","qty":3}` (return, adjust, sale, receive) |
| POST | `/api/gates/events` | `{"gate":"W1-IN-1","trucks":1,"pallets":12,"queue":2,"status":"busy"}` |
| POST | `/api/live` | external telemetry: `{"warehouse":"W2","vehicles":[{"id":"X1","x":10,"y":10,"type":"agv","label":77,"alert":true}],"remove":["X1"]}` |

Aisles are checked by `npm run validate`: none within 1 m of a rack, every gate touches an aisle, no loose ends (`scripts/generate-data.js` lays them out).

Schemas: `schema/`. `HOST=0.0.0.0 npm start` allows other machines. Vehicles, workers, stock quantities and gate counters are simulated sample data until you push your own.

## Icons
[Hugeicons](https://hugeicons.com) free set (`@hugeicons/core-free-icons`, MIT, see `src/ICONS-LICENSE.md`), bundled in `src/icons.js`.
