# Changelog

## 1.1.0

First public release.

### Map
- Embeddable live warehouse map, plain JavaScript, no dependencies: racks, bays, shelves (4) and bins (2), aisles, gates, parking, rest rooms, packing stations.
- 3 sample warehouses with different sizes, outlines (rectangle, notched, L-shape) and rack designs; any outline can be passed in.
- Light and dark mode, 51 show / hide variables, stroke control, custom tooltips, colour by stock level.

### Live data and traffic
- Node.js server with simulator, REST API and Server-Sent Events; send your own data with `POST /api/live` (`MODE=external`).
- Go and come roads (keep left or right by country), junction queues, parking, forklift drivers who walk from the rest room, robots, hand carts.
- Orders, batches of nearby picks, order numbers and batch numbers; backend-driven picking (`/api/picks/assign`, `/api/picks/picked`).

### Navigation
- Click a unit for its route line; Drive mode with a 3D camera, direction card, traffic warning (Slow down / Road clear), spoken directions (woman or man voice).
- Screens for the manager, employee, forklift driver and robot; pick card with a Picked button.

### Tools and docs
- Warehouse designer page (any outline, rack and bin sizes, routes, gates, JSON export).
- React documentation site in English and Sinhala (Tamil and Hindi partly), React component and TypeScript types.

### Security
- Public-folder-only file serving (no path traversal), security headers and CSP, API key for writes, request and unit limits, escaped and numeric live data, optional `HIDE_PHONES`, non-root Docker image, 0 runtime dependencies.

### Icons
- Browser tab icon on the documentation, designer, map and console: `src/favicon.svg`, plus real `favicon.ico` (16/32/48), PNG and `apple-touch-icon.png` made by `node scripts/make-icons.js`; web manifest for the documentation; `/favicon.ico` served.

### Hosting
- Dockerfile, docker-compose and a Render blueprint. No GitHub Actions workflows (nothing is built on GitHub).
