/*!
 * warehouse-map - an embeddable warehouse map provider (no dependencies).
 *
 * One call (fetches layout, streams live data, loads stock colours):
 *   WarehouseMap.mount(el, { baseUrl: 'http://host:5173', warehouse: 'W1',
 *                            show: { legend: false, pills: false, tipMovements: false } })
 *     .then(map => { ... });
 *
 * Or with your own data:
 *   const map = new WarehouseMap(el, { data: { warehouses, rackTypes, items }, show: {...} });
 *   map.update(liveSnapshot);  map.setFill(fillByBay);
 *
 * Options: warehouse, entities ('both' default | 'auto' = forklifts first, employees only if no vehicle data), show{...}, colorMode ('stock'|'type'), stroke{...}, font, loadFont, tooltip(info, html), live (false = no stream)
 * Methods: update, setFill, setShow, setStroke, setColorMode, setWarehouse, highlight, focus, fit, on, connect, disconnect, destroy
 * Events:  bayclick, warehouse
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WarehouseMap = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var pad = function (n, l) { return String(n).padStart(l || 3, '0'); };

  /* stock levels (bin or bay): empty / 1-2 items / low / half / full */
  var HATCH = 'repeating-linear-gradient(45deg,#d6456b 0 1.5px,#fff 1.5px 4px)';
  var LEVELS = {   // palette taken from the reference UI; used for bays, shelves and bins
    full:     { c: '#5f83b8', svg: '#5f83b8',       chip: '#5f83b8', n: 'Full',      d: '75%+ of capacity' },
    half:     { c: '#a9bad4', svg: '#a9bad4',       chip: '#7f97bb', n: 'Half',      d: '35-75%' },
    low:      { c: '#f0c36b', svg: '#f0c36b',       chip: '#d99a1f', n: 'Low',       d: 'under 35%' },
    critical: { c: HATCH,     svg: 'url(#wm-hatch)', chip: '#d6456b', n: '1-2 items', d: 'almost empty' },
    empty:    { c: '#ffffff', svg: '#ffffff',       chip: '#9aa3ad', n: 'Empty',     d: 'no stock' }
  };
  function level(q, cap) { if (!q) return 'empty'; if (q <= 2) return 'critical'; var r = q / cap; return r >= .75 ? 'full' : r >= .35 ? 'half' : 'low'; }
  /* every key is a variable: true = show, false = hide (see README) */
  /* ready-made views: 'manager' = everything; 'employee' / 'forklift' / 'robot' = the screen of ONE unit (pass unit: id or employee code): follows it, drive mode on, pick card on, no header or legend */
  var HIDE_UI = { header: false, legend: false, layerButtons: false, zoomButtons: false, scaleBar: false, themeButton: false };
  var VIEWS = { manager: {}, employee: { kind: 'employee', show: HIDE_UI }, forklift: { kind: 'forklift', show: HIDE_UI }, robot: { kind: 'robot', show: HIDE_UI } };
  var DEF_SHOW = {
    header: true, title: true, warehouseSelect: true, floor: true, pills: true, workersPill: true, vehiclesPill: true, alertsPill: true, liveBadge: true,
    legend: true, scaleBar: true, layerButtons: true, zoomButtons: true, themeButton: true,
    zones: true, aisles: true, gates: true, gateBadges: true, rackLabels: true, stations: true, chargers: true, parking: true, cartStands: true, carts: true, restRooms: true, packStations: true, driverNames: true, grid: true, routeLine: true, navCard: true, driveCards: true, driveStats: false, pickCard: true, trafficWarning: true, badges: true, batchNumbers: true, employeeCard: true, voiceButton: true,
    vehicles: true, workers: true, loadLabels: true, alertBadges: true, picks: true,
    tooltip: true, tipCapacity: true, tipBinGrid: true, tipMovements: true, tipItems: true, tipGates: true, tipVehicles: true, tipNextPick: true
  };
  var DEF_FONT = "'Google Sans','Google Sans Flex','Product Sans',Roboto,'Segoe UI',Arial,sans-serif";
  var DEF_STROKE = { outline: 1, lane: 1, bay: 1, grid: .5, hit: 2 };   // screen px: border and routes are 1px

  var CSS = [
    '.wm{position:relative;display:flex;flex-direction:column;height:100%;font-family:var(--wm-font);color:var(--fg);background:var(--bg);color-scheme:light;--bg:#fff;--card:#fff;--fg:#1f2a3c;--muted:#7a8594;--muted2:#5b636e;--hover:#f1f3f6;--line:#d9dde3;--line2:#eef0f3;--navy:#2b3a52;--ink:#2b3a52;--c-w:#2f6bd6;--b-w:#eef4ff;--h-w:#dfeaff;--c-v:#1a8f7a;--b-v:#ebf7f4;--h-v:#d6f0ea;--c-al:#c76a00;--b-al:#fff6e8;--h-al:#fde8c8;--c-live:#d92d3a;--b-live:#fdeced}',
    '.wm.dark{color-scheme:dark;--bg:#12161c;--card:#1d232c;--fg:#e6ebf2;--muted:#93a0b2;--muted2:#aab5c5;--hover:#262e39;--line:#343d4a;--line2:#2a323d;--navy:#3b4d6e;--ink:#c9d3e3;--c-w:#7aa7ff;--b-w:#17233a;--h-w:#1d2e4d;--c-v:#4fd1b5;--b-v:#10302a;--h-v:#16403a;--c-al:#f5b25c;--b-al:#3a2a10;--h-al:#4a3414;--c-live:#ff6b72;--b-live:#3a1518}',
    '.wm.dark .wm-svg{filter:invert(.9) hue-rotate(180deg)}',
    '.wm.no-themebutton .wm-themeg{display:none}',
    '.wm-head{position:absolute;top:12px;left:12px;right:12px;z-index:4;display:flex;align-items:flex-start;gap:8px;pointer-events:none}',
    '.wm-head>*{pointer-events:auto}',
    '.wm-card{display:flex;align-items:center;gap:10px;padding:2px 0 0 4px;min-height:34px}',
    '.wm-title{font-size:22px;font-weight:400;white-space:nowrap;letter-spacing:-.2px}',
    '.wm-dd{position:relative}',
    '.wm-ddb{display:flex;align-items:center;gap:8px;height:30px;padding:0 8px 0 10px;border:1px solid var(--line);background:var(--card);border-radius:4px;font:inherit;font-size:13px;color:var(--fg);cursor:pointer;max-width:230px}',
    '.wm-ddb:hover,.wm-dd.open>.wm-ddb{border-color:var(--ink)}.wm-ddb:focus-visible,.wm-pill:focus-visible,.wm-btn:focus-visible,.wm-opt:focus-visible{outline:2px solid #4a86e8;outline-offset:1px}',
    '.wm-ddb .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.wm-chev{display:flex;color:var(--muted);transition:transform .15s}.wm-dd.open>.wm-ddb .wm-chev,.wm-dd.open>.wm-pill .wm-chev{transform:rotate(180deg)}',
    '.wm-menu{position:absolute;top:34px;left:0;width:272px;background:var(--card);border:1px solid var(--line);border-radius:4px;padding:4px;display:none;z-index:6}',
    '.wm-dd.open>.wm-menu{display:block}',
    '.wm-opt{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:4px;cursor:pointer;font-size:13px;outline:0}',
    '.wm-opt:hover,.wm-opt.hl{background:var(--hover)}',
    '.wm-opt .ck{width:16px;height:16px;display:flex;color:var(--ink);flex:none}.wm-opt .n{flex:1;min-width:0}.wm-opt .n b{display:block;font-weight:500}.wm-opt.sel .n b{font-weight:600}.wm-opt .n small{color:var(--muted);font-size:11px}',
    '.wm-opt .code{font-size:11px;color:var(--muted2);border:1px solid var(--line);border-radius:4px;padding:0 5px}',
    '.wm-chip{display:flex;align-items:center;gap:6px;background:var(--hover);border-radius:4px;padding:6px 10px;font-size:13px;color:var(--fg);white-space:nowrap}',
    '.wm.no-header .wm-head,.wm.no-title .wm-title,.wm.no-warehouseselect .wm-sel,.wm.no-floor .wm-chip,.wm.no-pills .wm-dd.p,.wm.no-workerspill .wm-dd.w,.wm.no-vehiclespill .wm-dd.v,.wm.no-alertspill .wm-dd.al,.wm.no-livebadge .wm-live{display:none}',
    '.wm.no-title.no-warehouseselect.no-floor .wm-card{display:none}',
    '.wm.no-legend .wm-legend,.wm.no-scalebar .wm-scale,.wm.no-layerbuttons .wm-layers,.wm.no-zoombuttons .wm-tools{display:none}',
    '.wm.no-zones .wm-zone,.wm.no-zones .wm-staging,.wm.no-aisles .wm-lanes,.wm.no-gates .wm-gate,.wm.no-gatebadges .wm-gbadge,.wm.no-racklabels .wm-rlabel,.wm.no-stations .wm-station,.wm.no-chargers .wm-charger,.wm.no-parking .wm-parking,.wm.no-cartstands .wm-cstands,.wm.no-restrooms .wm-rest,.wm.no-packstations .wm-packst,.wm.no-drivernames .wm-dname,.wm.no-carts .wm-cart,.wm.no-grid .wm-grid{display:none}',
    '.wm.no-vehicles .wm-ent[data-k="v"],.wm.no-workers .wm-ent[data-k="w"],.wm.no-loadlabels .wm-lab,.wm.no-alertbadges .wm-abadge,.wm.no-picks .wm-picks{display:none}',
    '.wm-pills{margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:5px}',
    '.wm-prow{display:flex;gap:8px;align-items:flex-start}',
    '.wm-pill{display:flex;align-items:center;gap:7px;border:1px solid var(--line);border-radius:999px;padding:0 9px 0 11px;height:32px;font:inherit;font-size:13px;cursor:pointer;color:var(--ink);background:var(--card)}',
    '.wm-pill b{font-weight:600;color:var(--fg)}',
    '.wm-pill:hover,.wm-dd.open>.wm-pill{background:var(--hover);border-color:var(--ink)}',
    '.wm-live{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--c-live);padding-right:6px}',
    '.wm-live::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--c-live);animation:wmLive 1.4s ease-in-out infinite}@keyframes wmLive{50%{opacity:.3}}',
    '.wm-live.off{color:var(--muted)}.wm-live.off::before{background:var(--muted);animation:none}',
    '.wm-panel{position:absolute;top:36px;right:0;width:330px;max-height:390px;display:none;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:4px;z-index:6;overflow:hidden}',
    '.wm-dd.open>.wm-panel{display:flex}',
    '.wm-ph{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 6px;font-size:13px}.wm-ph b{font-weight:600}.wm-ph span{color:var(--muted);font-size:11px}',
    '.wm-pc{display:flex;gap:6px;padding:0 12px 9px;flex-wrap:wrap}.wm-pc span{border:1px solid var(--line);border-radius:999px;padding:1px 8px;font-size:11px;color:var(--muted2)}',
    '.wm-pl{overflow:auto;border-top:1px solid var(--line)}',
    '.wm-row{display:flex;align-items:center;gap:8px;padding:7px 12px;font-size:12px;cursor:pointer;border-bottom:1px solid var(--line2)}.wm-row:last-child{border-bottom:0}.wm-row:hover{background:var(--hover)}',
    '.wm-row i{width:8px;height:8px;border-radius:50%;flex:none}.wm-row .c{font-weight:600;width:58px;flex:none}.wm-row .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wm-row .st{color:var(--muted);white-space:nowrap}',
    '.wm-empty{padding:14px 12px;color:var(--muted);font-size:12px}',
    '.wm-stage{position:relative;flex:1;min-height:0;overflow:hidden;background:var(--bg)}',
    '.wm-svg{width:100%;height:100%;display:block;cursor:grab;touch-action:none;user-select:none}',
    '.wm-ns{vector-effect:non-scaling-stroke}',
    '.wm-outline{fill:#fff;stroke:#cfd3d9;stroke-width:var(--wm-outline,1px)}',
    '.wm-mk{fill:#fff;stroke:var(--navy);stroke-width:1px}.wm-mk.dark{fill:var(--navy)}.wm-mk.idle{fill:#aab1b9;stroke:#aab1b9}',
    '.wm-gate{cursor:default}',
    '.wm-lane{fill:none;stroke:#9aa1a9;stroke-width:var(--wm-lane,1px);stroke-linecap:round;stroke-linejoin:round}',
    '.wm-lane.go{stroke-dasharray:4 3}.wm-lane.spur{stroke-dasharray:2 3}',
    '.wm-restroom{fill:#f4f9f6;stroke:#9fbfae;stroke-width:1px;stroke-dasharray:3 2}.wm-seat{fill:#fff;stroke:#c3d6cb;stroke-width:1px}.wm-seat.occ{fill:#e3efe8}',
    '.wm-pack{fill:#fff;stroke:#5b636e;stroke-width:1px}',
    '.wm-csarea{fill:#fafbfc;stroke:#b8c0cc;stroke-width:1px;stroke-dasharray:2 2}.wm-csslot{fill:none;stroke:#d4d9e0;stroke-width:1px}',
    '.wm-cartbox{fill:#fff;stroke:#5b636e;stroke-width:1px}',
    '.wm-pkarea{fill:#f7f8fa;stroke:#c5ccd6;stroke-width:1px;stroke-dasharray:3 2}.wm-slot{fill:#fff;stroke:#b8c0cc;stroke-width:1px}.wm-slot.occ{fill:#e8ebf0}',
    '.wm-gate.closed .wm-gbox{fill:#f1f2f4!important;stroke:#9aa3ad!important;stroke-dasharray:3 2}.wm-gate.closed .wm-opening,.wm-gate.closed .wm-tick{display:none}.wm-gslash{display:none}.wm-gate.closed .wm-gslash{display:inline}',
    '.wm-zone.z{fill:#f4f6f9;stroke:#c5ccd6;stroke-width:1px;stroke-dasharray:4 3}',
    '.wm-back{stroke-width:var(--wm-bay,1px)}',
    '.wm-grid{fill:none;stroke:#fff;stroke-width:var(--wm-grid,.5px);pointer-events:none;opacity:.9}',
    '.wm-bay{fill:transparent;stroke:transparent;stroke-width:var(--wm-hit,2px);cursor:pointer}',
    '.wm-bay:hover{stroke:#2b3a52}',
    '.wm-bay.hit{fill:#ffd60055;stroke:#f2a900}',
    '.wm-ent{transition:transform 1s linear}',
    '.wm-lab{paint-order:stroke;stroke:#fff;stroke-width:.4;stroke-linejoin:round}.wm-elab{stroke-width:3px}',
    '.wm-pick{fill:#f08c2e22;stroke:#f08c2e;stroke-width:1.5px}',
    '.wm-pick.picking{animation:wmPulse .8s ease-in-out infinite}',
    '.wm-pick.done{fill:none;stroke:#2e9d55;stroke-dasharray:3 2}',
    '@keyframes wmPulse{50%{fill:#f08c2e66}}',
    '.wm-bl{position:absolute;left:12px;bottom:12px;display:flex;align-items:flex-end;gap:8px}',
    '.wm-scale{background:var(--card);border:1px solid var(--line);border-radius:4px;font-size:11px;padding:5px 8px 4px;color:var(--ink);line-height:1.2}',
    '.wm-scale div{border:1px solid var(--ink);border-top:0;height:5px;margin:2px 0 4px;box-sizing:border-box}.wm-scale div:last-child{margin-bottom:0}',
    '.wm-tools{position:absolute;right:12px;bottom:12px;display:flex;align-items:flex-end;gap:8px}',
    '.wm-grp{display:flex;border:1px solid var(--line);border-radius:4px;background:var(--card)}',
    '.wm-btn{width:34px;height:32px;border:0;background:var(--card);color:var(--fg);padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;position:relative;border-radius:0}',
    '.wm-grp .wm-btn:first-child{border-radius:3px 0 0 3px}.wm-grp .wm-btn:last-child{border-radius:0 3px 3px 0}.wm-grp .wm-btn:only-child{border-radius:3px}.wm-grp .wm-btn+.wm-btn{border-left:1px solid var(--line)}',
    '.wm-btn:hover{background:var(--hover)}',
    '.wm-layers .wm-btn{color:var(--ink)}.wm-layers .wm-btn.on{background:#4a86e8;color:#fff}.wm-layers .wm-btn.on:hover{background:#3c78da}',
    '.wm-btn[data-tip]:hover::after{content:attr(data-tip);position:absolute;bottom:38px;left:0;white-space:nowrap;background:#2b3a52;color:#fff;font-size:11px;padding:3px 7px;border-radius:4px;z-index:7;pointer-events:none}',
    '.wm-tools .wm-btn[data-tip]:hover::after{left:auto;right:0}',
    '.wm-legend{position:absolute;left:12px;top:60px;width:244px;background:var(--card);border:1px solid var(--line);border-radius:4px;font-size:12px;color:var(--fg);max-height:calc(100% - 130px);overflow:auto}',
    '.wm.no-header .wm-legend{top:12px}',
    '.wm-lg-h{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;cursor:pointer;user-select:none}.wm-lg-h b{font-size:13px;font-weight:600}',
    '.wm-legend.min .wm-chev{transform:rotate(-90deg)}.wm-legend.min .wm-lg-b{display:none}',
    '.wm-seg{display:flex;border:1px solid var(--line);border-radius:4px;overflow:hidden;margin:0 10px 8px}.wm-seg button{flex:1;border:0;background:var(--card);font:inherit;font-size:11px;height:24px;cursor:pointer;color:var(--muted2)}.wm-seg button+button{border-left:1px solid var(--line)}.wm-seg button.on{background:var(--navy);color:#fff}',
    '.wm-lg-s{padding:7px 10px 8px;border-top:1px solid var(--line2)}.wm-lg-s h6{margin:0 0 5px;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:600}',
    '.wm-lg-g{display:grid;grid-template-columns:1fr 1fr;gap:4px 8px}.wm-lg-g.one{grid-template-columns:1fr}',
    '.wm-lg-g div{display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0}.wm-lg-g small{color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis}',
    '.wm-sw{width:14px;height:10px;border-radius:2px;border:1px solid #0000002e;flex:none;box-sizing:border-box}.wm-sw.dash{border:1px dashed #8c96a3;background:var(--card)}',
    '.wm-sw.ln{height:0;width:16px;border:0;border-top:1px solid #9aa1a9;border-radius:0}.wm-sw.ln.d{border-top-style:dashed}',
    '.wm-svg.drive{position:absolute;left:50%;top:50%;transform:translateY(var(--wm-shift,0px)) scaleY(var(--wm-cos,1)) rotate(calc(-1 * var(--wm-rot,0deg)));transform-origin:50% 50%;cursor:default;background:#e6e9ee}',
    '.wm.drive.persp .wm-svg.drive{transform:translateY(var(--wm-shift,0px)) perspective(2200px) rotateX(var(--wm-tilt,0deg)) rotate(calc(-1 * var(--wm-rot,0deg)));backface-visibility:hidden;z-index:0}.wm-stage{isolation:isolate}',
    '.wm.drive .wm-head,.wm.drive .wm-legend,.wm.drive .wm-layers,.wm.drive .wm-tools{display:none}',
    '.wm-haze{position:absolute;left:0;right:0;top:0;height:min(56px,16%);background:linear-gradient(#e6e9ee,rgba(230,233,238,0));pointer-events:none;z-index:2;display:none}.wm.drive.tilt .wm-haze{display:block}.wm.dark .wm-haze{background:linear-gradient(#292c30,rgba(41,44,48,0))}.wm.drive .wm-stage{background:#e6e9ee}.wm.dark.drive .wm-stage{background:#292c30}.wm-dtop,.wm-dtraf,.wm-dbtns,.wm-demp{will-change:transform}',
    '.wm.drive .wm-up,.wm.drive .wm-rlabel,.wm.drive .wm-gate text{transform-box:fill-box;transform-origin:center;transform:rotate(var(--wm-rot,0deg)) scale(1,var(--wm-sy,1))}',
    '.wm-route-c{fill:none;stroke:#fff;stroke-width:12px;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
    '.wm-route{fill:none;stroke:#4285f4;stroke-width:6px;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}',
    '.wm-ent.sel .wm-mk{stroke:#4285f4;stroke-width:3px}',
    '.wm.no-routeline .wm-routeg{display:none}.wm.no-navcard .wm-nav{display:none!important}',
    '.wm.drive .wm-nav{display:none!important}',
    /* drive cards: top = next manoeuvre, bottom = arrival / time / distance, left = who is driving, right = round buttons */
    '.wm-dtop{position:absolute;left:12px;right:60px;top:12px;max-width:440px;z-index:9;background:#202124;border:1px solid #3c4043;color:#fff;border-radius:8px;padding:10px 12px;display:flex;gap:12px;align-items:center}',
    '.wm-dtop .ic{flex:none;width:52px;height:52px;border-radius:8px;background:#3c4043;display:flex;align-items:center;justify-content:center}.wm-dtop .ic svg{width:34px;height:34px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.wm-dtop .tx{min-width:0;flex:1}.wm-dtop .dd{font-size:26px;font-weight:500;line-height:1.1}.wm-dtop .in{font-size:13px;color:#dadce0;margin-top:2px}.wm-dtop .th{font-size:12px;color:#9aa0a6;margin-top:5px;border-top:1px solid #5f6368;padding-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.wm-dbtns{position:absolute;right:12px;top:12px;z-index:9;display:flex;flex-direction:column;gap:8px}.wm-dbtns button{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.wm-dbtns button:hover{background:var(--hover)}.wm-dbtns svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.wm-dbtns button.off{color:var(--muted)}',
    '.wm-dbot{position:absolute;left:50%;bottom:62px;transform:translateX(-50%);width:min(420px,calc(100% - 24px));z-index:9;background:#202124;border:1px solid #3c4043;color:#fff;border-radius:8px;padding:10px 12px}',
    '.wm-dbot .t3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.wm-dbot .t3 div{border:1px solid #5f6368;border-radius:4px;padding:6px 4px;text-align:center}.wm-dbot .t3 b{display:block;font-size:20px;font-weight:500;line-height:1.15}.wm-dbot .t3 span{font-size:11px;color:#bdc1c6}',
    '.wm-dbot .pr{margin-top:10px;display:flex;align-items:center;gap:8px}.wm-dbot .bar{position:relative;flex:1;height:4px;border-radius:2px;background:#5f6368}.wm-dbot .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:#8ab4f8}.wm-dbot .bar u{position:absolute;top:50%;width:10px;height:10px;border-radius:50%;background:#fff;transform:translate(-50%,-50%)}.wm-dbot .pr svg{width:16px;height:16px;fill:none;stroke:#bdc1c6;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.wm-dtraf{position:absolute;left:12px;top:100px;z-index:9;display:flex;gap:10px;align-items:center;background:var(--card);color:var(--fg);border:1px solid var(--line);border-radius:999px;padding:5px 16px 5px 5px;font-size:13px;line-height:1.25;max-width:calc(100% - 76px)}',
    '.wm-dtraf i{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal}.wm-dtraf i svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.wm-dtraf b{display:block;font-weight:600}.wm-dtraf span{color:var(--muted);font-size:12px}.wm-dtraf.warn{border-color:#fbbc04}.wm-dtraf.warn i{background:#fbbc04;color:#202124}.wm-dtraf.ok i{background:#188038;color:#fff}',
    /* pick card */
    '.wm-pcard,.wm-nav{position:absolute;left:50%;bottom:62px;transform:translateX(-50%);width:min(380px,calc(100% - 24px));z-index:9}',
    '.wm-ucard{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;font-size:13px}.wm-ucard .nx{position:absolute;top:8px;right:8px;width:26px;height:26px;border:0;background:transparent;color:var(--muted);font-size:18px;line-height:1;cursor:pointer;border-radius:50%}.wm-ucard .nx:hover{background:var(--hover);color:var(--fg)}',
    '.wm-ucard .ph{padding-right:22px}.wm-ucard .st{color:var(--muted)}.wm-ucard a{color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}.wm-ucard .row2{display:flex;gap:8px;margin-top:12px}.wm-ucard .row2 .pa{margin-top:0;flex:1}.wm-ucard .dr{flex:none;width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}.wm-ucard .dr svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.wm.pc .wm-nav{display:none!important}.wm.drive.pc:not(.no-drivestats) .wm-pcard{bottom:150px}.wm.drive .wm-pcard .dr{display:none}',
    '.wm-ucard .ph{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.wm-ucard .pt{font-size:22px;font-weight:500;line-height:1.15}.wm-ucard .ps{color:var(--muted);margin-top:2px}',
    '.wm-ucard .ch{display:flex;flex-direction:column;gap:6px;align-items:flex-end}.wm-ucard .ch span{border:1px solid var(--line);border-radius:999px;padding:3px 12px;font-size:12px;white-space:nowrap}',
    '.wm-ucard .pw{display:flex;gap:10px;align-items:center;margin-top:10px}.wm-ucard .pw i{flex:none;width:24px;height:24px;display:flex;align-items:center;justify-content:center}.wm-ucard .pw svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.wm-ucard .pw b{display:block;font-weight:500}.wm-ucard .pw small{color:var(--muted);font-size:12px}.wm-ucard .pc{width:4px;height:14px;border-radius:2px;background:var(--line);margin:2px 10px}',
    '.wm-ucard .pa{margin-top:12px;width:100%;height:46px;border:0;border-radius:999px;background:#202124;color:#fff;font:inherit;font-size:15px;font-weight:500;cursor:pointer}.wm-ucard .pa span{color:#9aa0a6;margin-left:8px;font-weight:400}.wm-ucard .pa:disabled{opacity:.6;cursor:default}.wm-ucard .pa.ok{background:#188038}',
    '.wm-demp{position:absolute;left:12px;top:150px;width:208px;z-index:9;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:12px;line-height:1.5}',
    '.wm-demp h4{margin:0 0 2px;font-size:14px;font-weight:600}.wm-demp .sb{color:var(--muted);margin-bottom:4px}.wm-demp .rw{display:flex;justify-content:space-between;gap:8px;border-top:1px solid var(--line);padding:3px 0}.wm-demp .rw span:first-child{color:var(--muted)}.wm-demp .rw b{font-weight:500;text-align:right}.wm-demp a{color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}.wm-demp .sec{margin-top:6px;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:600}',
    '.wm.no-drivecards .wm-dtop,.wm.no-drivecards .wm-dbot,.wm.no-drivestats .wm-dbot{display:none}.wm.no-trafficwarning .wm-dtraf{display:none}.wm.no-batchnumbers .bn{display:none!important}.wm.no-pickcard .wm-pcard{display:none!important}.wm.no-badges .wm-bdg{display:none}.wm.no-employeecard .wm-demp{display:none}.wm.no-voicebutton .wm-dvoice{display:none}',
    '@media(max-width:560px){.wm-demp{top:auto;bottom:178px;width:180px}}',
    /* tooltip */
    '.wm-tip{position:absolute;z-index:5;pointer-events:none;width:252px;background:var(--card);border:1px solid var(--line);border-radius:4px;box-shadow:none;padding:10px 12px;font-size:12px;display:none;line-height:1.45}',
    '.wm-tip .h{display:flex;align-items:center;justify-content:space-between;gap:8px}.wm-tip .h b{font-size:14px}',
    '.wm-tip .s{color:var(--muted);margin:1px 0 6px;font-size:11px}',
    '.wm-tip .chip{border-radius:999px;padding:1px 9px;font-size:11px;font-weight:600;color:#fff}',
    '.wm-tip .bar{height:8px;border-radius:2px;background:var(--card);border:1px dashed #8c96a3;margin:6px 0;overflow:hidden;position:relative}',
    '.wm-tip .bar i{position:absolute;left:0;top:0;bottom:0}',
    '.wm-tip .r{display:flex;justify-content:space-between}.wm-tip .r span{color:var(--muted)}',
    '.wm-tip .bins{display:grid;grid-template-columns:auto 1fr 1fr;gap:3px;margin:6px 0;align-items:center}',
    '.wm-tip .bins em{font-style:normal;color:#555;font-size:10px;display:flex;align-items:center;gap:4px}',
    '.wm-tip .bins em i{width:9px;height:9px;border-radius:2px;border:1px solid #0000002e;display:inline-block}',
    '.wm-tip .bn{height:18px;border-radius:2px;border:1px solid #0000001f;display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--card)}',
    '.wm-tip .bn span{background:var(--card)fffee;color:var(--fg);border-radius:2px;padding:0 3px;font-size:9px;line-height:13px}',
    '.wm-tip .bn.e{border:1px dashed #8c96a3}.wm-tip .bn.e span{color:#9aa3ad}',
    '.wm-tip .mv{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:6px}',
    '.wm-tip .mv div{background:var(--hover);border-radius:4px;padding:4px 6px;text-align:center}.wm-tip .mv b{display:block;font-size:14px}.wm-tip .mv span{color:var(--muted);font-size:10px}',
    '.wm-tip .it{margin-top:6px;border-top:1px solid #eee;padding-top:5px}',
    '.wm-tip .pos{color:#2e7d32}.wm-tip .neg{color:#d6456b}'
  ].join('');

  /* icons: Hugeicons (https://hugeicons.com), see src/icons.js */
  var IC = typeof WarehouseIcons !== 'undefined' ? WarehouseIcons : require('./icons.js');
  var ICON = {
    layers: IC.svg('layers', 15), palette: IC.svg('palette', 15), target: IC.svg('target', 15),
    person: IC.svg('worker', 16), truck: IC.svg('forklift', 18), alert: IC.svg('alert', 16),
    sun: IC.svg('sun', 16), moon: IC.svg('moon', 16), chevron: IC.svg('chevron', 14), check: IC.svg('check', 15), expand: IC.svg('fullscreen', 16), plus: IC.svg('plus', 16), minus: IC.svg('minus', 16)
  };
  function icon(parent, name, cx, cy, size, color) {      // draw a Hugeicons icon inside the map (metres)
    var g = mk('g', { fill: 'none', transform: 'translate(' + (cx - size / 2) + ',' + (cy - size / 2) + ') scale(' + (size / 24) + ')', style: 'color:' + color + ';pointer-events:none' }, parent);
    g.innerHTML = IC[name]; return g;
  }

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function nice(v, list) { for (var i = 0; i < list.length; i++) if (list[i] >= v) return list[i]; return list[list.length - 1]; }
  /* polyline/polygon with rounded corners (quadratic) */
  function rounded(pts, r, closed) {
    var n = pts.length, d = '', i, p, a, b, l1, l2, rr, pv, nx;
    for (i = 0; i < n; i++) {
      p = pts[i];
      if (!closed && (i === 0 || i === n - 1)) { d += (i === 0 ? 'M' : 'L') + p[0] + ' ' + p[1]; continue; }
      pv = pts[(i - 1 + n) % n]; nx = pts[(i + 1) % n];
      l1 = Math.hypot(pv[0] - p[0], pv[1] - p[1]) || 1; l2 = Math.hypot(nx[0] - p[0], nx[1] - p[1]) || 1;
      rr = Math.min(r, l1 / 2, l2 / 2);
      a = [p[0] + (pv[0] - p[0]) / l1 * rr, p[1] + (pv[1] - p[1]) / l1 * rr];
      b = [p[0] + (nx[0] - p[0]) / l2 * rr, p[1] + (nx[1] - p[1]) / l2 * rr];
      d += (i === 0 ? 'M' : 'L') + a[0] + ' ' + a[1] + 'Q' + p[0] + ' ' + p[1] + ' ' + b[0] + ' ' + b[1];
    }
    return d + (closed ? 'Z' : '');
  }
  /* Live rows come from YOUR backend. Numbers are forced to be numbers here, so a string such as '<img onerror=...>' in x, qty, battery ... can never reach the page as HTML;
     texts are escaped where they are drawn. */
  var NUMF = ['x', 'y', 'heading', 'etaSeconds', 'distanceM', 'battery', 'carrying', 'number'];
  function num(v) { v = typeof v === 'number' ? v : (v == null || v === '' || typeof v === 'object' ? NaN : +v); return isFinite(v) ? v : undefined; }
  function cleanPick(p) { if (!p || typeof p !== 'object') return null; var o = Object.assign({}, p); ['qty', 'x', 'y'].forEach(function (k) { var n = num(o[k]); if (n === undefined) delete o[k]; else o[k] = n; }); return o; }
  function cleanRow(v) {
    if (!v || typeof v !== 'object') return null; var o = Object.assign({}, v);
    NUMF.forEach(function (k) { if (k in o) { var n = num(o[k]); if (n === undefined) delete o[k]; else o[k] = n; } });
    if (o.next) o.next = cleanPick(o.next); if (o.queue) o.queue = (Array.isArray(o.queue) ? o.queue : []).map(cleanPick).filter(Boolean);
    if (o.batch) o.batch = typeof o.batch === 'object' ? { no: String(o.batch.no), size: num(o.batch.size) || 1, done: num(o.batch.done) || 0 } : undefined;
    if (o.route) o.route = (Array.isArray(o.route) ? o.route : []).map(function (p) { return [num(p && p[0]), num(p && p[1])]; }).filter(function (p) { return p[0] !== undefined && p[1] !== undefined; });
    if (o.task && typeof o.task === 'object') { o.task = Object.assign({}, o.task); var q = num(o.task.qty); if (q === undefined) delete o.task.qty; else o.task.qty = q; }
    return o;
  }
  function cleanLive(l) {
    var o = Object.assign({}, l); o.vehicles = (Array.isArray(l.vehicles) ? l.vehicles : []).map(cleanRow).filter(Boolean); o.workers = (Array.isArray(l.workers) ? l.workers : []).map(cleanRow).filter(Boolean);
    o.alerts = (Array.isArray(l.alerts) ? l.alerts : []).filter(function (a) { return a && typeof a === 'object'; }).map(function (a) { var b = Object.assign({}, a), x = num(a.x), y = num(a.y); if (x === undefined) delete b.x; else b.x = x; if (y === undefined) delete b.y; else b.y = y; return b; });
    return o;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* road network from the aisle polylines: nodes at ends, bends and crossings; every piece of road between two nodes is an edge */
  function roadNetwork(lanes) {
    var segs = [], nodes = {}, edges = [], aid = 0, i, j;
    lanes.forEach(function (l) { for (var k = 0; k < l.points.length - 1; k++) segs.push({ a: l.points[k], b: l.points[k + 1], pts: [l.points[k], l.points[k + 1]] }); });
    var horiz = function (s) { return s.a[1] === s.b[1]; };
    for (i = 0; i < segs.length; i++) for (j = i + 1; j < segs.length; j++) {
      var si = segs[i], sj = segs[j]; if (horiz(si) === horiz(sj)) continue;
      var h = horiz(si) ? si : sj, v = h === si ? sj : si, x = v.a[0], y = h.a[1];
      if (x >= Math.min(h.a[0], h.b[0]) - 1e-9 && x <= Math.max(h.a[0], h.b[0]) + 1e-9 && y >= Math.min(v.a[1], v.b[1]) - 1e-9 && y <= Math.max(v.a[1], v.b[1]) + 1e-9) { h.pts.push([x, y]); v.pts.push([x, y]); }
    }
    var key = function (p) { return p[0].toFixed(2) + ',' + p[1].toFixed(2); };
    var node = function (p) { var k = key(p); return nodes[k] || (nodes[k] = { key: k, x: +p[0].toFixed(2), y: +p[1].toFixed(2), arms: [] }); };
    segs.forEach(function (s) {
      var pts = s.pts.map(function (p) { return { p: p, t: Math.hypot(p[0] - s.a[0], p[1] - s.a[1]) }; }).sort(function (u, w) { return u.t - w.t; });
      for (var k = 0; k < pts.length - 1; k++) {
        var pa = pts[k].p, pb = pts[k + 1].p, len = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]); if (len < 1e-6) continue;
        var ux = (pb[0] - pa[0]) / len, uy = (pb[1] - pa[1]) / len, na = node(pa), nb = node(pb);
        var A = { id: aid++, dx: ux, dy: uy, end: 'a', trim: { '1': 0, '-1': 0 } }, B = { id: aid++, dx: -ux, dy: -uy, end: 'b', trim: { '1': 0, '-1': 0 } };
        na.arms.push(A); nb.arms.push(B);
        edges.push({ pa: [na.x, na.y], pb: [nb.x, nb.y], len: len, ux: ux, uy: uy, armA: A, armB: B });
      }
    });
    return { nodes: Object.keys(nodes).map(function (k) { return nodes[k]; }), edges: edges };
  }

  function WarehouseMap(container, opts) {
    opts = opts || {};
    this.c = container; this.o = opts;
    this.whs = opts.data.warehouses;
    this.itemName = {}; (opts.data.items || []).forEach(function (i) { this.itemName[i.sku] = i.name; }, this);
    this.types = {}; (opts.data.rackTypes || []).forEach(function (t) { this.types[t.type] = t; }, this);
    this.h = {}; this.ents = {}; this.fill = {};
    this.layerOn = { lanes: true, picks: true };
    this.viewMode = VIEWS[opts.view] ? opts.view : 'manager'; var VW = VIEWS[this.viewMode];
    this.nav = { routeLine: opts.routeLine == null ? (VW.kind || true) : opts.routeLine, drive: opts.drive == null ? (VW.kind || true) : opts.drive, pickCard: opts.pickCard == null ? (VW.kind || false) : opts.pickCard };
    this.autoDrive = opts.autoDrive == null ? !!VW.kind : !!opts.autoDrive; this.unitId = opts.unit != null ? String(opts.unit) : null; this.pickPost = opts.pickPost !== false;
    this.hdrs = Object.assign({ 'Content-Type': 'application/json' }, opts.apiKey ? { 'X-API-Key': opts.apiKey } : {}, opts.headers || {});   // true, false, 'employee' | 'forklift' | 'robot' or a list of them
    this.driveViewM = opts.driveViewM || 40; this.sel = null; this.driving = null; this.navAngle = 0;
    this.driveTilt = opts.driveTilt == null ? 50 : Math.max(0, Math.min(70, +opts.driveTilt)); this.voiceOn = opts.voice == null ? true : !!opts.voice; this.voiceLang = opts.voiceLang || 'en-US'; this.voiceGender = opts.voiceGender === 'male' ? 'male' : 'female'; this.voiceName = opts.voiceName || null; this.driveCamera = opts.driveCamera === 'oblique' ? 'oblique' : 'perspective';   // 3D camera tilt in degrees (0 = flat) and spoken directions
    this.colorMode = opts.colorMode || 'type';
    var savedTheme = null; try { savedTheme = opts.rememberTheme === false ? null : localStorage.getItem('wm-theme'); } catch (e) {}
    this.themeOpt = opts.theme || savedTheme || 'light';
    this.leftHand = opts.leftHand != null ? (+opts.leftHand ? 1 : 0) : 1;                  // 1 = traffic keeps left (Sri Lanka, UK ...), 0 = keeps right; the server sends the real value
    this.laneOffset = opts.laneOffset || opts.data.laneOffsetM || 0.6;                  // distance of the go / come lanes from the aisle centre line (m)
    this.stroke = Object.assign({}, DEF_STROKE, opts.stroke || {});
    this.show = Object.assign({}, DEF_SHOW, VW.show || {}, opts.show || {});
    this.font = opts.font || DEF_FONT;
    if (opts.loadFont !== false && !opts.font && !document.getElementById('wm-font')) {   // Google Sans (local) or Google Sans Flex (Google Fonts)
      var lk = document.createElement('link'); lk.id = 'wm-font'; lk.rel = 'stylesheet';
      lk.href = 'https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600;700&display=swap'; document.head.appendChild(lk);
    }
    if (!document.getElementById('wm-css')) { var st = document.createElement('style'); st.id = 'wm-css'; st.textContent = CSS; document.head.appendChild(st); }
    this._build();
    this.setWarehouse(opts.warehouse || this.whs[0].code);
    var self = this;
    this._ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () { if (self.driving) { self._driveLayout(true); return; } if (self.view) self._apply(); }) : null;
    if (this._ro) this._ro.observe(this.stage);
  }
  var P = WarehouseMap.prototype;
  P.on = function (ev, fn) { (this.h[ev] = this.h[ev] || []).push(fn); return this; };
  P._emit = function (ev, arg) { (this.h[ev] || []).forEach(function (f) { f(arg); }); };

  P._build = function () {
    var self = this;
    this.c.innerHTML = '';
    var wrap = document.createElement('div'); wrap.className = 'wm'; this.c.appendChild(wrap);
    var head = document.createElement('div'); head.className = 'wm-head';
    var pill = function (c, k, ic, n, tip) { return '<div class="wm-dd p ' + k + '" data-k="' + k + '"><button type="button" class="wm-pill ' + c + '" title="' + tip + '" aria-haspopup="listbox">' + ic + '<b class="' + n + '">0</b><span class="wm-chev">' + ICON.chevron + '</span></button><div class="wm-panel"></div></div>'; };
    head.innerHTML = '<div class="wm-card"><div class="wm-title"></div>' +
      '<div class="wm-dd wm-sel" data-k="sel"><button type="button" class="wm-ddb" aria-haspopup="listbox"><span class="t"></span><span class="wm-chev">' + ICON.chevron + '</span></button><div class="wm-menu" role="listbox"></div></div>' +
      '<div class="wm-chip">' + ICON.layers + '<span class="wm-floor"></span></div></div>' +
      '<div class="wm-pills"><div class="wm-prow">' + pill('w', 'w', ICON.person, 'wm-nw', 'Employees') + pill('v', 'v', ICON.truck, 'wm-nv', 'Forklifts and robots') + pill('alert', 'al', ICON.alert, 'wm-na', 'Alerts') + '</div>' +
      '<div class="wm-live off">Offline</div></div>';
    if (this.o.header === false) head.style.display = 'none';
    wrap.appendChild(head);
    this.q = function (s) { return head.querySelector(s); };
    this._dropdowns(head);

    var stage = this.stage = document.createElement('div'); stage.className = 'wm-stage'; wrap.appendChild(stage);
    this.svg = mk('svg', { 'class': 'wm-svg' }); stage.appendChild(this.svg);
    this.legend = document.createElement('div'); this.legend.className = 'wm-legend'; stage.appendChild(this.legend);
    this.tip = document.createElement('div'); this.tip.className = 'wm-tip'; stage.appendChild(this.tip);
    var bl = document.createElement('div'); bl.className = 'wm-bl'; stage.appendChild(bl);
    var sc = this.scaleEl = document.createElement('div'); sc.className = 'wm-scale';
    sc.innerHTML = '<span class="m"></span><div class="bm"></div><span class="f"></span><div class="bf"></div>';
    bl.appendChild(sc);
    var lay = document.createElement('div'); lay.className = 'wm-layers wm-grp';
    lay.innerHTML = '<button type="button" class="wm-btn on" data-l="lanes" data-tip="Roads (go / come)" aria-label="Roads">' + ICON.layers + '</button>' +
      '<button type="button" class="wm-btn' + (this.colorMode === 'stock' ? ' on' : '') + '" data-l="color" data-tip="Colour by stock level" aria-label="Colour by stock level">' + ICON.palette + '</button>' +
      '<button type="button" class="wm-btn on" data-l="picks" data-tip="Live picks" aria-label="Live picks">' + ICON.target + '</button>';
    lay.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; var l = b.dataset.l;
      if (l === 'color') { self.setColorMode(self.colorMode === 'stock' ? 'type' : 'stock'); return; }
      self.layerOn[l] = !self.layerOn[l]; b.classList.toggle('on', self.layerOn[l]); self._layers();
    };
    bl.appendChild(lay);
    var tools = document.createElement('div'); tools.className = 'wm-tools';
    tools.innerHTML = '<div class="wm-grp"><button type="button" class="wm-btn" data-z="in" data-tip="Zoom in" aria-label="Zoom in">' + ICON.plus + '</button><button type="button" class="wm-btn" data-z="out" data-tip="Zoom out" aria-label="Zoom out">' + ICON.minus + '</button></div><div class="wm-grp wm-themeg"><button type="button" class="wm-btn" data-z="theme" data-tip="Dark mode" aria-label="Switch light / dark mode">' + ICON.moon + '</button></div><div class="wm-grp"><button type="button" class="wm-btn" data-z="fit" data-tip="Fit to screen" aria-label="Fit to screen">' + ICON.expand + '</button></div>';
    tools.onclick = function (e) { var z = e.target.closest('button'); if (!z) return; z = z.dataset.z; if (z === 'in') self._zoom(.7); if (z === 'out') self._zoom(1.4); if (z === 'fit') self.fit(); if (z === 'theme') self.setTheme(self.theme === 'dark' ? 'light' : 'dark'); };
    stage.appendChild(tools);
    this.setStroke({});
    this.svg.parentNode.parentNode.style.setProperty('--wm-font', this.font);
    this.wrap = wrap; this.setShow({});
    this._legend();
    this._pointer();
    this.setTheme(this.themeOpt, true);
  };

  /* ---------- custom dropdowns: warehouse menu and the employee / vehicle / alert lists ---------- */
  P._ddClose = function () { if (!this.head) return; [].forEach.call(this.head.querySelectorAll('.wm-dd.open'), function (d) { d.classList.remove('open'); }); this._open = null; };
  P._ddOpen = function (dd) {
    var k = dd.getAttribute('data-k'), was = dd.classList.contains('open'); this._ddClose(); if (was) return;
    dd.classList.add('open'); this._open = k; this.tip.style.display = 'none';
    if (k !== 'sel') this._renderPanel(k); else { var h = dd.querySelector('.wm-opt.sel'); if (h) { this._hl(dd, h); } }
  };
  P._hl = function (dd, o) { [].forEach.call(dd.querySelectorAll('.wm-opt'), function (x) { x.classList.toggle('hl', x === o); }); if (o && o.scrollIntoView) o.scrollIntoView({ block: 'nearest' }); };
  P._setSel = function (code) {
    var w = this.whs.filter(function (x) { return x.code === code; })[0]; if (!w || !this.head) return;
    this.head.querySelector('.wm-ddb .t').textContent = w.name;
    [].forEach.call(this.head.querySelectorAll('.wm-opt'), function (o) { var on = o.getAttribute('data-c') === code; o.classList.toggle('sel', on); o.setAttribute('aria-selected', on); o.querySelector('.ck').innerHTML = on ? ICON.check : ''; });
  };
  P._dropdowns = function (head) {
    var self = this; this.head = head; this._open = null;
    var sel = head.querySelector('.wm-sel'), menu = sel.querySelector('.wm-menu');
    menu.innerHTML = this.whs.map(function (w) {
      return '<div class="wm-opt" role="option" tabindex="-1" data-c="' + esc(w.code) + '"><span class="ck"></span><div class="n"><b>' + esc(w.name) + '</b><small>' + esc(w.floor || '') + (w.size ? ' · ' + w.size.w + ' × ' + w.size.h + ' m' : '') + '</small></div><span class="code">' + esc(w.code) + '</span></div>';
    }).join('');
    head.addEventListener('click', function (e) {
      var b = e.target.closest('.wm-ddb, .wm-pill'), o = e.target.closest('.wm-opt'), r = e.target.closest('.wm-row');
      if (o) { var c = o.getAttribute('data-c'); self._ddClose(); if (c !== self.wh.code) { self.setWarehouse(c); self._emit('warehouse', c); } return; }
      if (r) { var x = +r.getAttribute('data-x'), y = +r.getAttribute('data-y'); if (isFinite(x) && isFinite(y)) self.focusAt(x, y); self._ddClose(); return; }
      if (b) self._ddOpen(b.closest('.wm-dd'));
    });
    head.addEventListener('keydown', function (e) {
      var dd = e.target.closest ? e.target.closest('.wm-dd') : null; if (!dd) return;
      if (e.key === 'Escape') { self._ddClose(); var bt = dd.querySelector('button'); if (bt) bt.focus(); return; }
      if (dd.getAttribute('data-k') !== 'sel') return;
      var opts = [].slice.call(dd.querySelectorAll('.wm-opt')), i = opts.indexOf(dd.querySelector('.wm-opt.hl'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!dd.classList.contains('open')) { self._ddOpen(dd); return; } i = Math.max(0, Math.min(opts.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); self._hl(dd, opts[i]); }
      else if (e.key === 'Enter' && dd.classList.contains('open') && opts[i]) { e.preventDefault(); opts[i].click(); }
    });
    document.addEventListener('mousedown', function (e) { if (self._open && !(e.target.closest && e.target.closest('.wm-dd'))) self._ddClose(); });
  };
  /* lists behind the header pills */
  P._renderPanel = function (k) {
    var dd = this.head && this.head.querySelector('.wm-dd[data-k="' + k + '"]'); if (!dd) return;
    var L = this.live || {}, W = L.workers || [], V = L.vehicles || [], A = L.alerts || [], panel = dd.querySelector('.wm-panel'), alertIds = {};
    A.forEach(function (a) { alertIds[a.vehicleId] = a; });
    var col = function (st, al) { return al ? '#d6456b' : st === 'parked' || st === 'idle' ? '#9aa3ad' : st === 'waiting' ? '#e8912d' : '#3fa56b'; };
    var row = function (c, code, name, st, x, y, al) { return '<div class="wm-row" data-x="' + x + '" data-y="' + y + '"><i style="background:' + col(st, al) + '"></i><span class="c">' + esc(code || '') + '</span><span class="nm">' + esc(name || '') + '</span><span class="st">' + esc(c) + '</span></div>'; };
    var head = function (t, n, chips) { return '<div class="wm-ph"><b>' + t + '</b><span>' + n + ' total</span></div><div class="wm-pc">' + chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><div class="wm-pl">'; };
    var h = '', words = function (st) { return st === 'parked' ? 'resting' : st === 'to-pick' ? 'to pick' : st === 'to-pack' ? 'to pack' : st === 'to-cart' ? 'fetching cart' : st === 'returning-cart' ? 'returning cart' : st; };
    if (k === 'w') {
      var drv = V.filter(function (v) { return v.type === 'forklift' && v.operator; }), rest = W.filter(function (x) { return x.status === 'parked'; }).length;
      h = head('Employees', W.length + drv.length, ['Resting ' + rest, 'Working ' + (W.length - rest), 'Driving ' + drv.length]);
      h += W.map(function (x) { return row(words(x.status), x.code, x.name, x.status, x.x, x.y, false); }).join('') + drv.map(function (v) { return row('driving ' + v.code, v.operator.code, v.operator.name, v.status, v.x, v.y, !!alertIds[v.id]); }).join('');
      if (!W.length && !drv.length) h += '<div class="wm-empty">No employee data yet.</div>';
    } else if (k === 'v') {
      var fl = V.filter(function (v) { return v.type === 'forklift'; }).length, rb = V.length - fl, pk = V.filter(function (v) { return v.status === 'parked'; }).length;
      h = head('Forklifts and robots', V.length, ['Forklifts ' + fl, 'Robots ' + rb, 'Parked ' + pk, 'Working ' + (V.length - pk)]);
      h += V.map(function (v) { return row(words(v.status) + (v.type === 'agv' && v.battery != null ? ' · ' + v.battery + '%' : ''), v.code, v.name, v.status, v.x, v.y, !!alertIds[v.id]); }).join('');
      if (!V.length) h += '<div class="wm-empty">No vehicle data yet.</div>';
    } else {
      h = head('Alerts', A.length, [A.length ? 'Needs attention' : 'All clear']);
      h += A.map(function (a) { var v = V.filter(function (x) { return String(x.id) === String(a.vehicleId); })[0] || {}; return row(a.msg, v.code || a.vehicleId, v.name, 'alert', a.x != null ? a.x : v.x, a.y != null ? a.y : v.y, true); }).join('');
      if (!A.length) h += '<div class="wm-empty">No alerts.</div>';
    }
    panel.innerHTML = h + '</div>';
  };
  P.focusAt = function (x, y, w) {
    var a = this.svg.clientHeight / Math.max(1, this.svg.clientWidth); w = w || Math.min(this.view.w, 30);
    this.view = { x: x - w / 2, y: y - w * a / 2, w: w }; this._apply(); return this;
  };

  P._legend = function () {
    if (this.legendMin === undefined) this.legendMin = this.stage.clientWidth < 900;
    var self = this, sw = function (st, cls) { return '<i class="wm-sw ' + (cls || '') + '"' + (st ? ' style="' + st + '"' : '') + '></i>'; };
    var item = function (i, t, d) { return '<div>' + i + t + (d ? ' <small>' + d + '</small>' : '') + '</div>'; };
    var sec = function (t, body, one) { return '<div class="wm-lg-s"><h6>' + t + '</h6><div class="wm-lg-g' + (one ? ' one' : '') + '">' + body + '</div></div>'; };
    var h = '<div class="wm-lg-h"><b>Legend</b><span class="wm-chev">' + ICON.chevron + '</span></div><div class="wm-lg-b">' +
      '<div class="wm-seg"><button type="button" data-m="type" class="' + (this.colorMode === 'stock' ? '' : 'on') + '">Rack design</button><button type="button" data-m="stock" class="' + (this.colorMode === 'stock' ? 'on' : '') + '">Stock level</button></div>';
    if (this.colorMode === 'stock') h += sec('Stock level', ['full', 'half', 'low', 'critical'].map(function (k) { return item(sw('background:' + LEVELS[k].c), LEVELS[k].n, LEVELS[k].d); }).join('') + item(sw('', 'dash'), 'Empty', 'free space'), true);
    else h += sec('Rack design', Object.keys(this.types).map(function (k) { var t = this.types[k]; return item(sw('background:' + t.color), esc(t.name)); }, this).join(''));
    h += sec('Gates', item(sw('background:var(--card);border-color:#5aa57f'), 'IN gate') + item(sw('background:var(--card);border-color:#5b636e'), 'OUT gate') + item(sw('', 'dash'), 'Closed')) +
      sec('Roads', item(sw('', 'ln d'), 'Go road', 'away from rest room') + item(sw('', 'ln'), 'Come road', 'back'), true) +
      sec('Places', item(sw('background:#f7f8fa;border:1px dashed #c5ccd6'), 'Parking') + item(sw('background:var(--card);border-color:#5b636e'), 'Cart stand') + item(sw('background:#f4f9f6;border:1px dashed #9fbfae'), 'Rest room') + item(sw('background:var(--card);border-color:#5b636e'), 'Packing')) +
      sec('Live', item(sw('background:#f08c2e44;border-color:#f08c2e'), 'Pick (live)') + item(sw('background:#ffd60055;border-color:#f2a900'), 'Search'));
    this.legend.innerHTML = h + '</div>';
    this.legend.classList.toggle('min', this.legendMin);
    this.legend.onclick = function (e) {
      var m = e.target.closest && e.target.closest('.wm-seg button'); if (m) { self.setColorMode(m.getAttribute('data-m')); return; }
      if (e.target.closest && e.target.closest('.wm-lg-h')) { self.legendMin = !self.legendMin; self._legend(); }
    };
  };

  /* theme: 'light' | 'dark' | 'auto' (follows the system). map.setTheme('dark'); the choice is remembered in localStorage unless rememberTheme:false */
  P.setTheme = function (t, noSave) {
    var self = this; t = t === 'dark' || t === 'auto' ? t : 'light'; this.themeOpt = t;
    var mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
    if (mq && !this._mq) { this._mq = mq; var f = function () { if (self.themeOpt === 'auto') self.setTheme('auto', true); }; if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f); }
    this.theme = t === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : t;
    this.wrap.classList.toggle('dark', this.theme === 'dark');
    var b = this.wrap.querySelector('[data-z="theme"]'); if (b) { b.innerHTML = this.theme === 'dark' ? ICON.sun : ICON.moon; b.setAttribute('data-tip', this.theme === 'dark' ? 'Light mode' : 'Dark mode'); }
    if (!noSave && this.o.rememberTheme !== false) { try { localStorage.setItem('wm-theme', t); } catch (e) {} }
    this._emit('theme', this.theme); return this;
  };
  P.getTheme = function () { return this.theme; };

  /* show / hide variables: map.setShow({ legend: false, gates: true }) */
  P.setShow = function (o) {
    Object.assign(this.show, o || {});
    var self = this;
    Object.keys(DEF_SHOW).forEach(function (k) { self.wrap.classList.toggle('no-' + k.toLowerCase(), self.show[k] === false); });
    if (this.show.tooltip === false) this.tip.style.display = 'none';
    return this;
  };
  /* 'both' (default): show everything that arrives.  'auto': forklifts if they arrive, otherwise workers. */
  P.setEntityMode = function (m) { this.o.entities = m; if (this.live) this.update(this.live); return this; };
  P.getShow = function () { return Object.assign({}, this.show); };

  /* stroke management: widths are screen pixels (vector-effect: non-scaling-stroke) */
  P.setStroke = function (s) {
    Object.assign(this.stroke, s || {});
    var st = this.svg.style, k = this.stroke;
    st.setProperty('--wm-outline', k.outline + 'px'); st.setProperty('--wm-lane', k.lane + 'px');
    st.setProperty('--wm-bay', k.bay + 'px'); st.setProperty('--wm-grid', k.grid + 'px'); st.setProperty('--wm-hit', k.hit + 'px');
    return this;
  };

  P._pointer = function () {
    var self = this, svg = this.svg, drag = null, moved = false, ptrs = {}, pinch = null;
    var dist = function () { var k = Object.keys(ptrs); return Math.hypot(ptrs[k[0]].x - ptrs[k[1]].x, ptrs[k[0]].y - ptrs[k[1]].y); };
    var mid = function () { var k = Object.keys(ptrs); return { x: (ptrs[k[0]].x + ptrs[k[1]].x) / 2, y: (ptrs[k[0]].y + ptrs[k[1]].y) / 2 }; };
    svg.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = svg.getBoundingClientRect(), a = r.height / r.width, v = self.view;
      self._zoom(e.deltaY > 0 ? 1.15 : .87, v.x + (e.clientX - r.left) / r.width * v.w, v.y + (e.clientY - r.top) / r.height * v.w * a);
    }, { passive: false });
    svg.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; self.tip.style.display = 'none'; if (self.driving && !(e.target.closest && e.target.closest('.wm-ent'))) self.stopDrive();
      if (Object.keys(ptrs).length === 2) { drag = null; moved = true; pinch = { d: dist() || 1, v: Object.assign({}, self.view), m: mid() }; }     // two fingers: pinch to zoom
      else if (Object.keys(ptrs).length === 1) { drag = { x: e.clientX, y: e.clientY, v: Object.assign({}, self.view) }; moved = false; }
    });
    window.addEventListener('pointermove', function (e) {
      if (ptrs[e.pointerId]) ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pinch && Object.keys(ptrs).length === 2) {
        var r = svg.getBoundingClientRect(), a = r.height / r.width, pv = pinch.v, m = mid(), w2 = Math.max(4, Math.min(pv.w * 3, pv.w * pinch.d / (dist() || 1)));
        var wx = pv.x + (pinch.m.x - r.left) / r.width * pv.w, wy = pv.y + (pinch.m.y - r.top) / r.height * pv.w * a;
        self.view = { x: wx - (m.x - r.left) / r.width * w2, y: wy - (m.y - r.top) / r.height * w2 * a, w: w2 }; self._apply(); return;
      }
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      var k = drag.v.w / svg.clientWidth;
      self.view = { x: drag.v.x - dx * k, y: drag.v.y - dy * k, w: drag.v.w }; self._apply();
    });
    var up = function (e) { delete ptrs[e.pointerId]; if (Object.keys(ptrs).length < 2) pinch = null; if (!Object.keys(ptrs).length) drag = null; };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    svg.addEventListener('click', function (e) {
      if (moved) return;
      if (e.pointerType === 'touch') self._tip(e);                                      // a tap shows the tooltip (there is no hover on a phone)
      var t = e.target, eg = t.closest && t.closest('.wm-ent');
      if (eg && !eg.classList.contains('wm-cartg')) { self.select(eg.getAttribute('data-id'), eg.getAttribute('data-k')); return; }
      if (!(t.classList && t.classList.contains('wm-bay')) && self.sel && !self.driving) self.clearSelection();
      if (t.classList && t.classList.contains('wm-bay')) {
        var rack = t.dataset.r, bay = +t.dataset.b;
        self._emit('bayclick', { warehouse: self.wh.code, rack: rack, bay: bay, code: self.wh.code + '-' + rack + '-BY' + pad(bay) });
      }
    });
    svg.addEventListener('mousemove', function (e) { if (!drag) self._tip(e); });
    svg.addEventListener('mouseleave', function () { self.tip.style.display = 'none'; });
    svg.setAttribute('tabindex', '0'); svg.setAttribute('role', 'application'); svg.setAttribute('aria-label', 'Warehouse map. Arrow keys move, plus and minus zoom, 0 fits the screen.');
    svg.addEventListener('keydown', function (e) {                                       // keyboard: arrows pan, + / - zoom, 0 fit
      var v = self.view, k = e.key, step = v.w * .1;
      if (k === 'Escape') { if (self.driving) self.stopDrive(); else self.clearSelection(); return; }
      if (self.driving && (k === '+' || k === '=' || k === '-' || k === '_')) { self.driveViewM = Math.max(12, Math.min(150, self.driveViewM * (k === '+' || k === '=' ? .8 : 1.25))); e.preventDefault(); return; }
      if (k === '+' || k === '=') self._zoom(.8); else if (k === '-' || k === '_') self._zoom(1.25); else if (k === '0') self.fit();
      else if (k === 'ArrowLeft') { self.view = { x: v.x - step, y: v.y, w: v.w }; self._apply(); } else if (k === 'ArrowRight') { self.view = { x: v.x + step, y: v.y, w: v.w }; self._apply(); }
      else if (k === 'ArrowUp') { self.view = { x: v.x, y: v.y - step, w: v.w }; self._apply(); } else if (k === 'ArrowDown') { self.view = { x: v.x, y: v.y + step, w: v.w }; self._apply(); }
      else return;
      e.preventDefault();
    });
  };

  /* ---------- navigation: select a marker, route line, next pick, drive mode ---------- */
  var KIND_ALIAS = { employee: 'employee', employees: 'employee', worker: 'employee', workers: 'employee', forklift: 'forklift', forklifts: 'forklift', robot: 'robot', robots: 'robot', agv: 'robot' };
  P._kindOf = function (row, k) { return k === 'w' ? 'employee' : row && row.type === 'agv' ? 'robot' : 'forklift'; };
  P._allowed = function (opt, kind) {
    var v = this.nav[opt]; if (v === true || v === 'all' || v === '*') return true; if (!v) return false;
    var list = Array.isArray(v) ? v : [v]; return list.some(function (x) { return KIND_ALIAS[String(x).toLowerCase()] === kind; });
  };
  P._selRow = function () {
    if (!this.sel || !this.live) return null;
    var list = this.sel.k === 'w' ? this.live.workers : this.live.vehicles, id = this.sel.id;
    var r = (list || []).filter(function (x) { return String(x.id) === String(id); })[0]; return r ? Object.assign({ _kind: this._kindOf(r, this.sel.k) }, r) : null;
  };
  /* enable / disable per kind: map.setNavigation({ routeLine: 'forklift', drive: ['employee', 'robot'] }) */
  P.setNavigation = function (o) { o = o || {}; if (o.driveCamera) this.driveCamera = o.driveCamera === 'oblique' ? 'oblique' : 'perspective'; if (o.driveTilt != null || o.driveCamera) { if (o.driveTilt != null) this.driveTilt = Math.max(0, Math.min(70, +o.driveTilt)); if (this.driving) { this._driveLayout(false); this._driveLayout(true); } } if (o.voice != null) { this.voiceOn = !!o.voice; if (!this.voiceOn) this._say(null); if (this.driving) this._driveCards(this._selRow(), true); } if (o.voiceLang) this.voiceLang = o.voiceLang; if (o.voiceGender) this.voiceGender = o.voiceGender === 'male' ? 'male' : 'female'; if (o.voiceName !== undefined) this.voiceName = o.voiceName; if (this.driving) this._driveCards(this._selRow(), true); var nv = {}; if (o.routeLine !== undefined) nv.routeLine = o.routeLine; if (o.drive !== undefined) nv.drive = o.drive; if (o.pickCard !== undefined) nv.pickCard = o.pickCard; if (o.unit !== undefined) { this.unitId = o.unit == null ? null : String(o.unit); this._engaged = null; } if (o.autoDrive !== undefined) this.autoDrive = !!o.autoDrive; Object.assign(this.nav, nv); if (this.sel) { var r = this._selRow(); if (!r || (!this._allowed('routeLine', r._kind) && !this._allowed('drive', r._kind))) this.clearSelection(); else this._navUpdate(true); } if (this.driving && this.sel) { var r2 = this._selRow(); if (!r2 || !this._allowed('drive', r2._kind)) this.stopDrive(); } return this; };
  P.select = function (id, k) {
    var kk = k || (this.live && (this.live.workers || []).some(function (x) { return String(x.id) === String(id); }) && !(this.live.vehicles || []).some(function (x) { return String(x.id) === String(id); }) ? 'w' : 'v');
    var prev = this.sel; this.sel = { id: String(id), k: kk }; var r = this._selRow();
    if (!r || (!this._allowed('routeLine', r._kind) && !this._allowed('drive', r._kind))) { this.sel = prev; return this; }
    this._markSel(); this._navUpdate(true); this._emit('select', r); return this;
  };
  P.clearSelection = function () { if (this.driving) this.stopDrive(); this.sel = null; this._markSel(); this._navUpdate(true); this._emit('select', null); return this; };
  P._markSel = function () { var self = this; Object.keys(this.ents).forEach(function (k) { self.ents[k].g.classList.toggle('sel', !!self.sel && k === self.sel.k + self.sel.id); }); };
  P._navUpdate = function (force) {
    if (!this.sel) { this._pickCard(null); if (this.navEl) this.navEl.style.display = 'none'; if (this.gRoute) this.gRoute.innerHTML = ''; this.routeScalers = []; return; }
    var r = this._selRow();
    if (!r) { this.clearSelection(); return; }
    this._markSel();
    this._drawRoute(r); this._hud(r); this._pickCard(r); if (this.driving) this._driveCards(r);
  };
  P._drawRoute = function (r) {
    var g = this.gRoute; if (!g) return; g.innerHTML = ''; this.routeScalers = [];
    if (!this._allowed('routeLine', r._kind)) return;
    var pts = r.route; if (pts && pts.length > 1) { var d = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join('L'); mk('path', { 'class': 'wm-ns wm-route-c', d: d }, g); mk('path', { 'class': 'wm-ns wm-route', d: d }, g); }
    var stops = [r.next].concat(r.queue || []).filter(Boolean), self = this, key = r.id + ':' + (r.next ? r.next.id : '-');
    if (!this._rstart || this._rstart.key !== key) this._rstart = pts && pts.length ? { key: key, p: pts[0] } : null;          // where this leg began
    var FLAG = 'M-4 6V-6M-4 -5h8l-2 3 2 3h-8';
    function dot(x, y, fill, glyph) {
      var gg = mk('g', { transform: 'translate(' + x + ',' + y + ')' }, g), sc = mk('g', {}, gg); self.routeScalers.push(sc);
      mk('circle', { r: 11, fill: fill, stroke: '#fff', 'stroke-width': 3 }, sc);
      if (glyph === 'flag') mk('path', { d: FLAG, fill: 'none', stroke: '#fff', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sc);
      else { var t = mk('text', { y: 4, 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle', fill: '#fff', 'pointer-events': 'none' }, sc); t.textContent = glyph; }
    }
    if (this._rstart && stops.length) { var gs = mk('g', { transform: 'translate(' + this._rstart.p[0] + ',' + this._rstart.p[1] + ')' }, g), ss = mk('g', {}, gs); this.routeScalers.push(ss); mk('circle', { r: 7, fill: '#34a853', stroke: '#fff', 'stroke-width': 3 }, ss); }
    stops.forEach(function (st, i) { var last = i === stops.length - 1; dot(st.x, st.y, last ? '#ea4335' : (i ? '#7baaf7' : '#4285f4'), last ? 'flag' : String(i + 1)); });
    this._scaleMarkers();
  };
  var BIN_I = '<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></svg>';
  var PHONE_I = '<svg viewBox="0 0 24 24"><path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>', ROUTE_I = '<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/></svg>', DRIVE_I = '<svg viewBox="0 0 24 24"><path d="M12 3l7 17-7-4-7 4z"/></svg>';
  var telA = function (p) { return '<a href="tel:' + esc(String(p).replace(/[^+0-9]/g, '')) + '">' + esc(p) + '</a>'; };
  P._hud = function (r) {
    if (!this.navEl) { this.navEl = document.createElement('div'); this.navEl.className = 'wm-nav wm-ucard'; this.stage.appendChild(this.navEl); var self = this; this.navEl.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('nx')) self.clearSelection(); else if (b.classList.contains('drv')) { if (self.driving) self.stopDrive(); else self.drive(); } }; }
    var el = this.navEl, canDrive = this._allowed('drive', r._kind), kindName = r._kind === 'employee' ? 'Employee' : r._kind === 'robot' ? 'Robot' : 'Forklift';
    var who = r.operator || (r._kind === 'employee' ? r : null), n = r.queue ? r.queue.length : 0;
    var sub = kindName + ' ' + esc(r.code || r.id) + (r.role ? ' · ' + esc(r.role) : '') + (r.model ? ' · ' + esc(r.model) : '');
    var rows = '';
    if (r.next) rows += '<div class="pw nrow"><i>' + BIN_I + '</i><div><b>' + esc(r.next.item) + ' ×' + r.next.qty + '</b><small>' + esc(r.next.location) + (n ? ' · then ' + n + ' more' : '') + (r.next.orderNo ? ' · order ' + esc(r.next.orderNo) : '') + '</small></div></div>';
    else rows += '<div class="pw nrow"><i>' + BIN_I + '</i><div><b>' + (r.status === 'parked' ? 'Resting' : (r.task ? 'On the way' : 'No pick right now')) + '</b></div></div>';
    if (who && who.phone) rows += '<div class="pw"><i>' + PHONE_I + '</i><div><b>' + telA(who.phone) + '</b><small>' + (r.operator ? 'driver ' + esc(who.name) : esc(who.name || '')) + '</small></div></div>';
    if (r.distanceM != null || r.etaSeconds != null || r.carrying) rows += '<div class="pw"><i>' + ROUTE_I + '</i><div><b>' + [r.distanceM != null ? r.distanceM + ' m' : '', r.etaSeconds != null ? r.etaSeconds + ' s' : ''].filter(Boolean).join(' · ') + '</b><small>' + (r.carrying ? 'carrying ' + r.carrying + (r.carrying > 1 ? ' items' : ' item') : 'to the next stop') + '</small></div></div>';
    el.className = 'wm-nav wm-ucard' + (this.driving ? ' drive' : '');
    el.innerHTML = '<button class="nx" type="button" aria-label="Close">×</button><div class="ph"><div><div class="pt">' + esc(r.name || kindName + ' ' + r.id) + '</div><div class="ps">' + sub + '</div></div><div class="ch">' + (r.batch ? '<span class="bn">Batch ' + esc(r.batch.no) + '</span>' : '') + '<span class="st">' + esc(r.status || '') + '</span></div></div>' + rows +
      (canDrive ? '<button type="button" class="pa drv">' + (this.driving ? 'Exit drive' : 'Drive') + '</button>' : '');
    el.style.display = '';
  };
  /* drive mode (like Google Maps navigation): the camera follows the marker in 3D, the map turns so that it always drives "up",
     a dark card shows the next manoeuvre with an arrow, a bottom card shows arrival / time / distance, a side card shows the employee, and the directions can be spoken */
  var ARR = {
    straight: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    left: '<path d="M17 20v-8a4 4 0 0 0-4-4H6M9.5 4.5 6 8l3.5 3.5"/>',
    right: '<g transform="translate(24 0) scale(-1 1)"><path d="M17 20v-8a4 4 0 0 0-4-4H6M9.5 4.5 6 8l3.5 3.5"/></g>',
    slightleft: '<g transform="rotate(-38 12 12)"><path d="M12 20V5M6 11l6-6 6 6"/></g>',
    slightright: '<g transform="rotate(38 12 12)"><path d="M12 20V5M6 11l6-6 6 6"/></g>',
    sharpleft: '<g transform="rotate(-140 12 12)"><path d="M12 20V5M6 11l6-6 6 6"/></g>',
    sharpright: '<g transform="rotate(140 12 12)"><path d="M12 20V5M6 11l6-6 6 6"/></g>',
    uturn: '<path d="M7 20V10a5 5 0 0 1 10 0v2M13.5 9.5 17 13l3.5-3.5"/>',
    arrive: '<path d="M6 21V4M6 5h11l-2.5 4 2.5 4H6"/>',
    wait: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
  };
  var svgi = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ARR[k] + '</svg>'; };
  var WOMAN_I = '<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.6"/><path d="M12 9.5l-4.5 8h9zM10 17.5V22M14 17.5V22"/></svg>', MAN_I = '<svg viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="2.6"/><path d="M8 21v-7a4 4 0 0 1 8 0v7M12 14v7"/></svg>';
  var SPK_ON = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var SPK_OFF = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  var fmtD = function (m) { return m >= 1000 ? (m / 1000).toFixed(1) + ' km' : (m > 20 ? Math.round(m / 5) * 5 : Math.round(m)) + ' m'; };
  var head = function (a, b) { return (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180 / Math.PI + 360) % 360; };
  /* from the route line and the current position: the distance to the next turn and what kind of turn it is */
  P._guide = function (r, px, py) {
    var pts = r.route; if (!pts || pts.length < 2) return null; var best = null, i;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1e-9, t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2)), qx = a[0] + dx * t, qy = a[1] + dy * t, dd = Math.hypot(px - qx, py - qy);
      if (!best || dd < best.d) best = { d: dd, i: i, q: [qx, qy] };
    }
    var raw = [best.q].concat(pts.slice(best.i + 1)), c = [raw[0]];
    raw.forEach(function (p, k) { if (k && Math.hypot(p[0] - c[c.length - 1][0], p[1] - c[c.length - 1][1]) > .05) c.push(p); });
    var total = 0, acc = 0, man = null, k;
    for (k = 1; k < c.length; k++) total += Math.hypot(c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]);
    for (k = 1; k < c.length - 1; k++) {
      acc += Math.hypot(c[k][0] - c[k - 1][0], c[k][1] - c[k - 1][1]);
      var df = ((head(c[k], c[k + 1]) - head(c[k - 1], c[k]) + 540) % 360) - 180;
      if (Math.abs(df) >= 28) { man = { dist: acc, turn: df, at: c[k] }; break; }
    }
    var type = 'straight', dist = total;
    if (man) { var m = Math.abs(man.turn), side = man.turn < 0 ? 'left' : 'right'; dist = man.dist; type = m < 60 ? 'slight' + side : m < 125 ? side : m < 165 ? 'sharp' + side : 'uturn'; }
    if (r.next && Math.hypot(px - r.next.x, py - r.next.y) < 4.5) { type = 'arrive'; dist = Math.hypot(px - r.next.x, py - r.next.y); }
    else if (!man && total < 6) type = 'arrive';
    return { remaining: total, dist: dist, type: type, at: man ? man.at : null };
  };
  var SAY = { straight: 'Continue straight', slightleft: 'Turn gently to the left', slightright: 'Turn gently to the right', left: 'Turn left', right: 'Turn right', sharpleft: 'Turn sharply to the left', sharpright: 'Turn sharply to the right', uturn: 'Make a U-turn' };
  /* spoken directions. Browsers only allow speech after the user has tapped or clicked the page once: until then the message waits and the top card says "tap anywhere";
     the first tap unlocks it and the waiting message is spoken. A woman or a man voice is chosen from the voices of the device (voiceGender, voiceLang, voiceName). */
  var FEM = /female|woman|zira|samantha|susan|hazel|aria|jenny|karen|moira|tessa|victoria|fiona|allison|ava\b|serena|emma|catherine|libby|sonia|natasha|heera|joanna|kendra|salli|ivy|amy|nicole|veena|zoe/i;
  var MAL = /(^|[\s-])male\b|david|mark\b|daniel|george|alex\b|fred\b|james|guy\b|ryan|tom\b|rishi|oliver|thomas|matthew|joey|justin|brian|russell|arthur|rocko|eddy/i;
  P._pickVoice = function () {
    var ss = window.speechSynthesis, vs = ss && ss.getVoices ? ss.getVoices() : [], base = String(this.voiceLang || 'en-US').toLowerCase().split('-')[0], i;
    if (this.voiceName) for (i = 0; i < vs.length; i++) if (vs[i].name === this.voiceName) return { voice: vs[i], pitch: 1 };
    var inLang = vs.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(base) === 0; }), female = this.voiceGender !== 'male', want = female ? FEM : MAL, avoid = female ? MAL : FEM;
    var hit = inLang.filter(function (v) { return want.test(v.name) && !avoid.test(v.name); })[0] || inLang.filter(function (v) { return want.test(v.name); })[0];
    return hit ? { voice: hit, pitch: 1 } : { voice: inLang[0] || null, pitch: female ? 1.35 : .75 };      // no named voice of that gender on this device: shift the pitch of the default one
  };
  P._unlockVoice = function () {
    var self = this; if (this._unlockBound) return; this._unlockBound = function () {
      self._unlocked = true; ['pointerdown', 'keydown', 'touchend', 'click'].forEach(function (e) { document.removeEventListener(e, self._unlockBound, true); });
      try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); } catch (e) {}
      self._needTap = false; self._unlockBound = null; if (self._pending) { var t = self._pending; self._pending = null; self._speak(t); } if (self.driving) self._driveCards(self._selRow(), true);
    };
    ['pointerdown', 'keydown', 'touchend', 'click'].forEach(function (e) { document.addEventListener(e, self._unlockBound, true); });
  };
  P._speak = function (text) {
    var self = this, ss = window.speechSynthesis; try {
      ss.cancel(); var u = new SpeechSynthesisUtterance(text), pv = this._pickVoice(); u.lang = this.voiceLang; if (pv.voice) { u.voice = pv.voice; u.lang = pv.voice.lang; } u.pitch = pv.pitch; u.rate = 1; u.volume = 1;
      u.onerror = function (e) { if (e && e.error === 'not-allowed') { self._unlocked = false; self._pending = text; self._needTap = true; self._unlockBound = null; self._unlockVoice(); if (self.driving) self._driveCards(self._selRow(), true); } };
      ss.speak(u); if (ss.paused) ss.resume(); this._lastSpoken = text;
    } catch (e) {}
  };
  P._say = function (text) {
    var ss = window.speechSynthesis; if (!ss) return;
    if (text == null) { try { ss.cancel(); } catch (e) {} this._pending = null; return; }
    if (!this.voiceOn) return;
    if (!this._unlocked && navigator.userActivation && navigator.userActivation.hasBeenActive) this._unlocked = true;      // the user already tapped this page
    if (!this._unlocked) { this._pending = text; this._needTap = true; this._unlockVoice(); if (this.driving) this._driveCards(this._selRow(), true); return; }
    this._speak(text);
  };
  P._announce = function (g, r) {
    var d = this.driving; if (!d || !r) return; var nid = r.next ? r.next.id : null, loc = function (x) { return String(x || '').replace(/-/g, ' '); };
    if (d.nid !== nid) {
      var first = d.nid === undefined; d.nid = nid; d.said = {}; d.total = g ? g.remaining : 0;
      if (nid) this._say((first ? 'Navigation started. ' : 'Picked. ') + 'Next pick: ' + r.next.item + ', quantity ' + r.next.qty + ', at ' + loc(r.next.location) + '.');
      else this._say(first ? 'Navigation started. No pick right now.' : 'All items picked. Head to the gate.');
    }
    if (!g || !nid) return;
    if (g.type === 'arrive') { if (g.dist <= 6 && !d.said.arr) { d.said.arr = 1; this._say('You have arrived. Pick ' + r.next.item + ', quantity ' + r.next.qty + '.'); } return; }
    if (g.type === 'straight') return;
    var key = g.type + ':' + (g.at ? Math.round(g.at[0]) + ',' + Math.round(g.at[1]) : 'e');
    if (g.dist <= 70 && g.dist > 14 && !d.said[key + 'n']) { d.said[key + 'n'] = 1; this._say('In ' + Math.max(10, Math.round(g.dist / 10) * 10) + ' metres, ' + SAY[g.type].toLowerCase() + '.'); }
    if (g.dist <= 14 && !d.said[key + 'x']) { d.said[key + 'x'] = 1; this._say(SAY[g.type] + '.'); }
  };
  P._empCard = function (r) {
    var R = function (k, v) { return v == null || v === '' ? '' : '<div class="rw"><span>' + k + '</span><b>' + v + '</b></div>'; };
    var tel = function (p) { return p ? '<a href="tel:' + esc(String(p).replace(/[^+0-9]/g, '')) + '">' + esc(p) + '</a>' : ''; };
    if (r._kind === 'employee') return '<h4>' + esc(r.name || r.id) + '</h4><div class="sb">Employee ' + esc(r.code || r.id) + '</div>' + R('Role', esc(r.role)) + R('Shift', esc(r.shift)) + R('Mobile', tel(r.phone)) + R('Cart', r.cartCode ? esc(r.cartCode) : '');
    if (r._kind === 'robot') return '<h4>' + esc(r.name || r.id) + '</h4><div class="sb">Robot ' + esc(r.code || r.id) + (r.model ? ' · ' + esc(r.model) : '') + '</div>' + R('Battery', r.battery != null ? r.battery + '%' : '') + R('State', esc(r.fleetState)) + R('Mode', esc(r.mode));
    var o = r.operator;
    return '<h4>' + esc(r.name || r.id) + '</h4><div class="sb">Forklift ' + esc(r.code || r.id) + (r.model ? ' · ' + esc(r.model) : '') + '</div><div class="sec">Driver</div>' +
      (o ? '<h4>' + esc(o.name) + '</h4>' + R('Employee no.', esc(o.code)) + R('Role', esc(o.role)) + R('Shift', esc(o.shift)) + R('Mobile', tel(o.phone)) : '<div class="sb">none yet</div>');
  };
  P._driveCards = function (r, force) {
    var d = this.driving; if (!d || !r) return;
    if (!this.dEl) {
      var self = this, mkd = function (cls) { var e = document.createElement('div'); e.className = cls; self.stage.appendChild(e); return e; };
      this.dEl = { top: mkd('wm-dtop'), traf: mkd('wm-dtraf'), btn: mkd('wm-dbtns'), bot: mkd('wm-dbot'), emp: mkd('wm-demp') };
      this.dEl.btn.innerHTML = '<button type="button" class="dx" aria-label="Exit drive"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><button type="button" class="dv wm-dvoice" aria-label="Voice on or off"></button><button type="button" class="dg wm-dvoice" aria-label="Woman or man voice"></button><button type="button" class="dp" aria-label="Zoom in"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button><button type="button" class="dm" aria-label="Zoom out"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>';
      this.dEl.btn.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.classList.contains('dx')) self.stopDrive(); else if (b.classList.contains('dv')) { self.voiceOn = !self.voiceOn; if (!self.voiceOn) self._say(null); self._driveCards(self._selRow(), true); self._emit('voice', { on: self.voiceOn, gender: self.voiceGender }); } else if (b.classList.contains('dg')) { self.voiceGender = self.voiceGender === 'male' ? 'female' : 'male'; self.voiceOn = true; self._say(self.voiceGender === 'male' ? 'Man voice.' : 'Woman voice.'); self._driveCards(self._selRow(), true); self._emit('voice', { on: true, gender: self.voiceGender }); } else if (b.classList.contains('dp')) self.driveViewM = Math.max(12, self.driveViewM / 1.25); else if (b.classList.contains('dm')) self.driveViewM = Math.min(150, self.driveViewM * 1.25); };
    }
    var E = this.dEl, v = this.driving, px = v.px != null ? v.px : r.x, py = v.py != null ? v.py : r.y, g = this._guide(r, px, py);
    this._announce(g, r);
    var type = g ? g.type : (r.next ? 'wait' : 'wait'), text, dd = '', sub = '';
    if (!g && !r.next) { text = r.status === 'parked' ? 'Resting' : 'No pick right now'; }
    else if (!g) { text = 'Waiting for the route'; }
    else if (type === 'arrive') { text = 'Pick ' + (r.next ? esc(r.next.item) + ' ×' + r.next.qty : 'here'); dd = fmtD(g.dist); sub = r.next ? esc(r.next.location) : ''; }
    else { text = SAY[type]; dd = fmtD(g.dist); sub = r.next ? 'to ' + esc(r.next.item) + ' ×' + r.next.qty + ' · ' + esc(r.next.location) : ''; }
    var hd = v.mh != null ? v.mh : (r.heading != null ? r.heading : null), tf = this._traffic(r, px, py, hd);
    if (tf) { var sec = Math.max(2, Math.round(tf.d / ((r._kind === 'employee' ? 1.4 : 2.8)))); tf.text = 'Slow down - ' + tf.kind + ' ahead, ' + Math.round(tf.d) + ' m'; v.tfAt = v.tfAt || {}; if (!v.tfAt[tf.name] || Date.now() - v.tfAt[tf.name] > 12000) { v.tfAt[tf.name] = Date.now(); this._say('Slow down. ' + tf.kind + ' ahead.'); } }
    var then = ''; if (r.batch && this.show.batchNumbers !== false) then = 'Batch ' + esc(r.batch.no) + ' · ' + Math.min(r.batch.size, (r.batch.done || 0) + 1) + ' of ' + r.batch.size + (r.queue && r.queue.length ? ' · ' : ''); if (r.queue && r.queue.length) then += 'Then ' + r.queue.length + ' more: ' + r.queue.slice(0, 2).map(function (q) { return esc(q.item); }).join(', ');
    var sig = [type, dd, text, sub, then, !!this._needTap].join('|'); if (force || v.sig !== sig) { v.sig = sig; E.top.innerHTML = '<div class="ic">' + svgi(type) + '</div><div class="tx">' + (dd ? '<div class="dd">' + dd + '</div>' : '') + '<div class="in">' + text + '</div>' + (sub ? '<div class="in" style="color:#9aa0a6;font-size:12px">' + sub + '</div>' : '') + (then ? '<div class="th">' + then + '</div>' : '') + (this._needTap && this.voiceOn ? '<div class="th">Tap anywhere to turn the voice on</div>' : '') + '</div>'; }
    var rem = g ? g.remaining : null, mps = (r.distanceM && r.etaSeconds) ? r.distanceM / r.etaSeconds : (r._kind === 'employee' ? 1.4 : 2.8), eta = rem != null ? rem / (mps || 1.4) : null;
    var arr = eta != null ? new Date(Date.now() + eta * 1000) : null, hh = arr ? ('0' + arr.getHours()).slice(-2) + ':' + ('0' + arr.getMinutes()).slice(-2) : '--:--';
    var t2 = eta == null ? ['-', 'Min'] : eta < 90 ? [Math.round(eta), 'Sec'] : [Math.round(eta / 60), 'Min'], t3 = rem == null ? ['-', 'm'] : rem >= 1000 ? [(rem / 1000).toFixed(1), 'km'] : [Math.round(rem), 'm'];
    var pct = rem != null && v.total > 0 ? Math.max(0, Math.min(1, 1 - rem / v.total)) : 0, sig2 = [hh, t2[0], t2[1], t3[0], Math.round(pct * 50)].join('|');
    if (force || v.sig2 !== sig2) { v.sig2 = sig2; E.bot.innerHTML = '<div class="t3"><div><b>' + hh + '</b><span>Arrival</span></div><div><b>' + t2[0] + '</b><span>' + t2[1] + '</span></div><div><b>' + t3[0] + '</b><span>' + t3[1] + '</span></div></div><div class="pr"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/></svg><div class="bar"><i style="width:' + (pct * 100).toFixed(1) + '%"></i><u style="left:' + (pct * 100).toFixed(1) + '%"></u></div><svg viewBox="0 0 24 24"><path d="M6 21V4M6 5h11l-2.5 4 2.5 4H6"/></svg></div>'; }
    var gb = E.btn.querySelector('.dg'); if (gb && (force || v.vg !== this.voiceGender)) { v.vg = this.voiceGender; gb.innerHTML = this.voiceGender === 'male' ? MAN_I : WOMAN_I; gb.title = this.voiceGender === 'male' ? 'Man voice (tap for woman)' : 'Woman voice (tap for man)'; }
    var vb = E.btn.querySelector('.dv'); if (vb && (force || v.vo !== this.voiceOn)) { v.vo = this.voiceOn; vb.innerHTML = this.voiceOn ? SPK_ON : SPK_OFF; vb.classList.toggle('off', !this.voiceOn); vb.title = this.voiceOn ? 'Voice on' : 'Voice off'; }
    var sg = r.id + '|' + (r.operator ? r.operator.code : '') + '|' + (r.phone || '') + '|' + (r.cartCode || '') + '|' + (r.battery || ''); if (force || v.sg !== sg) { v.sg = sg; E.emp.innerHTML = this._empCard(r); }
    var tfs = tf ? 'w|' + tf.text : 'o'; if (force || v.tfs !== tfs) { v.tfs = tfs; E.traf.className = 'wm-dtraf ' + (tf ? 'warn' : 'ok'); E.traf.innerHTML = tf ? '<i><svg viewBox="0 0 24 24"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"/></svg></i><div><b>Slow down</b><span>' + esc(tf.kind) + ' ahead · ' + Math.round(tf.d) + ' m</span></div>' : '<i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><div><b>Road clear</b><span>No one ahead</span></div>'; }
    ['top', 'traf', 'btn', 'bot', 'emp'].forEach(function (k) { E[k].style.display = ''; });
    var tb = E.top.offsetTop + E.top.offsetHeight + 8; E.traf.style.top = tb + 'px'; if (window.innerWidth > 560) E.emp.style.top = (tb + E.traf.offsetHeight + 8) + 'px';
  };
  P._driveCardsHide = function () { if (this.dEl) { var E = this.dEl; ['top', 'traf', 'btn', 'bot', 'emp'].forEach(function (k) { E[k].style.display = 'none'; }); } };
  /* the screen of ONE unit: map.setNavigation({ unit: 'E7' }) or mount(el, { view: 'employee', unit: 'EMP-007' }) selects it and (autoDrive) starts drive mode */
  P._autoUnit = function (live) {
    if (!this.unitId) return; var id = this.unitId, hit = null, kind = 'v';
    (live.vehicles || []).forEach(function (v) { if (!hit && (String(v.id) === id || v.code === id || (v.operator && v.operator.code === id))) { hit = v; kind = 'v'; } });
    if (!hit) (live.workers || []).forEach(function (v) { if (!hit && (String(v.id) === id || v.code === id)) { hit = v; kind = 'w'; } });
    if (!hit) { this._engaged = null; return; }
    if (this._engaged === kind + hit.id) return;
    this._engaged = kind + hit.id; this.select(hit.id, kind);
    if (this.autoDrive && this.sel && this.sel.id === String(hit.id) && !this.driving) this.drive();
  };
  var GATE_I = '<svg viewBox="0 0 24 24"><path d="M5 20V5h9v15M14 20h5M10.5 12h.01"/></svg>';
  var mmss = function (ms) { var t = Math.max(0, Math.round(ms / 1000)); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); };
  /* the pick card (bottom): the next item, where it is, what comes after it, and a "Picked" button that tells your backend */
  P._pickCard = function (r) {
    var ok = r && this._allowed('pickCard', r._kind) && r.next && this.show.pickCard !== false, el = this.pcEl;
    this.wrap.classList.toggle('pc', !!ok); if (!ok) { if (el) el.style.display = 'none'; return; }
    var self = this, p = r.next, n = 1 + (r.queue ? r.queue.length : 0);
    if (!el) {
      el = this.pcEl = document.createElement('div'); el.className = 'wm-pcard wm-ucard'; this.stage.appendChild(el);
      el.onclick = function (ev) { var b = ev.target.closest('button'); if (!b || b.disabled) return; if (b.classList.contains('nx')) self.clearSelection(); else if (b.classList.contains('drv')) { if (self.driving) self.stopDrive(); else self.drive(); } else if (b.classList.contains('pa')) self._doPicked(); };
      this._pcTimer = setInterval(function () { var s = self.pcEl && self.pcEl.querySelector('.pa span'); if (s && self._pcT && self._pcCur) s.textContent = mmss(Date.now() - self._pcT[self._pcCur]); }, 1000);
    }
    this._pcT = this._pcT || {}; if (!this._pcT[p.id]) this._pcT[p.id] = Date.now(); this._pcCur = p.id;
    var q0 = r.queue && r.queue[0], cd = this._allowed('drive', r._kind), who = r.operator || (r._kind === 'employee' ? r : null), sig = [p.id, n, r.id, q0 ? q0.id : '', cd, who && who.phone, r.batch && r.batch.no, r.batch && r.batch.done, p.orderNo].join('|');
    if (el._sig !== sig) {
      el._sig = sig;
      el.innerHTML = '<button class="nx" type="button" aria-label="Close">×</button><div class="ph"><div><div class="pt">' + esc(p.item) + ' ×' + p.qty + '</div><div class="ps">Pick ' + (r.batch ? Math.min(r.batch.size, (r.batch.done || 0) + 1) + ' of ' + r.batch.size : '1 of ' + n) + ' · ' + esc(r.name || r.id) + (p.orderNo ? ' · <span class="bn">order ' + esc(p.orderNo) + '</span>' : '') + (who && who.phone ? ' · ' + telA(who.phone) : '') + '</div></div><div class="ch"><span>Qty ' + p.qty + '</span>' + (r.batch ? '<span class="bn">Batch ' + esc(r.batch.no) + '</span>' : '<span>' + n + (n > 1 ? ' items' : ' item') + '</span>') + '</div></div>' +
        '<div class="pw"><i>' + BIN_I + '</i><div><b>' + esc(p.location) + '</b><small>' + esc(p.sku || '') + (r.distanceM != null ? ' · ' + r.distanceM + ' m away' : '') + '</small></div></div><div class="pc"></div>' +
        '<div class="pw"><i>' + GATE_I + '</i><div><b>' + (q0 ? esc(q0.item) + ' ×' + q0.qty : 'Outbound gate') + '</b><small>' + (q0 ? esc(q0.location) : 'after the last pick') + '</small></div></div>' +
        '<div class="row2"><button type="button" class="pa">Picked<span>' + mmss(Date.now() - this._pcT[p.id]) + '</span></button>' + (cd ? '<button type="button" class="dr drv" aria-label="Drive">' + DRIVE_I + '</button>' : '') + '</div>';
    }
    el.style.display = '';
  };
  P._doPicked = function () {
    var r = this._selRow(); if (!r || !r.next) return; var self = this, b = this.pcEl && this.pcEl.querySelector('.pa');
    var pack = { id: r.next.id, sku: r.next.sku, item: r.next.item, qty: r.next.qty, location: r.next.location, orderNo: r.next.orderNo || null, batchNo: (r.batch && r.batch.no) || r.next.batchNo || null, warehouse: this.wh.code, entityId: r.id, kind: r._kind, code: r.code || null, name: r.name || null, at: new Date().toISOString() };
    if (b) { b.disabled = true; b.firstChild.textContent = 'Sending...'; }
    this._emit('picked', pack);                                                  // map.on('picked', pack => ...)
    var done = function (res) { if (b) { b.classList.toggle('ok', !!res.ok); b.firstChild.textContent = res.ok ? 'Done' : 'Picked'; b.disabled = !!res.ok; setTimeout(function () { if (b) { b.disabled = false; b.classList.remove('ok'); } }, 1200); } self._emit('pickresult', Object.assign({ pick: pack }, res)); };
    if (!this.pickPost || !this._p) { done({ ok: true, status: 0, json: null, posted: false }); return; }
    fetch(this._p.base + '/api/picks/picked', { method: 'POST', headers: this.hdrs, body: JSON.stringify({ warehouse: this.wh.code, id: pack.id, entityId: pack.entityId }) })
      .then(function (x) { return x.json().catch(function () { return null; }).then(function (j) { done({ ok: x.ok, status: x.status, json: j, posted: true }); }); })
      .catch(function (e) { done({ ok: false, status: 0, json: { error: String(e) }, posted: true }); });
  };
  /* traffic: is somebody in front of the driven unit on its road? */
  P._traffic = function (r, px, py, hd) {
    if (this.show.trafficWarning === false || hd == null || !this.live) return null;
    var best = null, rad = hd * Math.PI / 180, fx = Math.sin(rad), fy = -Math.cos(rad), self = this;
    [['v', this.live.vehicles], ['w', this.live.workers]].forEach(function (a) {
      (a[1] || []).forEach(function (o) {
        if (a[0] === self.sel.k && String(o.id) === String(r.id)) return; if (o.status === 'parked' || !isFinite(o.x)) return;
        if (r._kind === 'employee' && a[0] === 'w') return;                      // an employee meeting an employee is no reason to slow down: only a forklift or robot (ahead of an employee, or an employee ahead of a forklift)
        var dx = o.x - px, dy = o.y - py, d = Math.hypot(dx, dy); if (d < .6 || d > 14) return;
        var along = dx * fx + dy * fy, lat = Math.abs(-dx * fy + dy * fx);
        if (along < 1 || lat > 2.6 || along / d < .8) return;
        if (o.heading != null) { var df = Math.abs(((o.heading - hd + 540) % 360) - 180); if (df > 120) return; }       // coming the other way on the other lane: not in the way
        if (!best || d < best.d) best = { d: d, name: o.name || (a[0] === 'w' ? 'Employee ' : 'Vehicle ') + o.id, kind: a[0] === 'w' ? 'Employee' : (o.type === 'agv' ? 'Robot' : 'Forklift') };
      });
    });
    return best;
  };
  P.drive = function (id, k) {
    if (id != null) this.select(id, k); var r = this._selRow(); if (!r || !this._allowed('drive', r._kind)) return this;
    if (this.driving) return this;
    this.driving = { id: this.sel.id, k: this.sel.k, last: null, t: performance.now(), nid: undefined, said: {}, total: 0 };
    this.navAngle = r.heading != null ? r.heading : 0; this.wrap.classList.add('drive'); this._driveLayout(true);
    var self = this; this._driveRaf = requestAnimationFrame(function f(t) { if (!self.driving) return; self._driveFrame(t); self._driveRaf = requestAnimationFrame(f); });
    this._emit('drive', true); this._navUpdate(true); this._driveCards(this._selRow(), true); return this;
  };
  P._driveLayout = function (on) {
    /* driveCamera 'perspective' (default): a real 3D camera like Google Maps; 'oblique': the tilt is a plain 2D squash, always razor sharp on any screen */
    var svg = this.svg, W = this.stage.clientWidth, H = this.stage.clientHeight, tilt = this.driveTilt, rad = tilt * Math.PI / 180, persp = this.driveCamera === 'perspective' && tilt > 0, cs = Math.cos(rad);
    var D, K = 1, Hh;
    if (persp) {      /* the turning plane must reach the top of the screen in EVERY direction: far side of the tilted screen, as seen from the camera, then a square around that radius */
      var f = 2200, sn = Math.sin(rad), ysTop = H / 2 + H * .18 - H * .1, den = cs - ysTop * sn / f, far = Math.min(3000, den > .05 ? ysTop / den : 3000), sFar = f / (f + far * sn);      /* beyond the plane the stage has the same ground colour, so the far edge cannot be seen; a thin haze (56 px) only softens the horizon */
      D = Math.min(3200, Math.max(Math.ceil(2.1 * Math.hypot((W / 2) / sFar, far)), Math.ceil(Math.hypot(W, H))));
    } else D = Math.ceil(Math.hypot(W, H / cs));
    Hh = Math.ceil(D * K);
    if (on) {
      this._driveD = D; this._driveK = K; svg.classList.add('drive'); svg.style.width = D + 'px'; svg.style.height = Hh + 'px'; svg.style.marginLeft = -D / 2 + 'px'; svg.style.marginTop = -Hh / 2 + 'px';
      svg.style.setProperty('--wm-tilt', tilt + 'deg'); svg.style.setProperty('--wm-cos', persp ? '1' : cs.toFixed(4)); svg.style.setProperty('--wm-sy', (1 / Math.cos((persp ? tilt * .72 : tilt) * Math.PI / 180)).toFixed(3)); svg.style.setProperty('--wm-shift', tilt > 0 ? Math.round(H * .18) + 'px' : '0px');
      this.wrap.classList.toggle('tilt', tilt > 0); this.wrap.classList.toggle('persp', persp); if (!this.haze) { this.haze = document.createElement('div'); this.haze.className = 'wm-haze'; this.stage.appendChild(this.haze); }
    } else { svg.classList.remove('drive'); svg.style.width = svg.style.height = svg.style.marginLeft = svg.style.marginTop = ''; ['--wm-rot', '--wm-tilt', '--wm-cos', '--wm-sy', '--wm-shift'].forEach(function (p) { svg.style.removeProperty(p); }); this.wrap.classList.remove('tilt'); this.wrap.classList.remove('persp'); }
  };
  P._driveFrame = function (t) {
    var d = this.driving, e = this.ents[d.k + d.id]; if (!e) return;
    var dt = Math.min(.1, (t - d.t) / 1000); d.t = t;
    var m = /matrix\(([^)]+)\)/.exec(getComputedStyle(e.g).transform), tx = e.x, ty = e.y; if (m) { var q = m[1].split(','); tx = parseFloat(q[4]); ty = parseFloat(q[5]); }
    var row = this._selRow(), target = null;
    if (d.last && Math.hypot(tx - d.last.x, ty - d.last.y) > .004) d.mh = (Math.atan2(tx - d.last.x, -(ty - d.last.y)) * 180 / Math.PI + 360) % 360;      // while it moves, the direction it really moves in
    target = d.mh != null ? d.mh : (row && row.heading != null ? row.heading : null);                                                              // before that, the heading from the data
    d.last = { x: tx, y: ty }; d.px = tx; d.py = ty;
    if (target != null) { var diff = ((target - this.navAngle + 540) % 360) - 180; this.navAngle += diff * Math.min(1, dt * 3); }
    var D = this._driveD, K = this._driveK || 1, W = this.stage.clientWidth, w = this.driveViewM * D / W;
    this.view = { x: tx - w / 2, y: ty - w / 2, w: w };
    this.svg.style.setProperty('--wm-rot', this.navAngle.toFixed(2) + 'deg');
    var sh = this.driveTilt > 0 ? Math.round(this.stage.clientHeight * (this.wrap.classList.contains('pc') ? .02 : .18)) : 0; if (d.sh !== sh) { d.sh = sh; this.svg.style.setProperty('--wm-shift', sh + 'px'); }      // with the pick card on screen the unit stays above it
    this.svg.setAttribute('viewBox', (tx - w / 2) + ' ' + (ty - w * K / 2) + ' ' + w + ' ' + (w * K));
    if (!d.tc || t - d.tc > 250) {
      d.tc = t; this._driveCards(row);
      var tx2 = this.svg.querySelectorAll('text:not(.wm-up)'); for (var q2 = 0; q2 < tx2.length; q2++) { if (!tx2[q2].closest('.wm-ent,.wm-routeg')) tx2[q2].setAttribute('class', (tx2[q2].getAttribute('class') || '') + ' wm-up'); }      // texts on the map stay upright when the map turns
    }
  };
  P.stopDrive = function () {
    if (!this.driving) return this;
    var W = this.stage.clientWidth, H = this.stage.clientHeight, D = this._driveD || W, v = this.view, cx = v.x + v.w / 2, cy = v.y + v.w / 2, nw = v.w * W / D;
    cancelAnimationFrame(this._driveRaf); this.driving = null; this._say(null); this._driveCardsHide(); this.wrap.classList.remove('drive'); this._driveLayout(false);
    this.view = { x: cx - nw / 2, y: cy - nw * H / W / 2, w: nw }; this._apply(); this.navAngle = 0;
    this._emit('drive', false); this._navUpdate(true); return this;
  };

  /* ---------- tooltip ---------- */
  P._tip = function (e) {
    var sh = this.show, t = e.target, html = null, info = null;
    if (sh.tooltip === false) return;
    if (t.classList && t.classList.contains('wm-bay')) {
      info = { kind: 'bay', warehouse: this.wh.code, rack: t.dataset.r, bay: +t.dataset.b, code: this.wh.code + '-' + t.dataset.r + '-BY' + pad(+t.dataset.b) };
      info.fill = this.fill[info.code] || null;
      html = this._bayTip(info);
    } else if (t.closest && t.closest('.wm-cartg') && sh.tipVehicles !== false) {
      var cid = t.closest('.wm-cartg').getAttribute('data-cart'), cd = (this.carts || []).filter(function (x) { return x.id === cid; })[0];
      if (cd) { info = { kind: 'cart', cart: cd }; html = this._cartTip(info); }
    } else if (t.closest && t.closest('.wm-rest') && sh.tipRestRoom !== false) {
      var rid = t.closest('.wm-rest').querySelector('.wm-restroom').getAttribute('data-id'), rmd = (this.wh.restRooms || []).filter(function (x) { return x.id === rid; })[0];
      if (rmd) { info = { kind: 'restRoom', room: rmd }; html = this._restTip(info); }
    } else if (t.closest && t.closest('.wm-gate')) {
      var gid = t.closest('.wm-gate').dataset.id, gd = this.wh.docks.filter(function (x) { return x.id === gid; })[0];
      var gl = ((this.live && this.live.gates) || []).filter(function (x) { return x.id === gid; })[0];
      if (sh.tipGates !== false) { info = { kind: 'gate', gate: gd, live: gl || null }; html = this._gateTip(info); }
    } else {
      var g = t.closest && t.closest('.wm-ent');
      if (g && this.live) {
        var id = g.getAttribute('data-id'), k = g.getAttribute('data-k');
        var list = k === 'w' ? this.live.workers : this.live.vehicles;
        var v = (list || []).filter(function (x) { return String(x.id) === id; })[0];
        if (v && sh.tipVehicles !== false) { info = { kind: k === 'w' ? 'worker' : 'vehicle', entity: v }; html = this._entTip(info); }
      }
    }
    if (html == null) { this.tip.style.display = 'none'; return; }
    if (typeof this.o.tooltip === 'function') html = this.o.tooltip(info, html) || html;
    var tip = this.tip; tip.innerHTML = html; tip.style.display = 'block';
    var r = this.stage.getBoundingClientRect(), x = e.clientX - r.left + 14, y = e.clientY - r.top + 14;
    if (x + tip.offsetWidth > r.width - 6) x = e.clientX - r.left - tip.offsetWidth - 14;
    if (y + tip.offsetHeight > r.height - 6) y = Math.max(6, r.height - tip.offsetHeight - 6);
    tip.style.left = Math.max(6, x) + 'px'; tip.style.top = y + 'px';
  };

  P._bayTip = function (i) {
    var sh = this.show, rack = this.wh.racks.filter(function (r) { return r.id === i.rack; })[0], tp = this.types[rack.type] || { name: rack.type };
    var f = i.fill, h = '<div class="h"><b>' + i.rack + ' · Bay ' + i.bay + '</b>';
    if (!f) return h + '</div><div class="s">' + i.code + '</div><div>Loading stock…</div>';
    var lv = level(f.q, f.cap), pct = f.cap ? Math.round(f.q / f.cap * 100) : 0, L = LEVELS[lv];
    h += '<span class="chip" style="background:' + L.chip + '">' + L.n + '</span></div>' +
      '<div class="s">' + i.code + ' · ' + esc(tp.name) + ' · ' + rack.bay.w + '×' + rack.bay.h + ' m</div>' +
      (sh.tipCapacity === false ? '' : '<div class="bar"><i style="width:' + pct + '%;background:' + L.c + '"></i></div>' +
      '<div class="r"><span>Items in stock</span><b>' + f.q + ' / ' + f.cap + ' (' + pct + '%)</b></div>' +
      '<div class="r"><span>Empty space (available)</span><b>' + (f.cap - f.q) + ' (' + (100 - pct) + '%)</b></div>' +
      '<div class="r"><span>Bins used</span><b>' + f.used + ' / ' + f.bins.length + '</b></div>');
    // mini bin grid: shelf S4 (top) .. S1, bins BN1 BN2
    var g = '<div class="bins">';
    for (var s = 4; s >= 1; s--) {
      var sa = f.bins[(s - 1) * 2] || [0, 1], sb = f.bins[(s - 1) * 2 + 1] || [0, 1], sl = level(sa[0] + sb[0], sa[1] + sb[1]);
      g += '<em class="sh" title="Shelf S' + s + ': ' + LEVELS[sl].n + '"><i style="background:' + LEVELS[sl].c + '"></i>S' + s + '</em>';
      for (var b = 1; b <= 2; b++) {
        var bn = f.bins[(s - 1) * 2 + (b - 1)] || [0, 1], bl = level(bn[0], bn[1]);
        g += '<div class="bn' + (bl === 'empty' ? ' e' : '') + '" style="background:' + LEVELS[bl].c + '"><span>' + (bn[5] ? bn[0] + '/' + bn[1] : 'empty') + '</span></div>';
      }
    }
    if (sh.tipBinGrid !== false) h += g + '</div>';
    var adj = f.adj > 0 ? '<b class="pos">+' + f.adj + '</b>' : f.adj < 0 ? '<b class="neg">' + f.adj + '</b>' : '<b>0</b>';
    if (sh.tipMovements !== false) h += '<div class="mv"><div><b>' + f.sold + '</b><span>Sold</span></div><div><b>' + f.ret + '</b><span>Returned</span></div><div>' + adj + '<span>Adjusted</span></div></div>';
    if (sh.tipItems === false) { /* items hidden */ } else if (f.items && f.items.length) {
      h += '<div class="it">' + f.items.map(function (x) { return '<div class="r"><span>' + esc(x[0]) + ' ' + esc(this.itemName[x[0]] || '') + '</span><b>' + x[1] + '</b></div>'; }, this).join('') + '</div>';
    } else h += '<div class="it" style="color:#8a929b">No items — whole bay is free.</div>';
    return h;
  };

  P._gateTip = function (i) {
    var d = i.gate, l = i.live, inb = d.type === 'inbound', closed = l ? l.status === 'closed' : d.status === 'closed', why = (l && l.reason) || d.closedReason;
    var stc = !l ? (d.status === 'closed' ? '#d6456b' : '#9a9a9a') : l.status === 'busy' ? '#e8912d' : l.status === 'closed' ? '#d6456b' : (inb ? '#5aa57f' : '#5b636e');
    var ago = l ? Math.max(0, Math.round((Date.now() - l.lastTs) / 60000)) : null;
    return '<div class="h"><b>' + esc(d.label) + ' · ' + (inb ? 'Inbound gate' : 'Outbound gate') + '</b><span class="chip" style="background:' + stc + '">' + (l ? esc(l.status) : closed ? 'closed' : 'no data') + '</span></div>' +
      '<div class="s">' + d.id + ' · ' + d.side + ' wall · x ' + d.center.x + ' m, y ' + d.center.y + ' m</div>' +
      (closed ? '<div class="it" style="border-top:0;padding-top:0;margin-top:0"><span style="color:#7a8594">Closed because</span><b style="display:block;margin-top:1px;color:#d6456b">' + esc(why || 'No reason given') + '</b></div>' : '') +
      (l ? '<div class="mv"><div><b>' + l.trucks + '</b><span>Trucks</span></div><div><b>' + l.pallets + '</b><span>' + (inb ? 'Received' : 'Loaded') + ' pallets</span></div><div><b>' + l.queue + '</b><span>Queue</span></div></div>' +
        '<div class="it"><div class="r"><span>Last event</span><b>' + (ago === 0 ? 'just now' : ago + ' min ago') + '</b></div></div>' : '<div>Waiting for live data…</div>') +
      '<div class="s" style="margin-top:4px;color:' + (inb ? '#5aa57f' : '#5b636e') + '">' + (inb ? 'Goods come IN here' : 'Goods go OUT here') + (closed ? ' · CLOSED' : '') + '</div>';
  };
  var row = function (k, v, cls) { return '<div class="r"><span>' + k + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</b></div>'; };
  P._cartTip = function (i) {
    var c = i.cart, t = c.task, used = c.status === 'in-use';
    return '<div class="h"><b>' + esc(c.name || 'Cart ' + c.id) + '</b><span class="chip" style="background:' + (used ? '#2b3a52' : '#9aa3ad') + '">' + (used ? 'in use' : 'in stand') + '</span></div>' +
      '<div class="s">hand cart (not a vehicle) · ' + esc(c.stand) + '</div>' +
      row('Cart no.', esc(c.code || c.id)) +
      row('Pushed by', c.user ? esc(c.userName || c.user) + (c.userCode ? ' (' + esc(c.userCode) + ')' : '') : 'nobody') +
      (t && used ? row('Item', esc(t.sku) + ' ' + esc(t.item)) + row('Quantity', t.qty) + row('Step', esc(t.step || (t.carrying ? 'Carrying to the gate' : 'Going to pick'))) : row('Load', 'Empty'));
  };
  /* rest room: where it is, how big, how many seats, who is resting now */
  P._restTip = function (i) {
    var r = i.room, live = this.live, n = live ? (live.workers || []).filter(function (x) { return x.status === 'parked'; }).length : null;
    var h = '<div class="h"><b>' + esc(r.name || 'Rest room') + '</b><span class="chip" style="background:#2b3a52">' + esc(r.id) + '</span></div><div class="s">' + esc(r.location || '') + '</div>';
    h += row('Size', r.w + ' × ' + r.h + ' m') + row('Area', (r.areaM2 || r.w * r.h) + ' m²') + row('Position (top-left)', 'x ' + r.x + ' m · y ' + r.y + ' m') + row('Door', 'x ' + r.door.x + ' m · y ' + r.door.y + ' m' + (r.doorSide ? ' (' + r.doorSide + ' side)' : ''));
    h += row('Seat spots', r.seats.length) + row('Capacity', (r.capacityEmployees || r.seats.length * 4) + ' employees');
    if (n != null) h += row('Resting now', n);
    return h;
  };
  /* employees show their name and details, forklifts and robots their number */
  P._entTip = function (i) {
    var v = i.entity, isW = i.kind === 'worker', isR = v.type === 'agv', t = v.task, al = (this.live.alerts || []).filter(function (a) { return String(a.vehicleId) === String(v.id); })[0];
    var kind = isW ? 'Employee' : isR ? 'Robot' : 'Forklift', title = v.name || kind + ' ' + v.id;
    var chip = al ? '#d6456b' : v.status === 'parked' || v.status === 'idle' ? '#9aa3ad' : v.status === 'waiting' ? '#e8912d' : '#2b3a52', stt = isW && v.status === 'parked' ? 'resting' : v.status || 'idle';
    var h = '<div class="h"><b>' + esc(title) + '</b><span class="chip" style="background:' + chip + '">' + (al ? 'Alert' : esc(stt)) + '</span></div>' +
      '<div class="s">' + kind + (v.code ? ' ' + esc(v.code) : '') + ' · x ' + v.x + ' m · y ' + v.y + ' m</div>';
    if (isW) h += row('Employee no.', esc(v.code || v.id)) + (v.role ? row('Role', esc(v.role)) : '') + (v.shift ? row('Shift', esc(v.shift)) : '') + (v.phone ? row('Mobile', esc(v.phone)) : '') + (v.cartCode ? row('Cart', esc(v.cartCode) + ' (pushing)') : row('Cart', 'none'));
    else h += row(kind + ' no.', v.number != null ? String(v.number).padStart(2, '0') : esc(v.id)) + row('Code', esc(v.code || v.id)) + (v.model ? row('Model', esc(v.model)) : '') +
      (!isR ? (v.operator ? row('Driver', esc(v.operator.name) + ' (' + esc(v.operator.code) + ')') + row('Role · shift', esc(v.operator.role) + ' · ' + esc(v.operator.shift)) + (v.operator.phone ? row('Mobile', esc(v.operator.phone)) : '') : (v.status === 'parked' ? row('Driver', 'none - parked; an employee comes from the rest room when there is work') : row('Driver', 'none', 'neg'))) : '');
    if (v.next && this.show.tipNextPick !== false) h += row('Next pick', esc(v.next.item) + ' ×' + v.next.qty) + row('Where', esc(v.next.location)) + ((v.queue && v.queue.length) ? row('Then', v.queue.length + ' more: ' + v.queue.map(function (q) { return esc(q.item); }).slice(0, 2).join(', ') + (v.queue.length > 2 ? ' ...' : '')) : '') + (v.etaSeconds != null ? row('Arrives in', v.etaSeconds + ' s · ' + v.distanceM + ' m') : '');
    if (v.batch && this.show.batchNumbers !== false) h += row('Batch', esc(v.batch.no) + ' · ' + Math.min(v.batch.size, (v.batch.done || 0) + 1) + ' of ' + v.batch.size);
    if ((v.next && v.next.orderNo) || v.order) h += row('Order', esc((v.next && v.next.orderNo) || v.order));
    if (v.carrying) h += row('Carrying', v.carrying + ' item' + (v.carrying > 1 ? 's' : ''));
    if (t) h += row('Item', esc(t.sku) + ' ' + esc(t.item)) + row('Quantity', t.qty) + row('Location', esc(t.location)) + row('Step', esc(t.step || (t.carrying ? 'Carrying to the gate' : v.status === 'picking' ? 'Picking now' : 'Going to pick')));
    else h += row('Load', isW && v.status === 'parked' ? 'Resting - waiting for work' : 'Empty') + (v.note ? row('Step', esc(v.note)) : '');
    if (v.battery != null) h += row('Battery', v.battery + '%');
    if (v.fleetState) h += row('State', esc(v.fleetState));
    if (v.mode) h += row('Mode', esc(v.mode));
    if (al) h += row('Alert', esc(al.msg), 'neg');
    return h;
  };

  /* ---------- warehouse render ---------- */
  P.setWarehouse = function (code) {
    var w = this.whs.filter(function (x) { return x.code === code; })[0];
    if (!w) throw new Error('Unknown warehouse ' + code);
    if (this.driving) this.stopDrive(); this.sel = null; if (this.navEl) this.navEl.style.display = 'none';
    var uiw = (this.o.data && this.o.data.uiByWarehouse || {})[code], self0 = this;           /* settings kept on the server for this warehouse (voice, camera ...), unless the page chose them */
    if (uiw) ['voiceGender', 'voiceLang', 'driveTilt', 'driveCamera'].forEach(function (k) { if (uiw[k] != null && self0.o[k] == null) self0[k] = k === 'driveTilt' ? +uiw[k] : uiw[k]; });
    if (uiw && uiw.voice != null && this.o.voice == null) this.voiceOn = !!uiw.voice;
    this.wh = w; this.ents = {}; this.live = null; this.fill = {}; this.cartEls = {}; this.gCarts = null;
    this.q('.wm-title').textContent = w.name;
    this.q('.wm-floor').textContent = w.floor;
    this._setSel(code); this._ddClose();
    this.q('.wm-nw').textContent = this.q('.wm-nv').textContent = this.q('.wm-na').textContent = '0';
    this.tip.style.display = 'none';
    this._render();
    this.fit();
  };

  P._render = function () {
    var w = this.wh, svg = this.svg, self = this;
    svg.innerHTML = '<defs><pattern id="wm-hatch" width=".5" height=".5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width=".5" height=".5" fill="#fff"/><line x1="0" y1="0" x2="0" y2=".5" stroke="#d6456b" stroke-width=".2"/></pattern></defs>';
    this.bays = {}; this.chargers = []; this.stationScalers = [];
    var g = mk('g', {}, svg);
    mk('path', { 'class': 'wm-ns wm-outline', d: rounded(w.outline, 1.6, true) }, g);
    (w.zones || []).forEach(function (z) {
      mk('rect', { 'class': 'wm-ns wm-zone z', x: z.x, y: z.y, width: z.w, height: z.h, rx: .4 }, g);
      var t = mk('text', { 'class': 'wm-zone', x: z.x + .8, y: z.y + 1.8, 'font-size': 1.2, fill: '#777' }, g); t.textContent = z.name;
    });
    w.racks.forEach(function (r) {       // staging strips beside pallet racks
      if (r.type !== 'pallet') return;
      mk('rect', { 'class': 'wm-staging', x: r.bounds.x1 - 2.6, y: r.bounds.y1, width: 2, height: r.size.h, rx: .3, fill: '#f7e8d0' }, g);
    });
    // parking areas (forklifts / robots): a spur from an aisle with slots on both sides
    this.slots = [];
    var gPk = mk('g', { 'class': 'wm-parking' }, g);
    (w.parking || []).forEach(function (pk) {
      mk('rect', { 'class': 'wm-ns wm-pkarea', x: pk.area.x, y: pk.area.y, width: pk.area.w, height: pk.area.h, rx: .4 }, gPk);
      var pt = mk('text', { x: pk.area.x + 1.0, y: pk.area.y + 1.45, 'font-size': .9, fill: '#6b7480', 'font-weight': 600, 'pointer-events': 'none' }, gPk); pt.textContent = 'P · ' + (pk.kind === 'forklift' ? 'Forklifts' : 'Robots') + ' (' + pk.slots.length + ')';
      pk.slots.forEach(function (sl) { var r = mk('rect', { 'class': 'wm-ns wm-slot', x: sl.x - sl.w / 2, y: sl.y - sl.h / 2, width: sl.w, height: sl.h, rx: .4 }, gPk); self.slots.push({ el: r, x: sl.x, y: sl.y }); });
    });
    // rest rooms: where the employees wait when there is no work (a road leads to the door)
    var gRest = mk('g', { 'class': 'wm-rest' }, g);
    (w.restRooms || []).forEach(function (rm) {
      mk('rect', { 'class': 'wm-ns wm-restroom', 'data-id': rm.id, x: rm.x, y: rm.y, width: rm.w, height: rm.h, rx: .4 }, gRest);
      var rt = mk('text', { x: rm.x, y: rm.y - .5, 'font-size': .9, fill: '#5f7d6e', 'font-weight': 600, 'pointer-events': 'none' }, gRest); rt.textContent = 'Rest room · ' + rm.seats.length + ' seats';
      rm.seats.forEach(function (sl) { var r = mk('rect', { 'class': 'wm-ns wm-seat wm-slot', x: sl.x - sl.w / 2, y: sl.y - sl.h / 2, width: sl.w, height: sl.h, rx: .3 }, gRest); self.slots.push({ el: r, x: sl.x, y: sl.y }); });
    });
    // packing stations: tables near the outbound gates where picked orders are packed
    var gPackSt = mk('g', { 'class': 'wm-packst' }, g);
    (w.packStations || []).forEach(function (ps) {
      mk('rect', { 'class': 'wm-ns wm-pack', x: ps.x, y: ps.y, width: ps.w, height: ps.h, rx: .4 }, gPackSt);
      icon(gPackSt, 'package', ps.x + 1.5, ps.y + ps.h / 2, 2.0, '#5b636e');
      var pt2 = mk('text', { x: ps.x + 2.9, y: ps.y + ps.h / 2 + .35, 'font-size': .95, fill: '#5b636e', 'font-weight': 700, 'pointer-events': 'none' }, gPackSt); pt2.textContent = 'Packing';
    });
    // cart stands: small stores where employees keep hand carts, one cart after the other
    var gCs = mk('g', { 'class': 'wm-cstands' }, g);
    (w.cartStands || []).forEach(function (sd) {
      mk('rect', { 'class': 'wm-ns wm-csarea', x: sd.x, y: sd.y, width: sd.w, height: sd.h, rx: .3 }, gCs);
      sd.slots.forEach(function (sl) { mk('rect', { 'class': 'wm-ns wm-csslot', x: sl.x - sl.w / 2, y: sl.y - sl.h / 2, width: sl.w, height: sl.h, rx: .2 }, gCs); });
    });
    // aisles: every aisle is TWO one-way roads, 1 px each: go (solid) and come (dashed), right-hand traffic.
    // Where roads meet, the lines are cut back and joined with curved corners, so a side road merges into the main road.
    this.gLanes = mk('g', { 'class': 'wm-lanes' }, g);
    var off = this.laneOffset, RAD = 1.2, TRIM = off + RAD, net = roadNetwork(w.lanes), gs = this.leftHand ? -1 : 1, bends = [];      // gs: on which side of the road the go road lies
    net.nodes.forEach(function (nd) {
      if (nd.arms.length === 2 && Math.abs(nd.arms[0].dx * nd.arms[1].dx + nd.arms[0].dy * nd.arms[1].dy) < 1e-6) {           // a 90 degree bend: round the inside and the outside of the corner
        nd.arms.forEach(function (X) { X.trim['1'] = TRIM; X.trim['-1'] = TRIM; }); bends.push(nd); return;
      }
      nd.arms.forEach(function (A) {                          // a side with a road joining from that side is trimmed back for the curve
        if (nd.arms.length < 3) return;
        [1, -1].forEach(function (s) {
          var lx = -A.dy * s, ly = A.dx * s;
          var B = nd.arms.filter(function (o) { return o !== A && Math.abs(o.dx - lx) < 1e-6 && Math.abs(o.dy - ly) < 1e-6; })[0];
          if (B) { A.trim[s] = TRIM; A.corner = A.corner || {}; A.corner[s] = B; }
        });
      });
    });
    net.edges.forEach(function (e) {                          // straight parts of the go and come roads
      var nx = -e.uy, ny = e.ux;
      [['go', gs, gs, -gs], ['come', -gs, -gs, gs]].forEach(function (L) {
        var t0 = e.armA.trim[L[2]], t1 = e.armB.trim[L[3]], k = t0 + t1 > e.len - .3 ? Math.max(0, e.len - .3) / (t0 + t1) : 1; t0 *= k; t1 *= k;
        mk('line', { 'class': 'wm-ns wm-lane ' + L[0], x1: e.pa[0] + nx * off * L[1] + e.ux * t0, y1: e.pa[1] + ny * off * L[1] + e.uy * t0, x2: e.pb[0] + nx * off * L[1] - e.ux * t1, y2: e.pb[1] + ny * off * L[1] - e.uy * t1 }, self.gLanes);
      });
    });
    var done = {}, dots = {};
    net.nodes.forEach(function (nd) {
      var hasOpp = function (X) { return nd.arms.some(function (o) { return o !== X && Math.abs(o.dx + X.dx) < 1e-6 && Math.abs(o.dy + X.dy) < 1e-6; }); };
      if (nd.arms.length >= 3) dots[nd.key] = [nd.x, nd.y];
      var atGate = w.docks.some(function (d) { return nd.x >= d.x - .01 && nd.x <= d.x + d.w + .01 && nd.y >= d.y - .01 && nd.y <= d.y + d.h + .01; });
      if (nd.arms.length === 1 && !atGate) {                   // dead end (parking spur end): close the two roads with a rounded U-turn; at a gate the roads run straight into the gate box
        var A = nd.arms[0], cx = -A.dy, cy = A.dx;
        var ox = -A.dx * off * 1.333, oy = -A.dy * off * 1.333, q1 = [nd.x + cx * off, nd.y + cy * off], q2 = [nd.x - cx * off, nd.y - cy * off];      // outward, half a circle
        mk('path', { 'class': 'wm-ns wm-lane cap', d: 'M' + q1[0] + ' ' + q1[1] + 'C' + (q1[0] + ox) + ' ' + (q1[1] + oy) + ' ' + (q2[0] + ox) + ' ' + (q2[1] + oy) + ' ' + q2[0] + ' ' + q2[1] }, self.gLanes);
      }
      nd.arms.forEach(function (A) {                           // curved corners between the lines of two roads that meet at 90 degrees
        if (!A.corner) return;
        [1, -1].forEach(function (s) {
          var B = A.corner[s]; if (!B) return;
          var id = nd.key + '|' + Math.min(A.id, B.id) + '|' + Math.max(A.id, B.id); if (done[id]) return; done[id] = 1;
          var p1 = [nd.x + A.dx * TRIM + B.dx * off, nd.y + A.dy * TRIM + B.dy * off], p2 = [nd.x + B.dx * TRIM + A.dx * off, nd.y + B.dy * TRIM + A.dy * off], c = [nd.x + (A.dx + B.dx) * off, nd.y + (A.dy + B.dy) * off];
          var X = nd.arms.length === 3 && !hasOpp(B) ? B : A, sd = X === A ? s : [1, -1].filter(function (t) { return B.corner && B.corner[t] === A; })[0];      // a T junction follows the side road
          var isGo = (X.end === 'a') === (sd === gs);
          mk('path', { 'class': 'wm-ns wm-lane ' + (isGo ? 'go' : 'come'), d: 'M' + p1[0] + ' ' + p1[1] + 'Q' + c[0] + ' ' + c[1] + ' ' + p2[0] + ' ' + p2[1] }, self.gLanes);
        });
      });
    });
    bends.forEach(function (nd) {
      var A = nd.arms[0], B = nd.arms[1], nA = [-A.dy, A.dx], sA = nA[0] * B.dx + nA[1] * B.dy > 0 ? 1 : -1;
      var p1 = [nd.x + A.dx * TRIM + B.dx * off, nd.y + A.dy * TRIM + B.dy * off], p2 = [nd.x + B.dx * TRIM + A.dx * off, nd.y + B.dy * TRIM + A.dy * off], c = [nd.x + (A.dx + B.dx) * off, nd.y + (A.dy + B.dy) * off];
      mk('path', { 'class': 'wm-ns wm-lane ' + ((A.end === 'a') === (sA === gs) ? 'go' : 'come'), d: 'M' + p1[0] + ' ' + p1[1] + 'Q' + c[0] + ' ' + c[1] + ' ' + p2[0] + ' ' + p2[1] }, self.gLanes);          // inside of the bend
      var q1 = [nd.x + A.dx * TRIM - B.dx * off, nd.y + A.dy * TRIM - B.dy * off], q2 = [nd.x + B.dx * TRIM - A.dx * off, nd.y + B.dy * TRIM - A.dy * off], C = [nd.x + (A.dx + B.dx) * TRIM, nd.y + (A.dy + B.dy) * TRIM];
      var cross = (q1[0] - C[0]) * (q2[1] - C[1]) - (q1[1] - C[1]) * (q2[0] - C[0]);
      mk('path', { 'class': 'wm-ns wm-lane ' + ((A.end === 'a') === (-sA === gs) ? 'go' : 'come'), d: 'M' + q1[0] + ' ' + q1[1] + 'A' + (TRIM + off) + ' ' + (TRIM + off) + ' 0 0 ' + (cross > 0 ? 1 : 0) + ' ' + q2[0] + ' ' + q2[1] }, self.gLanes);   // outside of the bend (concentric)
    });
    Object.keys(dots).forEach(function (k) { mk('circle', { cx: dots[k][0], cy: dots[k][1], r: .28, fill: '#6dbf94' }, self.gLanes); });
    // inbound / outbound gates (3 or 5 each, on different walls)
    this.gates = {};
    w.docks.forEach(function (d) {
      var inb = d.type === 'inbound', col = inb ? '#5aa57f' : '#5b636e';       // IN = soft green, OUT = soft slate (border, icon and text only; the background stays white)
      var gg = mk('g', { 'class': 'wm-gate' }, g); gg.dataset.id = d.id;
      var hz = d.side === 'left' || d.side === 'right', wc = hz ? d.center.y : d.center.x, edge = d.side === 'left' ? d.x : d.side === 'right' ? d.x + d.w : d.side === 'top' ? d.y : d.y + d.h;
      var P2 = function (a, b) { return hz ? [a, b] : [b, a]; };               // (along-wall-axis value, across value) -> [x, y]
      var o1 = P2(d.wall, wc - d.h / 2 * (hz ? 1 : 0) - (hz ? 0 : d.w / 2) + 1.2), o2 = P2(d.wall, wc + (hz ? d.h : d.w) / 2 - 1.2);
      mk('line', { 'class': 'wm-ns wm-opening', x1: o1[0], y1: o1[1], x2: o2[0], y2: o2[1], stroke: '#fff', 'stroke-width': 4 }, gg);      // door opening in the wall
      [o1, o2].forEach(function (q) { mk('line', { 'class': 'wm-ns wm-tick', x1: hz ? q[0] - .6 : q[0], y1: hz ? q[1] : q[1] - .6, x2: hz ? q[0] + .6 : q[0], y2: hz ? q[1] : q[1] + .6, stroke: '#cfd3d9', 'stroke-width': 1 }, gg); });
      var c1 = hz ? [edge, wc] : [wc, edge], c2 = hz ? [d.wall, wc] : [wc, d.wall];
      mk('rect', { 'class': 'wm-ns wm-gbox', x: d.x, y: d.y, width: d.w, height: d.h, rx: .4, style: 'fill:#fff;stroke:' + col + ';stroke-width:1px' }, gg);
      var vert = d.h > d.w, cx = d.center.x, cy = d.center.y;
      var ic = icon(gg, inb ? 'login' : 'logout', vert ? cx : d.x + 2.3, vert ? d.y + 2.5 : cy, 2.2, col);
      var t = mk('text', { x: vert ? cx : d.x + 4.3, y: vert ? d.y + d.h - 1.3 : cy + .4, 'font-size': 1.0, 'text-anchor': vert ? 'middle' : 'start', fill: col, 'font-weight': 700, 'pointer-events': 'none' }, gg); t.textContent = d.label;
      mk('line', { 'class': 'wm-ns wm-gslash', x1: d.x + .5, y1: d.y + d.h - .5, x2: d.x + d.w - .5, y2: d.y + .5, stroke: '#9aa3ad', 'stroke-width': 1, 'pointer-events': 'none' }, gg);   // shown when closed
      var bd = mk('g', { 'class': 'wm-gbadge', transform: 'translate(' + (d.x + d.w) + ',' + d.y + ')', display: 'none', 'pointer-events': 'none' }, gg);
      var bc = mk('circle', { 'class': 'wm-ns', r: 1.05, style: 'fill:#fff;stroke:' + col + ';stroke-width:1px' }, bd);
      var bt = mk('text', { y: .4, 'font-size': 1.1, 'text-anchor': 'middle', fill: col, 'font-weight': 700 }, bd);
      self.gates[d.id] = { g: gg, bd: bd, bt: bt, bc: bc, ic: ic, tx: t, col: col };
      self._gateClosed(d.id, d.status === 'closed');
    });
    // racks and bays
    w.racks.forEach(function (r) {
      var gr = mk('g', {}, g), gb = mk('g', {}, gr), gh = mk('g', {}, gr), grid = '';
      r.bayList.forEach(function (b) {
        var back = mk('rect', { 'class': 'wm-ns wm-back', x: b.x, y: b.y, width: b.w, height: b.h, rx: .2, fill: '#fafafa', stroke: '#c4c4c4' }, gb);
        var fl = mk('rect', { x: b.x, y: b.y + b.h, width: b.w, height: 0, rx: .2, fill: '#fff' }, gb);
        var hit = mk('rect', { 'class': 'wm-ns wm-bay', x: b.x, y: b.y, width: b.w, height: b.h }, gh);
        hit.dataset.r = r.id; hit.dataset.b = b.bay;
        self.bays[w.code + '-' + r.id + '-BY' + pad(b.bay)] = { back: back, fill: fl, el: hit, rack: r, x: b.x, y: b.y, w: b.w, h: b.h, cx: b.x + b.w / 2, cy: b.y + b.h / 2 };
        if (r.type === 'pallet' || r.type === 'cold')   // fine pallet-position grid like the reference
          grid += 'M' + (b.x + b.w / 3) + ' ' + b.y + 'v' + b.h + 'M' + (b.x + b.w * 2 / 3) + ' ' + b.y + 'v' + b.h + 'M' + b.x + ' ' + (b.y + b.h / 2) + 'h' + b.w;
      });
      if (grid) { var gp = mk('path', { 'class': 'wm-ns wm-grid', d: grid }, gr); gr.insertBefore(gp, gh); }
      var t = mk('text', { 'class': 'wm-rlabel', x: r.bounds.x1, y: r.bounds.y1 - .6, 'font-size': 1.0, fill: '#777', 'font-weight': 600, 'pointer-events': 'none' }, gr); t.textContent = r.id;
    });
    // charging / station spots (dark rounded blocks + Hugeicons)
    w.spots.forEach(function (sp) {
      var q = mk('g', { 'class': 'wm-station' + (sp.kind === 'charging' ? ' wm-charger' : ''), transform: 'translate(' + sp.x + ',' + sp.y + ')' }, g);
      if (sp.kind === 'charging') { q.setAttribute('display', 'none'); self.chargers.push(q); }
      var sq = mk('g', {}, q); self.stationScalers.push(sq);                                   // drawn in pixels, scaled so it stays readable
      mk('rect', { 'class': 'wm-ns wm-mk dark', x: -13, y: -13, width: 26, height: 26, rx: 4 }, sq);
      icon(sq, sp.kind === 'charging' ? 'charging' : sp.kind === 'battery' ? 'battery' : 'package', 0, 0, 18, '#fff');
    });
    this.gPicks = mk('g', { 'class': 'wm-picks' }, svg);
    this.gRoute = mk('g', { 'class': 'wm-routeg' }, svg); this.routeScalers = [];
    this.gEnts = mk('g', {}, svg);
    this._layers(); this._paint();
  };

  P._gateClosed = function (id, closed) {        // closed gates are greyed out, struck through, and the wall opening is shut
    var e = this.gates[id]; if (!e) return;
    e.g.classList.toggle('closed', !!closed); e.ic.style.color = closed ? '#9aa3ad' : e.col; e.tx.setAttribute('fill', closed ? '#9aa3ad' : e.col); e.bc.style.stroke = closed ? '#9aa3ad' : e.col; e.bt.setAttribute('fill', closed ? '#9aa3ad' : e.col);
  };
  P._layers = function () {
    if (this.gLanes) this.gLanes.style.display = this.layerOn.lanes ? '' : 'none';
    if (this.gPicks) this.gPicks.style.display = this.layerOn.picks ? '' : 'none';
  };

  /* ---------- stock level colouring ---------- */
  P.setColorMode = function (m) { this.colorMode = m; var cb = this.wrap && this.wrap.querySelector('[data-l="color"]'); if (cb) cb.classList.toggle('on', m === 'stock'); this._legend(); this._paint(); return this; };
  P.setFill = function (fill) { this.fill = fill || {}; this._paint(); return this; };
  P._paint = function () {
    var self = this;
    Object.keys(this.bays).forEach(function (code) {
      var b = self.bays[code], f = self.fill[code];
      if (self.colorMode === 'type' || !f) {
        var c = (self.types[b.rack.type] || { color: '#a9bad4' }).color;
        b.fill.setAttribute('y', b.y); b.fill.setAttribute('height', b.h); b.fill.setAttribute('fill', c);
        b.back.setAttribute('stroke', '#fff'); b.back.removeAttribute('stroke-dasharray');
        return;
      }
      var lv = level(f.q, f.cap), r = f.cap ? f.q / f.cap : 0, col = LEVELS[lv].svg;
      var h = lv === 'empty' ? 0 : Math.max(.09, r) * b.h;         // keep 1-2 items visible
      b.fill.setAttribute('y', b.y + b.h - h); b.fill.setAttribute('height', h); b.fill.setAttribute('fill', col);
      // free space = dashed outline in the level colour; full bays get a solid outline
      b.back.setAttribute('stroke', lv === 'empty' ? '#8c8c8c' : lv === 'critical' ? '#d6456b' : (lv === 'half' ? '#7f97bb' : LEVELS[lv].c));
      if (lv === 'full') b.back.removeAttribute('stroke-dasharray'); else b.back.setAttribute('stroke-dasharray', '3 2');
    });
  };

  /* ---------- live data ---------- */
  P.setStatus = function (online) {
    var l = this.q('.wm-live'); l.textContent = online ? 'Live' : 'Offline'; l.classList.toggle('off', !online);
  };

  P.update = function (live) {
    if (!live || typeof live !== 'object' || (live.warehouse && live.warehouse !== this.wh.code)) return;
    live = cleanLive(live); this.live = live;
    if (live.traffic && live.traffic.leftHand != null && (live.traffic.leftHand ? 1 : 0) !== this.leftHand) {       // the country / side changed: draw the go and come roads on the other side
      this.leftHand = live.traffic.leftHand ? 1 : 0; this._render(); this.ents = {}; this.cartEls = {}; this.gCarts = null; this._paint();
    }
    if (live.traffic) this.q('.wm-floor').textContent = this.wh.floor + ' · keep ' + (this.leftHand ? 'left' : 'right');
    var self = this, seen = {};
    function ent(list, kind) {
      (list || []).forEach(function (v) {
        var key = kind + v.id; seen[key] = 1;
        var e = self.ents[key];
        var active = v.status && v.status !== 'idle' && v.status !== 'parked';
        if (!e) {
          var g = mk('g', { 'class': 'wm-ent' }, self.gEnts);
          g.style.transform = 'translate(' + v.x + 'px,' + v.y + 'px)';
          var sc = mk('g', {}, g), body, ic;                       // everything inside is drawn in pixels (29 px marker, 21 px icon = 4 px padding)
          if (kind === 'w') {
            body = mk('circle', { 'class': 'wm-ns wm-mk', r: 14.5 }, sc);
            ic = icon(sc, 'worker', 0, 0, 18, '#2b3a52');
          } else {
            body = mk('rect', { 'class': 'wm-ns wm-mk', x: -14.5, y: -14.5, width: 29, height: 29, rx: 4 }, sc);
            ic = icon(sc, v.type === 'agv' ? 'robot' : 'forklift', 0, 0, 21, '#fff');
          }
          var dn = kind === 'v' && v.type !== 'agv' ? mk('text', { 'class': 'wm-lab wm-elab wm-dname', x: 0, y: 28, 'font-size': 11, 'text-anchor': 'middle', fill: '#2b3a52', 'font-weight': 600, 'pointer-events': 'none' }, sc) : null;
          var lab = mk('text', { 'class': 'wm-lab wm-elab', x: 19, y: -10, 'font-size': 12, fill: '#3a4455', 'font-weight': 500 }, sc);
          var bd = mk('g', { 'class': 'wm-abadge', transform: 'translate(14,-14)', display: 'none' }, sc);
          mk('circle', { r: 7, fill: '#d6456b', stroke: '#fff', 'stroke-width': 1.5 }, bd);
          var bt = mk('text', { y: 3.5, 'font-size': 10, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700 }, bd); bt.textContent = '!';
          var bg = mk('g', { 'class': 'wm-bdg', transform: 'translate(0,-25)', display: 'none' }, sc), bgr = mk('rect', { x: -20, y: -7, width: 40, height: 14, rx: 3, fill: '#202124' }, bg);
          var bgt = mk('text', { y: 3.2, 'font-size': 9, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700, 'pointer-events': 'none' }, bg);       // identity badge from the data: badge: 'PICKER' or { text, color }
          e = self.ents[key] = { g: g, sc: sc, kind: kind, body: body, ic: ic, lab: lab, dn: dn, bd: bd, bg: bg, bgr: bgr, bgt: bgt, x: v.x, y: v.y };
          g.setAttribute('data-k', kind);
        }
        e.parked = v.status === 'parked';                                    // only touch the DOM when something changed (keeps hundreds of markers cheap)
        if (e.x !== v.x || e.y !== v.y || !e.placed) { e.x = v.x; e.y = v.y; e.placed = 1; e.g.style.transform = 'translate(' + v.x + 'px,' + v.y + 'px)'; }
        if (kind === 'v') { var cls = 'wm-ns wm-mk ' + ((v.alert || active) ? 'dark' : 'idle'); if (e._c !== cls) { e._c = cls; e.body.setAttribute('class', cls); } if (!e._ic) { e._ic = 1; e.ic.style.color = '#fff'; } }
        var lt = v.label != null ? String(v.label) : ''; if (e._l !== lt) { e._l = lt; e.lab.textContent = lt; }
        if (e.dn) { var nm = v.operator && v.operator.name ? v.operator.name.split(' ') : null, dt = nm ? nm[0] + (nm.length > 1 ? ' ' + nm[nm.length - 1][0] + '.' : '') : ''; if (e._d !== dt) { e._d = dt; e.dn.textContent = dt; } }      // who rides the forklift
        var bo = v.badge && typeof v.badge === 'string' ? { text: v.badge } : v.badge, btx = bo && bo.text ? String(bo.text).slice(0, 14) : '', bcl = (bo && bo.color) || '#202124', bsg = btx + '|' + bcl;
        if (e._bg !== bsg) { e._bg = bsg; e.bg.setAttribute('display', btx ? '' : 'none'); e.bgt.textContent = btx; var bw = Math.max(24, btx.length * 6 + 10); e.bgr.setAttribute('x', -bw / 2); e.bgr.setAttribute('width', bw); e.bgr.setAttribute('fill', bcl); }
        var bdv = v.alert ? '' : 'none'; if (e._b !== bdv) { e._b = bdv; e.bd.setAttribute('display', bdv); }
        if (e._id !== v.id) { e._id = v.id; e.g.setAttribute('data-id', v.id); }
      });
    }
    /* forklifts first: show vehicles when vehicle data arrives; if none arrive, show workers when worker data arrives.
       entities:'both' shows everything that arrives. Rows without numeric x / y are ignored. */
    var okRows = function (a) { return (a || []).filter(function (v) { return v && v.id != null && isFinite(v.x) && isFinite(v.y); }); };
    var vs = okRows(live.vehicles), ws = okRows(live.workers), mode = this.o.entities || 'both';
    var showV = vs.length > 0, showW = ws.length > 0 && (mode === 'both' || !showV);
    if (!this.shown || this.shown.vehicles !== showV || this.shown.workers !== showW) { this.shown = { vehicles: showV, workers: showW }; this._emit('entities', this.shown); }
    ent(showW ? ws : [], 'w'); ent(showV ? vs : [], 'v');
    /* robots (AGV) only exist on the map when robot data arrives; chargers only exist for robots */
    var robots = vs.some(function (v) { return v.type === 'agv'; });
    this.chargers.forEach(function (q) { q.setAttribute('display', robots ? '' : 'none'); });
    this.hasRobots = robots;
    Object.keys(this.ents).forEach(function (k) { if (!seen[k]) { self.ents[k].g.remove(); delete self.ents[k]; } });
    this._scaleMarkers();
    (live.gates || []).forEach(function (gt) { var e = self.gates[gt.id]; if (!e) return; e.bt.textContent = gt.trucks; e.bd.setAttribute('display', ''); self._gateClosed(gt.id, gt.status === 'closed'); });
    // parking slots: occupied when a parked vehicle sits in them
    var parked = (live.vehicles || []).filter(function (v) { return v.status === 'parked'; });
    this.slots.forEach(function (sl) { sl.el.classList.toggle('occ', parked.some(function (v) { return Math.hypot(v.x - sl.x, v.y - sl.y) < 1.0; })); });
    this._carts(live.carts || []);
    this._picks(live.picks || []);
    this.q('.wm-nw').textContent = live.stats && live.stats.employees != null ? live.stats.employees : (live.workers || []).length;
    this.q('.wm-nv').textContent = (live.vehicles || []).length;
    this.q('.wm-na').textContent = (live.alerts || []).length;
    this.q('.wm-pill.alert').classList.toggle('has', (live.alerts || []).length > 0);
    if (this._open && this._open !== 'sel') this._renderPanel(this._open);
    this._autoUnit(live); this._navUpdate();
  };

  /* hand carts: small outlined boxes with a cart icon. They are not vehicles; an employee pushes them. */
  P._carts = function (carts) {
    var self = this, seen = {};
    if (!this.cartEls) this.cartEls = {};
    if (!this.gCarts) { this.gCarts = mk('g', { 'class': 'wm-cart' }, this.svg); this.svg.insertBefore(this.gCarts, this.gEnts); }
    carts.forEach(function (c) {
      seen[c.id] = 1; var e = self.cartEls[c.id];
      if (!e) {
        var g = mk('g', { 'class': 'wm-ent wm-cartg', 'data-cart': c.id }, self.gCarts), sc = mk('g', {}, g);
        mk('rect', { 'class': 'wm-ns wm-cartbox', x: -10, y: -10, width: 20, height: 20, rx: 3 }, sc);
        icon(sc, 'cart', 0, 0, 13, '#5b636e');
        e = self.cartEls[c.id] = { g: g, sc: sc };
      }
      e.data = c; e.inUse = c.status === 'in-use';
      e.g.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px)';
    });
    Object.keys(this.cartEls).forEach(function (k) { if (!seen[k]) { self.cartEls[k].g.remove(); delete self.cartEls[k]; } });
    this.carts = carts; this._scaleMarkers();
  };
  P._picks = function (picks) {
    var g = this.gPicks, self = this, now = Date.now();
    g.innerHTML = '';
    picks.forEach(function (p) {
      var show = p.status === 'pending' || p.status === 'assigned' || p.status === 'picking' || (p.status === 'done' && p.doneAt && now - p.doneAt < 4000);   // 'delivering' = already collected
      var b = self.bays[p.bay];
      if (!show || !b) return;
      mk('rect', { 'class': 'wm-ns wm-pick ' + p.status, x: b.x - .15, y: b.y - .15, width: b.w + .3, height: b.h + .3, rx: .25 }, g);
      if (p.status === 'picking' && p.vehicleId) {
        var v = self.ents['v' + p.vehicleId];
        if (v) mk('line', { x1: v.x, y1: v.y, x2: b.cx, y2: b.cy, stroke: '#f08c2e', 'stroke-width': .2, 'stroke-dasharray': '.6 .4' }, g);
      }
      var t = mk('text', { x: b.cx, y: b.y - .5, 'font-size': 1.1, 'text-anchor': 'middle', fill: '#b45f06', 'font-weight': 700, 'pointer-events': 'none', 'class': 'wm-lab' }, g);
      t.textContent = p.qty + '×' + p.sku.replace('ITM-', '');
    });
  };

  P.highlight = function (codes) {
    var self = this, seen = {};
    Object.keys(this.bays).forEach(function (k) { self.bays[k].el.classList.remove('hit'); });
    (codes || []).forEach(function (c) {
      var k = c.split('-').slice(0, 3).join('-');
      if (seen[k] || !self.bays[k]) return; seen[k] = 1;
      self.bays[k].el.classList.add('hit');
    });
    return Object.keys(seen).length;
  };
  P.focus = function (code) {
    var b = this.bays[code.split('-').slice(0, 3).join('-')]; if (!b) return;
    var a = this.svg.clientHeight / this.svg.clientWidth, w = 36;
    this.view = { x: b.cx - w / 2, y: b.cy - w * a / 2, w: w }; this._apply();
  };

  /* ---------- zoom / scale ---------- */
  P.fit = function () {
    if (this.driving) this.stopDrive();
    var w = this.wh, a = this.svg.clientHeight / Math.max(1, this.svg.clientWidth), m = 5;
    var vw = w.size.w + m * 2, vh = w.size.h + m * 2;
    if (vh / vw > a) vw = vh / a;
    this.view = { x: w.size.w / 2 - vw / 2, y: w.size.h / 2 - vw * a / 2, w: vw }; this._apply();
  };
  P._scaleMarkers = function () {      // markers keep a readable size (>= 26 px) when zoomed out and never grow past ~1.9 m when zoomed in
    if (!this.view) return;
    var ppm = this.svg.clientWidth / this.view.w, a = Math.max(29, 1.9 * ppm) / 29 / ppm, b = Math.max(26, 2.6 * ppm) / 26 / ppm, k;
    for (k in this.ents) {
      var e = this.ents[k], s = e.parked ? (e.kind === 'w' ? Math.max(11, 1.25 * ppm) : Math.max(16, 2.0 * ppm)) / 29 / ppm : a;                    // a parked marker fits its slot
      var st = 'rotate(var(--wm-rot,0deg)) scale(' + s + ') scale(1,var(--wm-sy,1))'; if (e._s !== st) { e._s = st; e.sc.style.transform = st; }
      var ld = e.parked && ppm < 12 ? 'none' : ''; if (e._ld !== ld) { e._ld = ld; e.lab.setAttribute('display', ld); }               // parked labels only when zoomed in
      if (e.dn) { var dd = e.parked || ppm < 8 ? 'none' : ''; if (e._dd !== dd) { e._dd = dd; e.dn.setAttribute('display', dd); } }    // driver names when there is room for them
    }
    (this.stationScalers || []).forEach(function (s) { s.setAttribute('transform', 'scale(' + b + ')'); });
    (this.routeScalers || []).forEach(function (s) { s.style.transform = 'rotate(var(--wm-rot,0deg)) scale(' + 1 / ppm + ') scale(1,var(--wm-sy,1))'; });
    var cs = Math.max(18, 1.4 * ppm) / 20 / ppm, cs2 = Math.max(12, 1.0 * ppm) / 20 / ppm;                // carts: smaller than vehicles; a cart in a stand shrinks to fit its slot
    for (k in (this.cartEls || {})) {
      var ce = this.cartEls[k], d = ce.data || {}, trail = Math.max(1.7, 26 / ppm);                      // a pushed cart trails 26 px behind its employee
      ce.sc.setAttribute('transform', ce.inUse ? 'translate(' + (-(d.hx || 0) * trail) + ',' + (-(d.hy || 0) * trail) + ') scale(' + cs + ')' : 'scale(' + cs2 + ')');
    }
  };
  P._apply = function () {
    var s = this.svg, v = this.view, a = s.clientHeight / Math.max(1, s.clientWidth);
    s.setAttribute('viewBox', v.x + ' ' + v.y + ' ' + v.w + ' ' + v.w * a);
    this._scaleMarkers();
    var ppm = s.clientWidth / v.w;
    var m = nice(60 / ppm, [1, 2, 5, 10, 20, 50, 100, 200]), ft = nice(60 / (ppm * .3048), [5, 10, 20, 50, 100, 200, 500, 1000]), e = this.scaleEl;
    e.querySelector('.m').textContent = m + ' m'; e.querySelector('.bm').style.width = (m * ppm) + 'px';
    e.querySelector('.f').textContent = ft + ' ft'; e.querySelector('.bf').style.width = (ft * .3048 * ppm) + 'px';
  };
  P._zoom = function (f, cx, cy) {
    if (this.driving) { this.driveViewM = Math.max(12, Math.min(150, this.driveViewM * f)); return; }
    var v = this.view, a = this.svg.clientHeight / Math.max(1, this.svg.clientWidth);
    cx = cx == null ? v.x + v.w / 2 : cx; cy = cy == null ? v.y + v.w * a / 2 : cy;
    this.view = { x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f, w: v.w * f }; this._apply();
  };
  /* ---------- provider: fetch layout, stream live data, load stock colours ---------- */
  P.connect = function () {
    var self = this, p = this._p;
    if (!p) return this;
    this.disconnect(); p.fillVer = -1;
    var code = this.wh.code;
    var es = p.es = new EventSource(p.base + '/api/stream?warehouse=' + encodeURIComponent(code));
    es.onopen = function () { self.setStatus(true); self._emit('status', true); };
    es.onerror = function () { self.setStatus(false); self._emit('status', false); };
    es.onmessage = function (e) {
      var d = JSON.parse(e.data); self.update(d); self._emit('live', d);
      if (d.fillVer !== p.fillVer) {
        p.fillVer = d.fillVer;
        fetch(p.base + '/api/fill?warehouse=' + encodeURIComponent(code)).then(function (r) { return r.json(); }).then(function (f) { if (self.wh.code === code) self.setFill(f.bays); });
      }
    };
    return this;
  };
  P.disconnect = function () { if (this._p && this._p.es) { this._p.es.close(); this._p.es = null; } return this; };
  WarehouseMap.mount = function (el, opts) {
    opts = opts || {};
    var base = (opts.baseUrl || '').replace(/\/$/, '');
    return fetch(base + '/api/layout').then(function (r) { if (!r.ok) throw new Error('layout ' + r.status); return r.json(); }).then(function (layout) {
      var ui0 = Object.assign({}, layout.ui || {}, (layout.uiByWarehouse || {})[opts.warehouse] || {});
      var map = new WarehouseMap(el, Object.assign({}, ui0, opts, { data: layout }));
      map._p = { base: base, es: null, fillVer: -1 };
      map.on('warehouse', function () { map.connect(); });
      if (opts.live !== false) map.connect();
      return map;
    });
  };
  P.destroy = function () { this._say(null); if (this._pcTimer) clearInterval(this._pcTimer); if (this.driving) { cancelAnimationFrame(this._driveRaf); this.driving = null; } this.disconnect(); if (this._ro) this._ro.disconnect(); this.c.innerHTML = ''; };
  WarehouseMap.DEFAULT_SHOW = DEF_SHOW; WarehouseMap.LEVELS = LEVELS; WarehouseMap.level = level;
  return WarehouseMap;
});
