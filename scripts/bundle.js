// Merges data/*.json into one file: dist/warehouse-data.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = f => JSON.parse(fs.readFileSync(path.join(root, 'data', f), 'utf8'));
const out = {
  meta: rd('meta.json'), rackTypes: rd('rack-types.json'), items: rd('items.json'),
  warehouses: rd('warehouses.json'), locations: rd('locations.json'), stockSummary: rd('stock-summary.json'), restRooms: rd('rest-rooms.json'), rules: rd('rules.json'), fleet: rd('fleet.json'), identities: rd('identities.json'), countries: rd('countries.json')
};
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'warehouse-data.json'), JSON.stringify(out));
console.log('dist/warehouse-data.json written');
